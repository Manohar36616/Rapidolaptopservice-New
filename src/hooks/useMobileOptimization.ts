
import { useEffect, useState } from 'react';
import { useIsMobile } from './use-mobile';

export const useMobileOptimization = () => {
  const isMobile = useIsMobile();
  const [isStandalone, setIsStandalone] = useState(false);
  const [canInstallPWA, setCanInstallPWA] = useState(false);

  useEffect(() => {
    // Check if app is running in standalone mode (PWA)
    setIsStandalone(window.matchMedia('(display-mode: standalone)').matches);
    
    // Check if PWA can be installed
    let deferredPrompt: any;
    
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      deferredPrompt = e;
      setCanInstallPWA(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const installPWA = async () => {
    if (canInstallPWA) {
      const result = await (window as any).deferredPrompt?.prompt();
      console.log('PWA install result:', result);
      setCanInstallPWA(false);
    }
  };

  const preloadCriticalResources = () => {
    if (isMobile) {
      // Preload critical mobile resources
      const link = document.createElement('link');
      link.rel = 'preload';
      link.href = '/lovable-uploads/e502bbc0-23cd-42e2-a6c5-4e013ce819aa.png';
      link.as = 'image';
      document.head.appendChild(link);
    }
  };

  useEffect(() => {
    preloadCriticalResources();
  }, [isMobile]);

  return {
    isMobile,
    isStandalone,
    canInstallPWA,
    installPWA
  };
};
