
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { Phone } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useGoogleAds } from "@/hooks/useGoogleAds";

interface MobileCTAProps {
  text?: string;
  price?: string;
  service?: string;
}

const MobileCTA = ({ text, price, service }: MobileCTAProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const location = useLocation();
  const { trackPhoneCall, trackWhatsAppClick } = useGoogleAds();
  
  // Set default values based on route
  const getDefaultValues = () => {
    // Category page specific CTAs
    if (location.pathname.includes("/category/screen-replacement")) {
      return {
        text: text || "Fix My Screen",
        price: price || "₹3500",
        service: service || "Screen Replacement"
      };
    } else if (location.pathname.includes("/category/battery-issues")) {
      return {
        text: text || "Replace Battery",
        price: price || "₹2500", 
        service: service || "Battery Replacement"
      };
    } else if (location.pathname.includes("/category/keyboard-problems")) {
      return {
        text: text || "Fix Keyboard",
        price: price || "₹1500",
        service: service || "Keyboard Repair"
      };
    } else {
      return {
        text: text || "Book Repair",
        price: price || "Starting ₹1500",
        service: service || "Laptop Repair"
      };
    }
  };
  
  const values = getDefaultValues();
  
  // Show CTA after scrolling down
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 300;
      setIsVisible(scrolled);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  const handleCall = () => {
    trackPhoneCall(values.service);
    window.location.href = "tel:+919346583393";
  };
  
  const handleWhatsApp = () => {
    const message = encodeURIComponent(`Hi, I'm interested in ${values.service} service for ${values.price}. Can I book an appointment?`);
    trackWhatsAppClick(values.service, parseInt(values.price.replace(/[^\d]/g, '')));
    window.open(`https://wa.me/919346583393?text=${message}`, '_blank');
  };
  
  if (!isVisible) return null;
  
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-gray-200 p-3 z-50 sm:hidden">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-bold text-base">{values.text}</p>
          <p className="text-green-600 font-medium">{values.price}</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            className="rounded-full h-12 w-12 p-0 touch-manipulation" 
            onClick={handleCall}
          >
            <Phone className="h-5 w-5" />
          </Button>
          <Button 
            onClick={handleWhatsApp}
            className="bg-[#25D366] hover:bg-[#128C7E] text-white px-5 py-2 h-12 touch-manipulation"
            shadow="md"
          >
            <WhatsAppIcon className="h-5 w-5 mr-2" />
            <span className="font-bold">Book Now</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MobileCTA;
