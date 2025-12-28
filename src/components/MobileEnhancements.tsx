
import { useState, useRef, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/context/CartContext";
import { Vibrate, Zap, ArrowRight, Star } from "lucide-react";
import { ServiceItem } from "@/context/CartContext";

interface MobileEnhancementsProps {
  services: ServiceItem[];
}

const MobileEnhancements = ({ services }: MobileEnhancementsProps) => {
  const { addItem } = useCart();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isQuickActionVisible, setIsQuickActionVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const startX = useRef<number>(0);
  const isDragging = useRef<boolean>(false);

  // Quick Actions that appear on long press
  const quickActions = [
    { label: "Add to Cart", action: (service: ServiceItem) => addItem(service), color: "bg-blue-500" },
    { label: "Quick Book", action: (service: ServiceItem) => handleQuickBook(service), color: "bg-green-500" },
    { label: "Compare", action: (service: ServiceItem) => handleCompare(service), color: "bg-purple-500" }
  ];

  function handleQuickBook(service: ServiceItem) {
    const message = encodeURIComponent(`Hi, I want to quickly book ${service.name} for ₹${service.price}`);
    window.open(`https://wa.me/919346583393?text=${message}`, '_blank');
  }

  function handleCompare(service: ServiceItem) {
    // Placeholder for compare functionality
    console.log("Compare service:", service);
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
    isDragging.current = true;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    
    const currentX = e.touches[0].clientX;
    const diff = startX.current - currentX;
    
    if (Math.abs(diff) > 50) { // Threshold for swipe detection
      if (diff > 0 && currentIndex < services.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else if (diff < 0 && currentIndex > 0) {
        setCurrentIndex(currentIndex - 1);
      }
      isDragging.current = false;
    }
  };

  const handleTouchEnd = () => {
    isDragging.current = false;
  };

  const handleLongPress = (service: ServiceItem) => {
    // Vibrate if supported
    if (navigator.vibrate) {
      navigator.vibrate(50);
    }
    setIsQuickActionVisible(true);
    setTimeout(() => setIsQuickActionVisible(false), 3000);
  };

  useEffect(() => {
    let pressTimer: NodeJS.Timeout;
    
    const handleTouchStartLong = () => {
      pressTimer = setTimeout(() => {
        handleLongPress(services[currentIndex]);
      }, 500);
    };
    
    const handleTouchEndLong = () => {
      clearTimeout(pressTimer);
    };
    
    const container = containerRef.current;
    if (container) {
      container.addEventListener('touchstart', handleTouchStartLong);
      container.addEventListener('touchend', handleTouchEndLong);
    }
    
    return () => {
      clearTimeout(pressTimer);
      if (container) {
        container.removeEventListener('touchstart', handleTouchStartLong);
        container.removeEventListener('touchend', handleTouchEndLong);
      }
    };
  }, [currentIndex, services]);

  if (services.length === 0) return null;

  const currentService = services[currentIndex];

  return (
    <div className="relative">
      {/* Mobile Service Carousel */}
      <div 
        ref={containerRef}
        className="md:hidden"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <Card className="mx-4 mb-4 overflow-hidden">
          <CardContent className="p-0">
            <div className="relative h-48 bg-gradient-to-br from-blue-500 to-purple-600">
              <img 
                src={currentService.image || "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800&q=80"}
                alt={currentService.name}
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40" />
              <div className="absolute top-4 right-4">
                <Badge className="bg-white text-black">
                  {currentIndex + 1} / {services.length}
                </Badge>
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="font-bold text-xl mb-1">{currentService.name}</h3>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                    <span className="text-sm">{currentService.rating || '4.5'}</span>
                  </div>
                  <span className="text-2xl font-bold">₹{currentService.price}</span>
                </div>
              </div>
            </div>
            
            <div className="p-4">
              <p className="text-gray-600 text-sm mb-4">{currentService.description}</p>
              
              {/* Swipe indicator */}
              <div className="flex items-center justify-center mb-4">
                <div className="flex space-x-1">
                  {services.map((_, index) => (
                    <div
                      key={index}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentIndex ? 'bg-blue-500 w-6' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <Button 
                  variant="outline" 
                  onClick={() => addItem(currentService)}
                  className="mobile-touch-target"
                >
                  Add to Cart
                </Button>
                <Button 
                  onClick={() => handleQuickBook(currentService)}
                  className="mobile-touch-target bg-green-600 hover:bg-green-700"
                >
                  <Zap className="h-4 w-4 mr-1" />
                  Quick Book
                </Button>
              </div>
              
              <div className="text-center mt-3">
                <p className="text-xs text-gray-500">
                  👆 Swipe left/right • Long press for quick actions
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Action Menu */}
      {isQuickActionVisible && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center md:hidden">
          <Card className="mx-4 w-full max-w-sm">
            <CardContent className="p-6">
              <div className="text-center mb-4">
                <Vibrate className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                <h3 className="font-semibold">Quick Actions</h3>
                <p className="text-sm text-gray-600">{currentService.name}</p>
              </div>
              <div className="space-y-3">
                {quickActions.map((action, index) => (
                  <Button
                    key={index}
                    onClick={() => {
                      action.action(currentService);
                      setIsQuickActionVisible(false);
                    }}
                    className={`w-full ${action.color} hover:opacity-90`}
                  >
                    {action.label}
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                ))}
              </div>
              <Button 
                variant="ghost" 
                onClick={() => setIsQuickActionVisible(false)}
                className="w-full mt-3"
              >
                Cancel
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Navigation dots for desktop */}
      <div className="hidden md:flex justify-center space-x-2 mb-4">
        {services.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentIndex ? 'bg-blue-500 scale-125' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default MobileEnhancements;
