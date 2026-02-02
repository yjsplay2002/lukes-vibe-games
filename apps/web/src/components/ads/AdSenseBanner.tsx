'use client';

import { useEffect, useRef, useState } from 'react';

declare global {
  interface Window {
    adsbygoogle: unknown[];
  }
}

interface AdSenseBannerProps {
  slotId: string;
  format?: 'auto' | 'horizontal' | 'vertical' | 'rectangle';
  style?: React.CSSProperties;
  className?: string;
}

export function AdSenseBanner({ 
  slotId, 
  format = 'auto',
  style,
  className = ''
}: AdSenseBannerProps) {
  const adRef = useRef<HTMLModElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

  useEffect(() => {
    if (!clientId || !slotId) {
      setHasError(true);
      return;
    }

    try {
      if (adRef.current && !isLoaded) {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        setIsLoaded(true);
      }
    } catch {
      setHasError(true);
    }
  }, [clientId, slotId, isLoaded]);

  if (!clientId || hasError) {
    return (
      <div className={`bg-slate-800/50 border border-slate-700/50 rounded-lg flex items-center justify-center ${className}`}
           style={{ minHeight: '90px', ...style }}>
        <div className="text-center text-slate-500 p-4">
          <div className="text-xs mb-1">AD PLACEHOLDER</div>
          <div className="text-xs opacity-60">Configure NEXT_PUBLIC_ADSENSE_CLIENT_ID</div>
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: 'block', ...style }}
        data-ad-client={clientId}
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}

export function BannerAdTop() {
  const slotId = process.env.NEXT_PUBLIC_AD_SLOT_BANNER_TOP || '';
  
  return (
    <div className="w-full max-w-4xl mx-auto my-4">
      <AdSenseBanner 
        slotId={slotId}
        format="horizontal"
        style={{ minHeight: '90px' }}
        className="rounded-xl overflow-hidden"
      />
    </div>
  );
}

export function BannerAdBottom() {
  const slotId = process.env.NEXT_PUBLIC_AD_SLOT_BANNER_BOTTOM || '';
  
  return (
    <div className="w-full max-w-4xl mx-auto my-4">
      <div className="text-xs text-slate-500 text-center mb-1">ADVERTISEMENT</div>
      <AdSenseBanner 
        slotId={slotId}
        format="horizontal"
        style={{ minHeight: '90px' }}
        className="rounded-xl overflow-hidden"
      />
    </div>
  );
}
