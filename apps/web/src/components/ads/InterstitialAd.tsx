'use client';

import { useState, useEffect, useCallback, createContext, useContext, useRef, ReactNode } from 'react';

interface InterstitialState {
  isVisible: boolean;
  countdown: number;
  canSkip: boolean;
}

interface InterstitialContextType {
  showInterstitial: (onClose?: () => void) => void;
  hideInterstitial: () => void;
  state: InterstitialState;
  impressionCount: number;
}

const InterstitialContext = createContext<InterstitialContextType | null>(null);

export function useInterstitial() {
  const context = useContext(InterstitialContext);
  if (!context) {
    throw new Error('useInterstitial must be used within InterstitialProvider');
  }
  return context;
}

interface InterstitialProviderProps {
  children: ReactNode;
  skipAfterSeconds?: number;
  minTimeBetweenAds?: number;
}

export function InterstitialProvider({ 
  children,
  skipAfterSeconds = 5,
  minTimeBetweenAds = 180000,
}: InterstitialProviderProps) {
  const [state, setState] = useState<InterstitialState>({
    isVisible: false,
    countdown: skipAfterSeconds,
    canSkip: false,
  });
  const [impressionCount, setImpressionCount] = useState(0);
  const [lastAdTime, setLastAdTime] = useState(0);
  const onCloseRef = useRef<(() => void) | undefined>(undefined);

  const showInterstitial = useCallback((onClose?: () => void) => {
    const now = Date.now();
    if (now - lastAdTime < minTimeBetweenAds) {
      onClose?.();
      return;
    }

    onCloseRef.current = onClose;
    setLastAdTime(now);
    setImpressionCount(prev => prev + 1);
    setState({
      isVisible: true,
      countdown: skipAfterSeconds,
      canSkip: false,
    });
  }, [lastAdTime, minTimeBetweenAds, skipAfterSeconds]);

  const hideInterstitial = useCallback(() => {
    setState(prev => ({ ...prev, isVisible: false }));
    onCloseRef.current?.();
    onCloseRef.current = undefined;
  }, []);

  useEffect(() => {
    if (!state.isVisible || state.canSkip) return;

    const timer = setInterval(() => {
      setState(prev => {
        const newCountdown = prev.countdown - 1;
        if (newCountdown <= 0) {
          return { ...prev, countdown: 0, canSkip: true };
        }
        return { ...prev, countdown: newCountdown };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [state.isVisible, state.canSkip]);

  return (
    <InterstitialContext.Provider value={{ showInterstitial, hideInterstitial, state, impressionCount }}>
      {children}
      {state.isVisible && (
        <InterstitialOverlay 
          countdown={state.countdown}
          canSkip={state.canSkip}
          onClose={hideInterstitial}
        />
      )}
    </InterstitialContext.Provider>
  );
}

interface InterstitialOverlayProps {
  countdown: number;
  canSkip: boolean;
  onClose: () => void;
}

function InterstitialOverlay({ countdown, canSkip, onClose }: InterstitialOverlayProps) {
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
  const slotId = process.env.NEXT_PUBLIC_AD_SLOT_INTERSTITIAL;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95">
      <div className="relative w-full max-w-2xl mx-4">
        <div className="absolute top-4 right-4 z-10">
          {canSkip ? (
            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              Skip Ad <span className="text-xl">✕</span>
            </button>
          ) : (
            <div className="px-4 py-2 bg-slate-800 rounded-lg text-slate-400">
              Skip in {countdown}s
            </div>
          )}
        </div>

        <div className="bg-slate-800 rounded-2xl overflow-hidden">
          <div className="text-xs text-slate-500 text-center py-2 bg-slate-900/50">
            ADVERTISEMENT
          </div>

          {clientId && slotId ? (
            <div className="min-h-[400px] flex items-center justify-center">
              <ins
                className="adsbygoogle"
                style={{ display: 'block', width: '100%', height: '400px' }}
                data-ad-client={clientId}
                data-ad-slot={slotId}
                data-ad-format="auto"
              />
            </div>
          ) : (
            <div className="min-h-[400px] flex items-center justify-center bg-gradient-to-br from-slate-700 to-slate-800">
              <div className="text-center p-8">
                <div className="text-8xl mb-4">📢</div>
                <h3 className="text-2xl font-bold mb-2">Ad Space</h3>
                <p className="text-slate-400 mb-4">
                  This is where your interstitial ad would appear
                </p>
                <div className="text-xs text-slate-500">
                  Configure NEXT_PUBLIC_AD_SLOT_INTERSTITIAL to enable
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 text-center text-sm text-slate-500">
          Support the game by viewing ads! 💜
        </div>
      </div>
    </div>
  );
}

export function useShowAdOnEvent(options: {
  triggerAfterCount?: number;
  eventName?: string;
} = {}) {
  const { showInterstitial } = useInterstitial();
  const { triggerAfterCount = 5 } = options;
  const eventCountRef = useRef(0);

  const triggerEvent = useCallback((onComplete?: () => void) => {
    eventCountRef.current += 1;
    
    if (eventCountRef.current >= triggerAfterCount) {
      eventCountRef.current = 0;
      showInterstitial(onComplete);
    } else {
      onComplete?.();
    }
  }, [showInterstitial, triggerAfterCount]);

  const resetCount = useCallback(() => {
    eventCountRef.current = 0;
  }, []);

  return { triggerEvent, resetCount, currentCount: eventCountRef.current };
}
