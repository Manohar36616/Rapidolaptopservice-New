import { useState, useEffect, useCallback } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Phone, Gift, Clock, X } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { useGoogleAds } from '@/hooks/useGoogleAds';

const ExitIntentPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasShown, setHasShown] = useState(false);
  const { trackConversion, trackWhatsAppClick, trackPhoneCall } = useGoogleAds();

  const showPopup = useCallback(() => {
    if (hasShown) return;
    
    // Check if already shown this session
    const alreadyShown = sessionStorage.getItem('exit_popup_shown');
    if (alreadyShown) return;

    setIsOpen(true);
    setHasShown(true);
    sessionStorage.setItem('exit_popup_shown', 'true');
    trackConversion('exit_intent_shown');
  }, [hasShown, trackConversion]);

  useEffect(() => {
    // Desktop: Mouse leave detection
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) {
        showPopup();
      }
    };

    // Mobile: Back button and scroll up detection
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      // If user scrolls up quickly from below fold
      if (lastScrollY > 300 && currentScrollY < lastScrollY - 100) {
        showPopup();
      }
      lastScrollY = currentScrollY;
    };

    // Add event listeners
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Also show after 45 seconds if not interacted
    const timeoutId = setTimeout(() => {
      showPopup();
    }, 45000);

    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timeoutId);
    };
  }, [showPopup]);

  const handleCall = () => {
    trackPhoneCall('exit_popup');
    window.location.href = 'tel:+919346583393';
    setIsOpen(false);
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      'Hi! I saw the 10% discount offer on your website. I need laptop repair service. Can you help?'
    );
    trackWhatsAppClick('exit_popup');
    window.open(`https://wa.me/919346583393?text=${message}`, '_blank');
    setIsOpen(false);
  };

  const handleClose = () => {
    trackConversion('exit_intent_closed');
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md bg-gradient-to-br from-primary/5 to-secondary/10 border-primary/20">
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100 transition-opacity"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </button>
        
        <DialogHeader className="text-center pb-2">
          <div className="flex justify-center mb-3">
            <div className="bg-primary/10 p-3 rounded-full">
              <Gift className="h-8 w-8 text-primary" />
            </div>
          </div>
          <DialogTitle className="text-xl font-bold text-foreground">
            Wait! Don't Leave Yet 🎁
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 text-center">
          <Badge className="bg-green-100 text-green-800 text-sm px-4 py-1">
            Special Offer - 10% OFF
          </Badge>
          
          <p className="text-muted-foreground">
            Get <span className="font-bold text-primary">10% discount</span> on your first laptop repair service when you book now!
          </p>

          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4 text-destructive" />
            <span>Offer expires in 30 minutes</span>
          </div>

          <div className="flex flex-col gap-3 pt-2">
            <Button
              onClick={handleWhatsApp}
              size="lg"
              className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-semibold"
            >
              <WhatsAppIcon className="h-5 w-5 mr-2" />
              Claim via WhatsApp
            </Button>
            
            <Button
              onClick={handleCall}
              size="lg"
              variant="outline"
              className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Phone className="h-5 w-5 mr-2" />
              Call Now for Discount
            </Button>
          </div>

          <p className="text-xs text-muted-foreground">
            No spam. Just quick laptop repair service.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ExitIntentPopup;
