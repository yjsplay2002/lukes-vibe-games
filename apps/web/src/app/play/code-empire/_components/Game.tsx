'use client';

import { useEffect, useRef, useState } from 'react';
import { useGameStore } from '@/game/store';
import { GeneratorPanel } from './GeneratorPanel';
import { UpgradePanel } from './UpgradePanel';
import { PrestigePanel } from './PrestigePanel';
import { StatsPanel } from './StatsPanel';
import { PremiumPanel } from './PremiumPanel';
import { AdBanner } from './AdBanner';
import { InterstitialProvider } from '@/components/ads';
import { trackEvent } from '@/lib/analytics';

type Tab = 'generators' | 'upgrades' | 'prestige' | 'stats' | 'shop';

export function Game() {
  const [activeTab, setActiveTab] = useState<Tab>('generators');
  const [showOfflineModal, setShowOfflineModal] = useState(false);
  const [offlineEarnings, setOfflineEarnings] = useState('0');
  const lastTickRef = useRef(Date.now());
  const saveIntervalRef = useRef<NodeJS.Timeout | null>(null);
  
  const { 
    money, 
    click, 
    tick, 
    load, 
    save, 
    formatNumber,
    getTotalProduction,
    totalMoneyEarned,
    lastUpdate,
    calculateOfflineProgress,
  } = useGameStore();

  useEffect(() => {
    load();
    trackEvent('game_start');
    
    const state = useGameStore.getState();
    const offlineTime = (Date.now() - state.lastUpdate) / 1000;
    if (offlineTime > 60) {
      const earnings = calculateOfflineProgress(offlineTime);
      if (earnings.gt(0)) {
        setOfflineEarnings(formatNumber(earnings));
        setShowOfflineModal(true);
      }
    }

    const gameLoop = () => {
      const now = Date.now();
      const delta = (now - lastTickRef.current) / 1000;
      lastTickRef.current = now;
      tick(delta);
    };

    const intervalId = setInterval(gameLoop, 50);
    saveIntervalRef.current = setInterval(save, 30000);

    const handleBeforeUnload = () => save();
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      clearInterval(intervalId);
      if (saveIntervalRef.current) clearInterval(saveIntervalRef.current);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      save();
    };
  }, []);

  const handleClick = () => {
    click();
  };

  const tabs: { id: Tab; label: string; emoji: string }[] = [
    { id: 'generators', label: 'Hire', emoji: '👨‍💻' },
    { id: 'upgrades', label: 'Upgrades', emoji: '⬆️' },
    { id: 'prestige', label: 'IPO', emoji: '🚀' },
    { id: 'shop', label: 'Shop', emoji: '💎' },
    { id: 'stats', label: 'Stats', emoji: '📊' },
  ];

  return (
    <InterstitialProvider skipAfterSeconds={5} minTimeBetweenAds={180000}>
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {showOfflineModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-slate-800 p-8 rounded-2xl max-w-md text-center shadow-2xl border border-purple-500/30">
            <div className="text-4xl mb-4">🌙</div>
            <h2 className="text-2xl font-bold mb-2">Welcome Back!</h2>
            <p className="text-slate-300 mb-4">While you were away, your company earned:</p>
            <div className="text-3xl font-bold text-green-400 mb-6">${offlineEarnings}</div>
            <button
              onClick={() => setShowOfflineModal(false)}
              className="bg-purple-600 hover:bg-purple-500 px-8 py-3 rounded-xl font-semibold transition-colors"
            >
              Awesome!
            </button>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-6 max-w-4xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
            Code Empire
          </h1>
          <p className="text-slate-400">Build your tech startup into a global empire</p>
        </header>

        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-6 mb-6 border border-slate-700/50">
          <div className="text-center">
            <div className="text-sm text-slate-400 mb-1">Your Balance</div>
            <div className="text-5xl font-bold text-green-400 mb-2">
              ${formatNumber(money)}
            </div>
            <div className="text-sm text-slate-400">
              +${formatNumber(getTotalProduction())}/sec
            </div>
          </div>

          <div className="flex justify-center mt-6">
            <button
              onClick={handleClick}
              className="group relative w-32 h-32 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 
                         hover:from-purple-400 hover:to-pink-400 transition-all duration-200
                         shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50
                         active:scale-95 active:shadow-none"
            >
              <span className="text-5xl group-hover:scale-110 transition-transform inline-block">
                💻
              </span>
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm text-slate-400">
                Click to Code!
              </div>
            </button>
          </div>
        </div>

        <AdBanner position="top" />

        <div className="md:hidden flex gap-2 mb-4 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 min-w-[80px] px-4 py-3 rounded-xl font-medium transition-all
                ${activeTab === tab.id
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30'
                  : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700/50'
                }`}
            >
              <span className="mr-2">{tab.emoji}</span>
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="hidden md:flex gap-2 mb-4 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 min-w-[80px] px-4 py-3 rounded-xl font-medium transition-all
                ${activeTab === tab.id
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30'
                  : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700/50'
                }`}
            >
              <span className="mr-2">{tab.emoji}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="bg-slate-800/50 backdrop-blur rounded-2xl p-4 border border-slate-700/50 min-h-[400px] md:mb-0 mb-20">
          {activeTab === 'generators' && <GeneratorPanel />}
          {activeTab === 'upgrades' && <UpgradePanel />}
          {activeTab === 'prestige' && <PrestigePanel />}
          {activeTab === 'shop' && <PremiumPanel />}
          {activeTab === 'stats' && <StatsPanel />}
        </div>

        <AdBanner position="bottom" />

        <footer className="mt-6 text-center text-slate-500 text-sm hidden md:block">
          <p>Auto-saving enabled | Game saves every 30 seconds</p>
        </footer>
      </div>

      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur border-t border-slate-700/50 pb-[env(safe-area-inset-bottom)] z-40">
        <div className="flex justify-around items-center h-16">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center flex-1 h-full px-2 transition-all relative
                ${activeTab === tab.id
                  ? 'text-purple-400'
                  : 'text-slate-400 hover:text-slate-300'
                }`}
            >
              <span className="text-xl mb-1">{tab.emoji}</span>
              <span className="text-xs font-medium">{tab.label}</span>
              {activeTab === tab.id && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-purple-400 rounded-full"></div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
    </InterstitialProvider>
  );
}
