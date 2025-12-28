
import React, { useState, useEffect, useCallback } from 'react';
import { toast } from "@/components/ui/use-toast";

interface GeolocationState {
  latitude: number | null;
  longitude: number | null;
  city: string | null;
  area: string | null;
  isLoading: boolean;
  error: string | null;
  permissionStatus: PermissionStatus | null;
  hasShownErrorToast: boolean;
  permissionDenied: boolean;
}

interface GeolocationResult {
  geolocation: GeolocationState;
  getCurrentLocation: (showToast?: boolean) => Promise<void>;
  checkPermissionStatus: () => Promise<PermissionStatus | null>;
}

export function useGeolocation(): GeolocationResult {
  const [geolocation, setGeolocation] = useState<GeolocationState>({
    latitude: null,
    longitude: null,
    city: null,
    area: null,
    isLoading: false,
    error: null,
    permissionStatus: null,
    hasShownErrorToast: false,
    permissionDenied: false
  });
  
  const toastShownRef = React.useRef<boolean>(false);
  
  useEffect(() => {
    const isDenied = localStorage.getItem('geolocationPromptDenied') === 'true';
    if (isDenied) {
      setGeolocation(prev => ({
        ...prev,
        permissionDenied: true
      }));
    }
  }, []);
  
  const checkPermissionStatus = useCallback(async (): Promise<PermissionStatus | null> => {
    if (navigator.permissions && navigator.permissions.query) {
      try {
        const permissionStatus = await navigator.permissions.query({ name: 'geolocation' as PermissionName });
        
        permissionStatus.addEventListener('change', () => {
          setGeolocation(prev => ({
            ...prev,
            permissionStatus,
            permissionDenied: permissionStatus.state === 'denied'
          }));
          
          if (permissionStatus.state === 'denied') {
            localStorage.setItem('geolocationPromptDenied', 'true');
          } else if (permissionStatus.state === 'granted') {
            localStorage.removeItem('geolocationPromptDenied');
          }
        });
        
        setGeolocation(prev => ({
          ...prev,
          permissionStatus,
          permissionDenied: permissionStatus.state === 'denied'
        }));
        
        if (permissionStatus.state === 'denied') {
          localStorage.setItem('geolocationPromptDenied', 'true');
        }
        
        return permissionStatus;
      } catch (error) {
        console.error('Error checking permission status:', error);
        return null;
      }
    }
    return null;
  }, []);

  const getLocationFromCoordinates = async (latitude: number, longitude: number): Promise<{city: string, area: string}> => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=14`
      );
      const data = await response.json();
      
      const city = data.address?.city || 
                  data.address?.town || 
                  data.address?.village || 
                  'Unknown location';
      
      const area = data.address?.suburb || 
                  data.address?.neighbourhood || 
                  data.address?.road ||
                  data.address?.hamlet ||
                  '';
      
      return { city, area };
    } catch (error) {
      console.error('Error fetching location details:', error);
      return { city: 'Unknown location', area: '' };
    }
  };

  const getCurrentLocation = async (showToast: boolean = false): Promise<void> => {
    if (!navigator.geolocation) {
      setGeolocation(prev => ({
        ...prev,
        error: "Geolocation is not supported by your browser",
        isLoading: false
      }));
      
      if (showToast && !toastShownRef.current) {
        toast({
          title: "Location Error",
          description: "Geolocation is not supported by your browser",
          variant: "destructive"
        });
        
        toastShownRef.current = true;
      }
      return;
    }

    setGeolocation(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        const geoWatchId = navigator.geolocation.watchPosition(
          (position) => {
            navigator.geolocation.clearWatch(geoWatchId);
            resolve(position);
          },
          (error) => {
            navigator.geolocation.clearWatch(geoWatchId);
            reject(error);
          },
          {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 0
          }
        );
        
        setTimeout(() => {
          navigator.geolocation.clearWatch(geoWatchId);
          reject(new Error("Location request timed out. Please try again."));
        }, 16000);
      });

      const { latitude, longitude } = position.coords;
      const { city, area } = await getLocationFromCoordinates(latitude, longitude);
      
      const permissionStatus = await checkPermissionStatus();
      
      localStorage.removeItem('geolocationPromptDenied');
      
      setGeolocation({
        latitude,
        longitude,
        city,
        area,
        isLoading: false,
        error: null,
        permissionStatus,
        hasShownErrorToast: false,
        permissionDenied: false
      });

      // Reset toast tracking and only show toast if specifically requested
      toastShownRef.current = false;

      if (showToast) {
        const locationDisplay = area ? `${city} (${area})` : city;
        toast({
          title: "Location Updated",
          description: `Your location: ${locationDisplay}`,
        });
      }
    } catch (error) {
      console.error('Error getting location:', error);
      let errorMessage = "Failed to get your location";
      let isDenied = false;
      
      if (error instanceof GeolocationPositionError) {
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = "You denied the request for geolocation";
            isDenied = true;
            localStorage.setItem('geolocationPromptDenied', 'true');
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = "Location information is unavailable";
            break;
          case error.TIMEOUT:
            errorMessage = "The request to get your location timed out. Try again later.";
            break;
        }
      } else {
        errorMessage = error instanceof Error ? error.message : "Failed to get your location";
      }
      
      setGeolocation(prev => ({
        ...prev,
        error: errorMessage,
        isLoading: false,
        hasShownErrorToast: true,
        permissionDenied: isDenied
      }));
      
      if (showToast && !toastShownRef.current) {
        toast({
          title: "Location Error",
          description: errorMessage,
          variant: "destructive"
        });
        toastShownRef.current = true;
      }
    }
  };

  useEffect(() => {
    checkPermissionStatus();
  }, [checkPermissionStatus]);

  return { geolocation, getCurrentLocation, checkPermissionStatus };
}
