type EventName =
  | 'game_start'
  | 'game_click'
  | 'generator_purchase'
  | 'upgrade_purchase'
  | 'prestige'
  | 'premium_view'
  | 'premium_purchase'
  | 'ad_view'
  | 'ad_click'
  | 'achievement_unlock'
  | 'tab_change'
  | 'save_export'
  | 'save_import';

interface EventData {
  [key: string]: string | number | boolean;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function initAnalytics(measurementId: string) {
  if (typeof window === 'undefined') return;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    page_path: window.location.pathname,
  });
}

export function trackEvent(eventName: EventName, data?: EventData) {
  if (typeof window === 'undefined') return;

  if (window.gtag) {
    window.gtag('event', eventName, data);
  }

  if (process.env.NODE_ENV === 'development') {
    console.log(`[Analytics] ${eventName}`, data);
  }
}

export function trackPageView(path: string) {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('config', process.env.NEXT_PUBLIC_GA_ID || '', {
    page_path: path,
  });
}

export function trackTiming(category: string, variable: string, value: number) {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'timing_complete', {
    event_category: category,
    name: variable,
    value: Math.round(value),
  });
}

export function trackRetention(day: number) {
  trackEvent('game_start', {
    retention_day: day,
    returning_user: day > 0,
  });
}

export function getRetentionDay(): number {
  if (typeof window === 'undefined') return 0;

  const firstVisit = localStorage.getItem('first_visit');
  if (!firstVisit) {
    localStorage.setItem('first_visit', Date.now().toString());
    return 0;
  }

  const daysSinceFirst = Math.floor(
    (Date.now() - parseInt(firstVisit)) / (1000 * 60 * 60 * 24)
  );
  return daysSinceFirst;
}

export function trackSession() {
  const retentionDay = getRetentionDay();
  trackRetention(retentionDay);

  const sessionStart = Date.now();
  
  const trackSessionEnd = () => {
    const sessionDuration = (Date.now() - sessionStart) / 1000;
    trackTiming('engagement', 'session_duration', sessionDuration);
  };

  window.addEventListener('beforeunload', trackSessionEnd);
}
