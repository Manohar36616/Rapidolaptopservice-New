
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Laptop, MapPin, Locate } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { useGeolocationContext } from "@/context/GeolocationContext";

interface CTABannerProps {
  className?: string;
  location?: string;
  useGeoLocation?: boolean;
  autoFetchOnMobile?: boolean;
}

const CTABanner = ({ 
  className = "", 
  location = "Hyderabad",
  useGeoLocation = false,
  autoFetchOnMobile = false
}: CTABannerProps) => {
  const { geolocationData, updateGeolocation, defaultLocation, hasLoadedLocation } = useGeolocationContext();
  
  // Use detected city if geolocation is enabled and available
  const displayLocation = useGeoLocation && geolocationData.city 
    ? geolocationData.city 
    : (location === "Kukatpally, Miyapur, KPHB" ? "Ameenpur, Chandanagar" : location);
  
  // Get area details to display if available
  const displayArea = useGeoLocation && geolocationData.area ? geolocationData.area : "";
  
  // Full location string with area if available
  const fullLocationDisplay = displayArea ? `${displayLocation} (${displayArea})` : displayLocation;

  // Effect to handle auto fetch on mobile if enabled - with safeguards to prevent flickering
  useEffect(() => {
    if (autoFetchOnMobile && !hasLoadedLocation && !geolocationData.isLoading) {
      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      );
      
      // Only try to update location on mobile if permission isn't explicitly denied
      if (isMobile && !geolocationData.permissionDenied && geolocationData.permissionStatus?.state === 'granted') {
        updateGeolocation().catch(console.error);
      }
    }
  }, [autoFetchOnMobile, updateGeolocation, geolocationData.permissionStatus, geolocationData.permissionDenied, hasLoadedLocation, geolocationData.isLoading]);

  const handleWhatsApp = () => {
    const message = encodeURIComponent(`Hi, I need laptop repair services at my location in ${fullLocationDisplay}.`);
    window.open(`https://wa.me/919346583393?text=${message}`, '_blank');
  };

  const handleGetLocation = () => {
    // Prevent multiple rapid clicks
    if (geolocationData.isLoading) return;
    
    updateGeolocation();
  };

  return (
    <div className={`bg-white rounded-lg shadow-md overflow-hidden ${className}`}>
      <div className="flex flex-col md:flex-row items-center p-6 md:p-8">
        <div className="flex-shrink-0 bg-uc-blue/10 p-4 rounded-full mb-4 md:mb-0 md:mr-6 transition-transform duration-1500">
          <Laptop className="h-12 w-12 md:h-14 md:w-14 text-uc-blue transition-transform duration-1500" />
        </div>

        <div className="flex-grow text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
            <h3 className="text-xl md:text-2xl font-bold text-gray-800">
              Expert Laptop Technicians in {fullLocationDisplay}
            </h3>
            <MapPin className="h-6 w-6 text-uc-blue transition-transform duration-1500" />
          </div>
          
          <div className="flex flex-col md:flex-row md:items-center gap-2">
            <p className="text-gray-600">
              Fast & Reliable Doorstep Service – Book Now via WhatsApp
            </p>
            
            {useGeoLocation && !geolocationData.city && !geolocationData.isLoading && !geolocationData.permissionDenied && (
              <button 
                onClick={handleGetLocation}
                className="flex items-center gap-1 text-sm text-uc-blue hover:text-uc-blue/80 transition-colors duration-1500"
                disabled={geolocationData.isLoading}
              >
                <Locate className="h-5 w-5" />
                {geolocationData.isLoading ? 'Getting location...' : 'Use my current location'}
              </button>
            )}
          </div>
        </div>

        <div className="flex-shrink-0 mt-4 md:mt-0 md:ml-6">
          <Button
            onClick={handleWhatsApp}
            className="bg-[#25D366] hover:bg-[#128C7E] text-white font-medium px-6 py-5 h-auto shadow-lg hover:shadow-xl transition-all duration-1500 flex items-center gap-3 animate-[pulse_8s_ease-in-out_infinite] hover:animate-none hover:scale-105 active:scale-100"
          >
            <WhatsAppIcon size={24} />
            <span>WhatsApp Us Now</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CTABanner;
