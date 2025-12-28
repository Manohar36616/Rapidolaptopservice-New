
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { Phone, MapPin, Clock, Shield } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useGoogleAds } from "@/hooks/useGoogleAds";
import { useMobileOptimization } from "@/hooks/useMobileOptimization";

interface MobileOptimizedCTAProps {
  text?: string;
  price?: string;
  service?: string;
}

const MobileOptimizedCTA = ({ text, price, service }: MobileOptimizedCTAProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [userLocation, setUserLocation] = useState<string>("");
  const location = useLocation();
  const { trackPhoneCall, trackWhatsAppClick } = useGoogleAds();
  const { isMobile, canInstallPWA, installPWA } = useMobileOptimization();
  
  // Get user location for ads targeting
  useEffect(() => {
    if (navigator.geolocation && isMobile) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=14`)
            .then(res => res.json())
            .then(data => {
              const area = data.address?.suburb || data.address?.neighbourhood || 'Hyderabad';
              setUserLocation(area);
            })
            .catch(() => setUserLocation('Hyderabad'));
        },
        () => setUserLocation('Hyderabad')
      );
    }
  }, [isMobile]);

  // Enhanced mobile-specific defaults
  const getEnhancedValues = () => {
    const baseValues = {
      text: text || "Book Repair",
      price: price || "Starting ₹1500",
      service: service || "Laptop Repair"
    };

    if (location.pathname.includes("/category/screen-replacement")) {
      return {
        text: "Fix Screen Now",
        price: "₹3500",
        service: "Screen Replacement"
      };
    } else if (location.pathname.includes("/category/battery-issues")) {
      return {
        text: "Replace Battery",
        price: "₹2500", 
        service: "Battery Replacement"
      };
    }
    
    return baseValues;
  };
  
  const values = getEnhancedValues();
  
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 200;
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
    const locationText = userLocation ? ` in ${userLocation}` : ' in Hyderabad';
    let message = `Hi, I need ${values.service} service${locationText} for ${values.price}. `;
    
    if (isMobile) {
      message += 'I found you through Google search on mobile. ';
    }
    
    message += 'Can I book an appointment?';
    
    trackWhatsAppClick(values.service, parseInt(values.price.replace(/[^\d]/g, '')));
    window.open(`https://wa.me/919346583393?text=${encodeURIComponent(message)}`, '_blank');
  };
  
  if (!isVisible || !isMobile) return null;
  
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-gray-200 p-3 z-50">
      {/* Trust indicators for mobile */}
      <div className="flex justify-center space-x-4 mb-2 text-xs text-gray-600">
        <div className="flex items-center">
          <Shield className="h-3 w-3 mr-1 text-green-600" />
          <span>Verified</span>
        </div>
        <div className="flex items-center">
          <Clock className="h-3 w-3 mr-1 text-blue-600" />
          <span>Same Day</span>
        </div>
        <div className="flex items-center">
          <MapPin className="h-3 w-3 mr-1 text-purple-600" />
          <span>{userLocation || 'Hyderabad'}</span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <div className="flex-1">
          <p className="font-bold text-base leading-tight">{values.text}</p>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-xs bg-green-100 text-green-800">
              {values.price}
            </Badge>
            {canInstallPWA && (
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={installPWA}
                className="text-xs p-1 h-auto"
              >
                Install App
              </Button>
            )}
          </div>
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
            className="bg-[#25D366] hover:bg-[#128C7E] text-white px-4 py-2 h-12 touch-manipulation"
          >
            <WhatsAppIcon className="h-4 w-4 mr-2" />
            <span className="font-bold">Book Now</span>
          </Button>
        </div>
      </div>
      
      {/* Quick service indicators */}
      <div className="text-center text-xs text-gray-500 mt-1">
        ⚡ Free pickup • 💯 90-day warranty • 📱 WhatsApp updates
      </div>
    </div>
  );
};

export default MobileOptimizedCTA;
