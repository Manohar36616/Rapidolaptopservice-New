import { useState, useEffect } from 'react';
import { X, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { useGoogleAds } from '@/hooks/useGoogleAds';

const LimitedOfferBanner = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [slotsLeft, setSlotsLeft] = useState(5);
  const { trackWhatsAppClick, trackConversion } = useGoogleAds();

  useEffect(() => {
    // Show banner after 5 seconds
    const showTimeout = setTimeout(() => {
      const dismissed = sessionStorage.getItem('offer_banner_dismissed');
      if (!dismissed) {
        setIsVisible(true);
        trackConversion('offer_banner_shown');
      }
    }, 5000);

    // Simulate slots decreasing
    const interval = setInterval(() => {
      setSlotsLeft(prev => {
        if (prev <= 2) return 2; // Always keep at least 2 slots
        return Math.random() > 0.7 ? prev - 1 : prev;
      });
    }, 30000);

    return () => {
      clearTimeout(showTimeout);
      clearInterval(interval);
    };
  }, [trackConversion]);

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      'Hi! I want to book a slot for laptop repair service today. Is the slot still available?'
    );
    trackWhatsAppClick('offer_banner');
    window.open(`https://wa.me/919346583393?text=${message}`, '_blank');
  };

  const handleDismiss = () => {
    setIsVisible(false);
    sessionStorage.setItem('offer_banner_dismissed', 'true');
    trackConversion('offer_banner_dismissed');
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 animate-in slide-in-from-bottom duration-500">
      <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 flex-1">
              <div className="hidden sm:flex items-center justify-center bg-primary-foreground/20 rounded-full p-2">
                <Zap className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm sm:text-base">
                  🔥 Only <span className="text-yellow-300">{slotsLeft} slots</span> left for same-day service!
                </p>
                <p className="text-xs sm:text-sm opacity-90">
                  Book now & get priority doorstep repair
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                onClick={handleWhatsApp}
                size="sm"
                className="bg-[#25D366] hover:bg-[#128C7E] text-white font-semibold whitespace-nowrap"
              >
                <WhatsAppIcon className="h-4 w-4 mr-1.5" />
                <span className="hidden sm:inline">Book Slot</span>
                <span className="sm:hidden">Book</span>
              </Button>
              
              <button
                onClick={handleDismiss}
                className="p-1.5 hover:bg-primary-foreground/20 rounded-full transition-colors"
                aria-label="Dismiss"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LimitedOfferBanner;
