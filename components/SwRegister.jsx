'use client';
import { useEffect } from 'react';

// Регистрира service worker-а (само в истинската версия) и запомня, че е отворено от Android приложението.
export default function SwRegister() {
  useEffect(() => {
    try {
      if (new URLSearchParams(window.location.search).get('app') === 'android') localStorage.setItem('fy-app', 'android');
    } catch {}
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }, []);
  return null;
}
