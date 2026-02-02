'use client';

import { useState, useEffect } from 'react';
import { useGameStore } from '@/game/store';
import { BannerAdBottom } from '@/components/ads';
import { DoubleBoostAd, BonusCashAd } from '@/components/ads';

interface AdBannerProps {
  position: 'top' | 'bottom' | 'sidebar';
}

export function AdBanner({ position }: AdBannerProps) {
  const [boostActive, setBoostActive] = useState(false);
  const [boostEndTime, setBoostEndTime] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(0);
  
  const { money, formatNumber } = useGameStore();
  const set = useGameStore.setState;

  useEffect(() => {
    if (!boostActive) return;
    
    const interval = setInterval(() => {
      const remaining = Math.max(0, boostEndTime - Date.now());
      setTimeRemaining(remaining);
      
      if (remaining <= 0) {
        setBoostActive(false);
        set((state) => ({
          globalMultiplier: state.globalMultiplier.div(2),
        }));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [boostActive, boostEndTime, set]);

  const handleBoostActivate = (durationMs: number) => {
    setBoostActive(true);
    setBoostEndTime(Date.now() + durationMs);
    setTimeRemaining(durationMs);
    
    set((state) => ({
      globalMultiplier: state.globalMultiplier.mul(2),
    }));
  };

  if (position === 'top') {
    return (
      <DoubleBoostAd
        onActivate={handleBoostActivate}
        isBoostActive={boostActive}
        boostTimeRemaining={timeRemaining}
      />
    );
  }

  if (position === 'bottom') {
    return <BannerAdBottom />;
  }

  return null;
}

export function RewardedAdButton() {
  const { money, formatNumber } = useGameStore();
  const set = useGameStore.setState;

  const handleReward = (amount: number) => {
    const bonus = money.mul(amount / money.toNumber()).ceil();
    set((state) => ({
      money: state.money.add(bonus),
      totalMoneyEarned: state.totalMoneyEarned.add(bonus),
    }));
    alert(`You earned $${formatNumber(bonus)} bonus!`);
  };

  return (
    <BonusCashAd
      onReward={handleReward}
      currentMoney={money.toNumber()}
      bonusPercentage={10}
    />
  );
}
