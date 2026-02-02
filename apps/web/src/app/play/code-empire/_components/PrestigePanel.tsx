'use client';

import { useGameStore } from '@/game/store';
import { useInterstitial } from '@/components/ads';

export function PrestigePanel() {
  const { showInterstitial } = useInterstitial();
  const {
    canPrestige,
    getPrestigeGain,
    prestige,
    prestigePoints,
    prestigeCount,
    getPrestigeMultiplier,
    formatNumber,
    totalMoneyEarned,
  } = useGameStore();

  const handlePrestige = () => {
    showInterstitial(() => {
      prestige();
    });
  };

  const canDoPrestige = canPrestige();
  const prestigeGain = getPrestigeGain();
  const currentMultiplier = getPrestigeMultiplier();
  const nextMultiplier = prestigePoints.add(prestigeGain).add(1).pow(0.5);

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Go Public (IPO)</h2>
        <p className="text-slate-400">
          Reset your progress for permanent bonuses
        </p>
      </div>

      <div className="bg-slate-700/50 rounded-xl p-6 border border-purple-500/30">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
          <div className="text-center">
            <div className="text-sm text-slate-400 mb-1">Current Stock Value</div>
            <div className="text-3xl font-bold text-purple-400">
              {formatNumber(prestigePoints)}
            </div>
          </div>
          <div className="text-center">
            <div className="text-sm text-slate-400 mb-1">IPOs Completed</div>
            <div className="text-3xl font-bold text-blue-400">
              {prestigeCount}
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 rounded-lg p-4 mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-slate-400">Current Multiplier</span>
            <span className="text-green-400 font-semibold">
              {formatNumber(currentMultiplier)}x
            </span>
          </div>
          {canDoPrestige && (
            <div className="flex justify-between items-center">
              <span className="text-slate-400">After IPO</span>
              <span className="text-yellow-400 font-semibold">
                {formatNumber(nextMultiplier)}x
              </span>
            </div>
          )}
        </div>

        {canDoPrestige ? (
          <div className="text-center">
            <div className="mb-4">
              <div className="text-sm text-slate-400 mb-1">You will gain</div>
              <div className="text-4xl font-bold text-yellow-400">
                +{formatNumber(prestigeGain)} Stock
              </div>
            </div>
            <button
              onClick={handlePrestige}
              className="w-full py-4 min-h-[56px] rounded-xl font-bold text-lg
                         bg-gradient-to-r from-yellow-500 to-orange-500
                         hover:from-yellow-400 hover:to-orange-400
                         active:scale-98 transition-all
                         shadow-lg shadow-yellow-500/30"
            >
              🚀 Go Public!
            </button>
            <p className="text-sm text-red-400 mt-3">
              Warning: This will reset your money, hires, and upgrades!
            </p>
          </div>
        ) : (
          <div className="text-center">
            <div className="text-slate-400 mb-2">
              Earn ${formatNumber(1000000)} total to unlock IPO
            </div>
            <div className="bg-slate-800 rounded-full h-4 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all"
                style={{
                  width: `${Math.min(100, totalMoneyEarned.div(1000000).mul(100).toNumber())}%`,
                }}
              />
            </div>
            <div className="text-sm text-slate-500 mt-2">
              {formatNumber(totalMoneyEarned)} / {formatNumber(1000000)}
            </div>
          </div>
        )}
      </div>

      <div className="bg-slate-700/30 rounded-xl p-4 border border-slate-700/50">
        <h3 className="font-semibold mb-3">How IPO Works</h3>
        <ul className="space-y-3 text-sm text-slate-400">
          <li className="flex items-start gap-3">
            <span className="text-purple-400 mt-0.5 text-base">•</span>
            <span>Going public resets your money, hires, and upgrades</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-purple-400 mt-0.5 text-base">•</span>
            <span>You gain Stock based on your total earnings</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-purple-400 mt-0.5 text-base">•</span>
            <span>Stock provides a permanent production multiplier</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-purple-400 mt-0.5 text-base">•</span>
            <span>The more Stock you have, the faster you can rebuild</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
