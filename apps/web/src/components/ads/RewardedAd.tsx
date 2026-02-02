'use client';

import { useState, useCallback } from 'react';

type RewardCallback = (rewardType: string, rewardAmount: number) => void;

interface RewardedAdProps {
  onReward: RewardCallback;
  onClose?: () => void;
  rewardType?: string;
  rewardAmount?: number;
  buttonText?: string;
  buttonIcon?: string;
  className?: string;
  disabled?: boolean;
  cooldownSeconds?: number;
}

export function RewardedAd({
  onReward,
  onClose,
  rewardType = 'boost',
  rewardAmount = 1,
  buttonText = 'Watch Ad for Reward',
  buttonIcon = '🎬',
  className = '',
  disabled = false,
  cooldownSeconds = 60,
}: RewardedAdProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isWatching, setIsWatching] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [progress, setProgress] = useState(0);

  const AD_DURATION_MS = 5000;

  const handleWatchAd = useCallback(() => {
    if (cooldown > 0 || isLoading || isWatching || disabled) return;

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setIsWatching(true);
      setProgress(0);

      const startTime = Date.now();
      const progressInterval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const newProgress = Math.min((elapsed / AD_DURATION_MS) * 100, 100);
        setProgress(newProgress);

        if (newProgress >= 100) {
          clearInterval(progressInterval);
        }
      }, 100);

      setTimeout(() => {
        clearInterval(progressInterval);
        setIsWatching(false);
        setProgress(0);
        onReward(rewardType, rewardAmount);
        
        setCooldown(cooldownSeconds);
        const cooldownInterval = setInterval(() => {
          setCooldown((prev) => {
            if (prev <= 1) {
              clearInterval(cooldownInterval);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      }, AD_DURATION_MS);
    }, 1000);
  }, [cooldown, isLoading, isWatching, disabled, onReward, rewardType, rewardAmount, cooldownSeconds]);

  const handleClose = () => {
    if (!isWatching) {
      onClose?.();
    }
  };

  if (isWatching) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90">
        <div className="bg-slate-800 rounded-2xl p-8 max-w-md w-full mx-4 text-center">
          <div className="text-6xl mb-4 animate-pulse">📺</div>
          <h3 className="text-xl font-bold mb-2">Watching Ad...</h3>
          <p className="text-slate-400 mb-4">Please wait for your reward</p>
          
          <div className="w-full bg-slate-700 rounded-full h-3 mb-4">
            <div 
              className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
          
          <p className="text-sm text-slate-500">
            {Math.ceil((100 - progress) / 20)} seconds remaining
          </p>
        </div>
      </div>
    );
  }

  const isDisabled = disabled || isLoading || cooldown > 0;

  return (
    <button
      onClick={handleWatchAd}
      disabled={isDisabled}
      className={`w-full p-4 rounded-xl font-medium transition-all ${
        isDisabled
          ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
          : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 active:scale-98'
      } ${className}`}
    >
      {isLoading ? (
        <span className="flex items-center justify-center gap-2">
          <span className="animate-spin">⏳</span>
          Loading Ad...
        </span>
      ) : cooldown > 0 ? (
        <span className="flex items-center justify-center gap-2">
          <span>⏱️</span>
          Available in {cooldown}s
        </span>
      ) : (
        <span className="flex items-center justify-center gap-2">
          <span className="text-xl">{buttonIcon}</span>
          {buttonText}
        </span>
      )}
    </button>
  );
}

interface DoubleBoostAdProps {
  onActivate: (durationMs: number) => void;
  isBoostActive: boolean;
  boostTimeRemaining?: number;
}

export function DoubleBoostAd({ 
  onActivate, 
  isBoostActive,
  boostTimeRemaining = 0 
}: DoubleBoostAdProps) {
  const BOOST_DURATION_MS = 30 * 60 * 1000;
  
  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleReward = () => {
    onActivate(BOOST_DURATION_MS);
  };

  if (isBoostActive) {
    return (
      <div className="p-4 rounded-xl bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-500/50">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-bold text-purple-300 flex items-center gap-2">
              <span className="animate-pulse">🔥</span>
              2x Boost Active!
            </div>
            <div className="text-sm text-slate-400">
              Time remaining: {formatTime(boostTimeRemaining)}
            </div>
          </div>
          <div className="text-3xl animate-bounce">⚡</div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 rounded-xl bg-gradient-to-r from-purple-900/30 to-pink-900/30 border border-purple-500/30">
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="font-semibold text-purple-300">⚡ Get 2x Production!</div>
          <div className="text-sm text-slate-400">
            Watch a short ad for 30 minutes of double production
          </div>
        </div>
      </div>
      <RewardedAd
        onReward={handleReward}
        buttonText="Watch Ad for 2x Boost"
        buttonIcon="▶️"
        cooldownSeconds={300}
      />
    </div>
  );
}

interface BonusCashAdProps {
  onReward: (amount: number) => void;
  currentMoney: number;
  bonusPercentage?: number;
}

export function BonusCashAd({ 
  onReward, 
  currentMoney,
  bonusPercentage = 10 
}: BonusCashAdProps) {
  const handleReward = () => {
    const bonus = currentMoney * (bonusPercentage / 100);
    onReward(bonus);
  };

  return (
    <RewardedAd
      onReward={handleReward}
      buttonText={`Watch Ad for +${bonusPercentage}% Cash`}
      buttonIcon="💰"
      cooldownSeconds={120}
      className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500"
    />
  );
}
