'use client';

import { useEffect } from 'react';

const RELAY_URL = 'https://fleet.pnsjy.in/api/v1/logs';
const recentFingerprints: Record<string, number> = {};

export function DiagnosticsTelemetry() {
  useEffect(() => {
    function sendLog(tag: string, message: string, level = 'ERROR', metadata?: unknown) {
      const fp = `${tag}::${message.slice(0, 100)}`;
      const now = Date.now();
      if (recentFingerprints[fp] && now - recentFingerprints[fp] < 15000) return;
      recentFingerprints[fp] = now;

      const payload = JSON.stringify({
        app_id: 'portfolio',
        tag,
        level,
        message: message.slice(0, 500),
        platform: 'web',
        metadata: metadata || null,
        timestamp: new Date().toISOString(),
      });

      try {
        if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
          const blob = new Blob([payload], { type: 'application/json' });
          if (navigator.sendBeacon(RELAY_URL, blob)) return;
        }
      } catch (_) {}

      try {
        fetch(RELAY_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: payload,
          keepalive: true,
        }).catch(() => {});
      } catch (_) {}
    }

    const errorHandler = (event: ErrorEvent) => {
      const msg = event.message || (event.error && event.error.message) || 'Script error';
      sendLog('WindowError', msg, 'ERROR', {
        stack: event.error?.stack?.slice(0, 500),
        url: window.location.href,
      });
    };

    const rejectionHandler = (event: PromiseRejectionEvent) => {
      const reason = event.reason;
      const msg = typeof reason === 'string' ? reason : reason?.message || 'Unhandled rejection';
      sendLog('UnhandledRejection', msg, 'ERROR', {
        stack: reason?.stack?.slice(0, 500),
        url: window.location.href,
      });
    };

    window.addEventListener('error', errorHandler);
    window.addEventListener('unhandledrejection', rejectionHandler);

    return () => {
      window.removeEventListener('error', errorHandler);
      window.removeEventListener('unhandledrejection', rejectionHandler);
    };
  }, []);

  return null;
}
