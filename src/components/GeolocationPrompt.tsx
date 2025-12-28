
import React, { useEffect, useState } from 'react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { MapPin } from "lucide-react";
import { useGeolocationContext } from "@/context/GeolocationContext";

export function GeolocationPrompt() {
  const [open, setOpen] = useState(false);
  const { updateGeolocation, geolocationData } = useGeolocationContext();
  const [hasInitialized, setHasInitialized] = useState(false);
  
  useEffect(() => {
    // Only run this effect once
    if (hasInitialized) {
      return;
    }
    
    // Check if this is a mobile device
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );
    
    // Check if we've already shown the prompt in this session or browser storage
    const hasShownPrompt = sessionStorage.getItem('geolocationPromptShown');
    const hasDenied = localStorage.getItem('geolocationPromptDenied');
    
    // Check permission status if available
    const permissionStatus = geolocationData.permissionStatus;
    
    // Attempt to get permission silently first
    if (!hasShownPrompt && !hasDenied) {
      // If we know the permission is denied, don't show the prompt again
      if (permissionStatus && permissionStatus.state === 'denied') {
        localStorage.setItem('geolocationPromptDenied', 'true');
        setHasInitialized(true);
        return;
      }
      
      // If the permission is already granted, update location without showing prompt
      if (permissionStatus && permissionStatus.state === 'granted') {
        updateGeolocation().catch(error => {
          console.warn('Failed to update geolocation during initial check:', error);
        });
        setHasInitialized(true);
        return;
      }
      
      // Try to get permission silently first for desktop users
      // For mobile, show alert dialog as browsers typically require user interaction
      if (!isMobile) {
        navigator.geolocation.getCurrentPosition(
          () => {
            // Success - location granted silently
            updateGeolocation().catch(console.error);
          },
          () => {
            // Failed silently, but we won't show a prompt automatically
          },
          { timeout: 5000 }
        );
        sessionStorage.setItem('geolocationPromptShown', 'true');
        setHasInitialized(true);
        return;
      }
      
      // For mobile - show the prompt after a delay
      const timer = setTimeout(() => {
        setOpen(true);
        sessionStorage.setItem('geolocationPromptShown', 'true');
        setHasInitialized(true);
      }, 1500);
      
      return () => clearTimeout(timer);
    } else {
      setHasInitialized(true);
    }
  }, [geolocationData.permissionStatus, hasInitialized, updateGeolocation]);

  const handleAllow = () => {
    updateGeolocation().catch(error => {
      console.error('Error updating geolocation after user allowed it:', error);
    });
    setOpen(false);
  };

  const handleDeny = () => {
    setOpen(false);
    localStorage.setItem('geolocationPromptDenied', 'true');
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogContent className="max-w-[350px]">
        <AlertDialogHeader>
          <div className="flex justify-center mb-4">
            <div className="bg-uc-blue/10 p-4 rounded-full">
              <MapPin className="h-8 w-8 text-uc-blue" />
            </div>
          </div>
          <AlertDialogTitle className="text-center">Allow Location Access</AlertDialogTitle>
          <AlertDialogDescription className="text-center">
            We need your location to provide you with laptop repair services nearest to you.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex flex-col gap-2 sm:gap-0">
          <AlertDialogAction 
            onClick={handleAllow}
            className="bg-uc-blue hover:bg-uc-blue/90 transition-all duration-1500"
          >
            Allow
          </AlertDialogAction>
          <AlertDialogCancel onClick={handleDeny} className="transition-all duration-1500">
            Not now
          </AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
