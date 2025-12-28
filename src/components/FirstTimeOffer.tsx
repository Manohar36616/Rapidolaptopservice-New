import { useState, useEffect } from "react";
import { X, Gift, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

const FirstTimeOffer = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // Check if user has seen this before
    const hasSeenOffer = localStorage.getItem("firstTimeOfferSeen");

    if (!hasSeenOffer) {
      // Show after 5 seconds (10s on mobile)
      const isMobile = window.innerWidth < 768;
      const delay = isMobile ? 10000 : 5000;

      const timer = setTimeout(() => {
        setIsVisible(true);
      }, delay);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleDismiss = () => {
    setIsDismissed(true);
    setTimeout(() => setIsVisible(false), 300);
    localStorage.setItem("firstTimeOfferSeen", "true");
  };

  const handleClaim = () => {
    // Navigate to booking or open WhatsApp
    const message = encodeURIComponent(
      "Hi! I want to claim the first-time customer offer (10% OFF + Free Diagnosis)"
    );
    window.open(`https://wa.me/919876543210?text=${message}`, "_blank");
    handleDismiss();
  };

  if (!isVisible) return null;

  return (
    <div
      className={`fixed bottom-24 left-4 right-4 md:left-auto md:right-6 md:w-96 z-40 transition-all duration-300 ${isDismissed ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
        }`}
    >
      <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-2xl p-6 shadow-2xl shadow-purple-500/30 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>

        {/* Close button */}
        <button
          onClick={handleDismiss}
          className="absolute top-3 right-3 text-white/70 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content */}
        <div className="relative">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-10 h-10 bg-amber-400 rounded-full flex items-center justify-center">
              <Gift className="w-5 h-5 text-purple-900" />
            </div>
            <div className="flex items-center gap-1 bg-amber-400 text-purple-900 px-3 py-1 rounded-full text-xs font-bold">
              <Sparkles className="w-3 h-3" />
              FIRST TIME CUSTOMER
            </div>
          </div>

          <h3 className="text-xl font-bold text-white mb-2">
            Welcome Offer! 🎉
          </h3>
          <p className="text-white/90 mb-4">
            Get <span className="font-bold text-amber-300">10% OFF</span> on your first repair +
            <span className="font-bold text-amber-300"> FREE Diagnosis</span>
          </p>

          <div className="flex items-center gap-2 bg-white/20 rounded-lg px-3 py-2 mb-4">
            <span className="text-white/70 text-sm">Use code:</span>
            <span className="font-mono font-bold text-amber-300 text-lg">WELCOME10</span>
          </div>

          <Button
            onClick={handleClaim}
            className="w-full bg-amber-400 hover:bg-amber-500 text-purple-900 font-bold h-12"
          >
            Claim Offer Now
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>

          <p className="text-xs text-white/60 text-center mt-3">
            Limited time offer • Valid for new customers only
          </p>
        </div>
      </div>
    </div>
  );
};

export default FirstTimeOffer;
