'use client';

import { useGameStore } from '@/game/store';
import { upgrades } from '@/game/data';

export function UpgradePanel() {
  const { 
    money,
    purchasedUpgrades,
    buyUpgrade,
    canAffordUpgrade,
    formatNumber,
    totalMoneyEarned,
    totalClicks,
    generators: ownedGenerators,
  } = useGameStore();

  const mockState = {
    totalMoneyEarned,
    totalClicks,
    generators: ownedGenerators,
  } as Parameters<(typeof upgrades)[0]['unlockCondition']>[0];

  const availableUpgrades = upgrades.filter(upg => 
    !purchasedUpgrades.has(upg.id) && upg.unlockCondition(mockState)
  );

  const purchasedList = upgrades.filter(upg => purchasedUpgrades.has(upg.id));

  if (availableUpgrades.length === 0 && purchasedList.length === 0) {
    return (
      <div className="text-center py-12 text-slate-400">
        <div className="text-4xl mb-4">🔒</div>
        <p>Keep growing your company to unlock upgrades!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {availableUpgrades.length > 0 && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Available Upgrades</h2>
            <div className="text-sm text-slate-400">
              Balance: <span className="text-green-400">${formatNumber(money)}</span>
            </div>
          </div>

          <div className="grid gap-3">
            {availableUpgrades.map((upg) => {
              const canAfford = canAffordUpgrade(upg.id);

              return (
                <div
                  key={upg.id}
                  className={`p-4 rounded-xl border transition-all ${
                    canAfford
                      ? 'bg-slate-700/50 border-green-500/30 hover:border-green-500/60'
                      : 'bg-slate-800/30 border-slate-700/30 opacity-60'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                    <div className="text-3xl mx-auto sm:mx-0">{upg.emoji}</div>
                    <div className="flex-1 min-w-0 text-center sm:text-left">
                      <h3 className="font-semibold">{upg.name}</h3>
                      <p className="text-sm text-slate-400">{upg.description}</p>
                      <div className="mt-2 sm:mt-1">
                        <span className={`text-base sm:text-sm ${canAfford ? 'text-yellow-400' : 'text-red-400'}`}>
                          ${formatNumber(upg.cost)}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => buyUpgrade(upg.id)}
                      disabled={!canAfford}
                      className={`w-full sm:w-auto px-6 py-3 sm:py-2 rounded-lg font-medium transition-all ${
                        canAfford
                          ? 'bg-green-600 hover:bg-green-500 active:scale-95'
                          : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      Buy
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {purchasedList.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold mb-3 text-slate-400">Purchased Upgrades</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {purchasedList.map((upg) => (
              <div
                key={upg.id}
                className="p-4 rounded-lg bg-green-900/20 border border-green-500/20 text-center"
              >
                <div className="text-2xl mb-2">{upg.emoji}</div>
                <div className="text-sm text-green-400 truncate">{upg.name}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {availableUpgrades.length === 0 && purchasedList.length > 0 && (
        <div className="text-center py-4 text-slate-500 text-sm">
          More upgrades unlock as you progress...
        </div>
      )}
    </div>
  );
}
