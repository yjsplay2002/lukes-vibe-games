'use client';

import { useState } from 'react';
import { useGameStore } from '@/game/store';
import Decimal from 'decimal.js';

interface PremiumItem {
  id: string;
  name: string;
  description: string;
  emoji: string;
  price: number;
  type: 'one_time' | 'consumable';
  effect: () => void;
}

export function PremiumPanel() {
  const [purchasedItems, setPurchasedItems] = useState<Set<string>>(new Set());
  const { money, formatNumber, getTotalProduction } = useGameStore();
  const set = useGameStore.setState;

  const handleTimeSkip = (hours: number) => {
    const production = getTotalProduction();
    const earnings = production.mul(hours * 3600);
    set((state) => ({
      money: state.money.add(earnings),
      totalMoneyEarned: state.totalMoneyEarned.add(earnings),
    }));
    alert(`Skipped ${hours} hours! Earned $${formatNumber(earnings)}`);
  };

  const premiumItems: PremiumItem[] = [
    {
      id: 'remove_ads',
      name: 'Remove Ads',
      description: 'Permanently remove all advertisements',
      emoji: '🚫',
      price: 4.99,
      type: 'one_time',
      effect: () => {
        setPurchasedItems(prev => new Set([...prev, 'remove_ads']));
        localStorage.setItem('premium_no_ads', 'true');
      },
    },
    {
      id: 'starter_pack',
      name: 'Starter Pack',
      description: 'Start with $10,000 and 2x click power',
      emoji: '🎁',
      price: 2.99,
      type: 'one_time',
      effect: () => {
        set((state) => ({
          money: state.money.add(10000),
          clickMultiplier: state.clickMultiplier.mul(2),
        }));
        setPurchasedItems(prev => new Set([...prev, 'starter_pack']));
      },
    },
    {
      id: 'time_skip_1h',
      name: '1 Hour Time Skip',
      description: 'Instantly gain 1 hour of production',
      emoji: '⏰',
      price: 0.99,
      type: 'consumable',
      effect: () => handleTimeSkip(1),
    },
    {
      id: 'time_skip_8h',
      name: '8 Hour Time Skip',
      description: 'Instantly gain 8 hours of production',
      emoji: '🌙',
      price: 4.99,
      type: 'consumable',
      effect: () => handleTimeSkip(8),
    },
    {
      id: 'double_offline',
      name: 'Double Offline Earnings',
      description: 'Permanently earn 2x while offline',
      emoji: '💤',
      price: 6.99,
      type: 'one_time',
      effect: () => {
        localStorage.setItem('premium_double_offline', 'true');
        setPurchasedItems(prev => new Set([...prev, 'double_offline']));
      },
    },
    {
      id: 'golden_cursor',
      name: 'Golden Cursor',
      description: '5x click power permanently',
      emoji: '👆',
      price: 9.99,
      type: 'one_time',
      effect: () => {
        set((state) => ({
          clickMultiplier: state.clickMultiplier.mul(5),
        }));
        setPurchasedItems(prev => new Set([...prev, 'golden_cursor']));
      },
    },
  ];

  const handlePurchase = (item: PremiumItem) => {
    if (item.type === 'one_time' && purchasedItems.has(item.id)) {
      alert('You already own this item!');
      return;
    }
    
    const confirmed = confirm(
      `Purchase ${item.name} for $${item.price.toFixed(2)}?\n\n` +
      `This is a simulated purchase for demo purposes.`
    );
    
    if (confirmed) {
      item.effect();
      alert(`Thank you for your purchase! ${item.emoji}`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center px-4">
        <h2 className="text-2xl sm:text-3xl font-bold mb-2 sm:mb-3">Premium Shop</h2>
        <p className="text-slate-400 text-sm sm:text-base">Support the game and boost your progress!</p>
      </div>

      <div className="grid gap-4">
        {premiumItems.map((item) => {
          const owned = item.type === 'one_time' && purchasedItems.has(item.id);
          
          return (
            <div
              key={item.id}
              className={`p-4 rounded-xl border transition-all ${
                owned
                  ? 'bg-green-900/20 border-green-500/30'
                  : 'bg-slate-700/50 border-purple-500/30 hover:border-purple-500/60'
              }`}
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="text-4xl sm:text-3xl">{item.emoji}</div>
                <div className="flex-1 w-full">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-base sm:text-lg">{item.name}</h3>
                    {owned && (
                      <span className="bg-green-500/20 text-green-400 text-xs px-2 py-0.5 rounded">
                        OWNED
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-400 mt-1">{item.description}</p>
                </div>
                <button
                  onClick={() => handlePurchase(item)}
                  disabled={owned}
                  className={`w-full sm:w-auto px-6 py-3 min-h-[48px] rounded-lg font-medium transition-all active:scale-95 ${
                    owned
                      ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                      : 'bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400'
                  }`}
                >
                  {owned ? 'Owned' : `$${item.price.toFixed(2)}`}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-slate-700/30 rounded-xl p-4 sm:p-6 border border-slate-700/50">
        <h3 className="font-semibold mb-3 sm:mb-2 text-yellow-400 text-lg sm:text-base">💎 Why Go Premium?</h3>
        <ul className="space-y-2 sm:space-y-1 text-sm text-slate-400">
          <li className="flex items-start gap-2">
            <span className="text-yellow-400 mt-0.5">•</span>
            <span>Support continued game development</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-yellow-400 mt-0.5">•</span>
            <span>Get exclusive bonuses and features</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-yellow-400 mt-0.5">•</span>
            <span>Enjoy an ad-free experience</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-yellow-400 mt-0.5">•</span>
            <span>Progress faster with time skips</span>
          </li>
        </ul>
      </div>

      <div className="text-center text-xs text-slate-500">
        <p>Purchases are simulated for demo purposes.</p>
        <p>In production, integrate with Stripe or payment provider.</p>
      </div>
    </div>
  );
}
