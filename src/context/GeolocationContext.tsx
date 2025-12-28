
import React, { createContext, useContext, useEffect, useState, useRef } from 'react';
import { useGeolocation } from '@/hooks/use-geolocation';

// Define the context type
type GeolocationContextType = {
  geolocationData: {
    city: string | null;
    area: string | null;
    isLoading: boolean;
    permissionStatus: PermissionStatus | null;
    permissionDenied: boolean;
  };
  updateGeolocation: () => Promise<void>;
  defaultLocation: {
    city: string;
    area: string;
  };
  hasLoadedLocation: boolean;
};

const DEFAULT_LOCATION = {
  city: "Hyderabad",
  area: "Kukatpally, Miyapur"
};

// Create context with default values
const GeolocationContext = createContext<GeolocationContextType>({
  geolocationData: {
    city: null,
    area: null,
    isLoading: false,
    permissionStatus: null,
    permissionDenied: false
  },
  updateGeolocation: async () => {},
  defaultLocation: DEFAULT_LOCATION,
  hasLoadedLocation: false
});

// Provider component
export const GeolocationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { geolocation, getCurrentLocation, checkPermissionStatus } = useGeolocation();
  const [hasLoadedLocation, setHasLoadedLocation] = useState(false);
  const [geolocationData, setGeolocationData] = useState({
    city: geolocation.city,
    area: geolocation.area,
    isLoading: geolocation.isLoading,
    permissionStatus: geolocation.permissionStatus,
    permissionDenied: geolocation.permissionDenied
  });
  
  // Use a ref to prevent multiple initialization attempts
  const hasInitialized = useRef(false);

  // Update context data when geolocation changes
  useEffect(() => {
    setGeolocationData({
      city: geolocation.city,
      area: geolocation.area,
      isLoading: geolocation.isLoading,
      permissionStatus: geolocation.permissionStatus,
      permissionDenied: geolocation.permissionDenied
    });
    
    // If we have location data or permission denied, mark as loaded
    if (geolocation.city || geolocation.permissionDenied) {
      setHasLoadedLocation(true);
    }
  }, [
    geolocation.city, 
    geolocation.area, 
    geolocation.isLoading, 
    geolocation.permissionStatus,
    geolocation.permissionDenied
  ]);

  // Check local storage on mount
  useEffect(() => {
    if (localStorage.getItem('geolocationPromptDenied') === 'true') {
      setGeolocationData(prev => ({
        ...prev,
        permissionDenied: true
      }));
      setHasLoadedLocation(true);
    }
  }, []);

  // Try to get location silently on mount, but only once
  useEffect(() => {
    const initializeGeolocation = async () => {
      // Prevent multiple initialization attempts
      if (hasInitialized.current) return;
      hasInitialized.current = true;
      
      try {
        const permissionStatus = await checkPermissionStatus();
        
        // If permission is already granted, get location without showing prompts
        if (permissionStatus?.state === 'granted') {
          await getCurrentLocation(false); // Pass false to not show toasts
        }
      } catch (error) {
        console.error("Failed to initialize geolocation:", error);
        // Mark as initialized even on error to prevent repeated attempts
        setHasLoadedLocation(true);
      }
    };
    
    initializeGeolocation();
  }, [checkPermissionStatus, getCurrentLocation]);

  // Function to update geolocation data
  const updateGeolocation = async () => {
    await getCurrentLocation(false); // Always pass false to never show toast
  };

  return (
    <GeolocationContext.Provider value={{ 
      geolocationData, 
      updateGeolocation,
      defaultLocation: DEFAULT_LOCATION,
      hasLoadedLocation
    }}>
      {children}
    </GeolocationContext.Provider>
  );
};

// Custom hook to use the geolocation context
export const useGeolocationContext = () => useContext(GeolocationContext);
