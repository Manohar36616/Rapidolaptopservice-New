
import React, { useState, useEffect } from 'react';

interface LogoProps {
  className?: string;
}

// Create a simple Logo component that doesn't use react-router
const SplashLogo = ({ className }: LogoProps) => {
  return (
    <div className={`flex items-center ${className || ""}`}>
      <div className="flex flex-col items-center justify-center bg-rapido rounded-lg mr-3 px-2 py-1.5">
        <span className="text-rapido-dark font-bold text-sm leading-tight">RL</span>
        <span className="text-rapido-dark text-[8px] leading-tight">service</span>
      </div>
      <div className="flex flex-col">
        <span className="font-bold text-xl md:text-2xl text-black">
          Rapido<span className="text-rapido">Laptop</span>
        </span>
        <span className="text-xs text-rapido-dark -mt-1">Service</span>
      </div>
    </div>
  );
};

interface SplashScreenProps {
  duration?: number;
  onFinish?: () => void;
  isPageTransition?: boolean;
}

const SplashScreen = ({ 
  duration = 3000,
  onFinish,
  isPageTransition = false
}: SplashScreenProps) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      if (onFinish) onFinish();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onFinish]);

  if (!isVisible) return null;

  return (
    <div className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-white ${isPageTransition ? 'animate-[fade-in_0.3s_ease-out]' : ''}`}>
      <div className="animate-[scale-in_0.8s_ease-out,fade-in_1s_ease-out]">
        <SplashLogo className="scale-150" />
      </div>
      
      <p className="mt-4 text-gray-600 font-medium animate-[fade-in_1.5s_ease-out] opacity-0 animation-delay-700">
        Expert Laptop Repairs at Your Doorstep in Hyderabad
      </p>
      
      <div className="mt-8 flex justify-center items-center space-x-2 animate-[fade-in_1.3s_ease-out] opacity-0 animation-delay-900">
        <div className="w-2 h-2 bg-rapido rounded-full animate-[pulse_1.8s_ease-in-out_infinite_0.2s]"></div>
        <div className="w-2 h-2 bg-rapido rounded-full animate-[pulse_1.8s_ease-in-out_infinite_0.4s]"></div>
        <div className="w-2 h-2 bg-rapido rounded-full animate-[pulse_1.8s_ease-in-out_infinite_0.6s]"></div>
      </div>
    </div>
  );
};

export default SplashScreen;
