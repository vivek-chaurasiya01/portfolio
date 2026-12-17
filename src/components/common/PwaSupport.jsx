'use client';
import React, { useEffect, useState } from 'react';
import { Download, X } from 'lucide-react';
import { toast } from 'react-toastify';

const DISMISS_KEY = 'vivek_pwa_install_dismissed';

/**
 * Registers the PWA Service Worker (/sw.js) and provides a floating
 * one-click "Install App" banner when the browser triggers beforeinstallprompt.
 */
export default function PwaSupport() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js', { scope: '/' })
        .catch(() => {
          // Ignore registration errors in unsupported environments
        });
    }

    const isStandalone =
      window.matchMedia?.('(display-mode: standalone)')?.matches ||
      window.navigator.standalone === true;
    if (isStandalone) return undefined;

    const dismissed = sessionStorage.getItem(DISMISS_KEY) === '1';

    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      if (!dismissed) {
        setVisible(true);
      }
    };

    const handleAppInstalled = () => {
      setVisible(false);
      setDeferredPrompt(null);
      toast.success('Portfolio App installed successfully!');
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setVisible(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  };

  if (!visible || !deferredPrompt) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-xs bg-white border border-emerald-500/40 shadow-[0_14px_34px_rgba(15,23,42,0.16)] p-3.5 flex items-center gap-3">
      <img
        src="/pwa-192x192.png"
        alt="Vivek Dev App"
        className="w-10 h-10 object-contain shrink-0"
      />
      <div className="min-w-0 flex-1">
        <div className="text-xs font-extrabold text-gray-900 truncate">
          Install Vivek Portfolio
        </div>
        <div className="text-[11px] text-gray-500 truncate">
          Quick access &amp; offline support
        </div>
      </div>
      <button
        type="button"
        onClick={handleInstall}
        className="inline-flex items-center gap-1.5 px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer shrink-0 transition-colors"
      >
        <Download className="w-3.5 h-3.5" />
        <span>Install</span>
      </button>
      <button
        type="button"
        onClick={handleDismiss}
        aria-label="Dismiss install prompt"
        className="p-1 text-gray-400 hover:text-gray-700 cursor-pointer shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
