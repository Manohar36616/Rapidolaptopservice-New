
import { Apple, Laptop, Monitor } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";

const ServiceCategories = () => {
  const categories = [{
    icon: <Laptop className="h-12 w-12 text-blue-500 transition-transform duration-1500 group-hover:scale-110" />,
    name: "Windows",
    description: "Windows laptop repair services"
  }, {
    icon: <Apple className="h-12 w-12 transition-transform duration-1500 group-hover:scale-110" />,
    name: "Apple",
    description: "MacBook repair and service"
  }, {
    icon: <Monitor className="h-12 w-12 text-gray-700 transition-transform duration-1500 group-hover:scale-110" />,
    name: "Desktop",
    description: "Desktop computer repairs"
  }];

  // Refs for each card to observe intersection
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [visibleCards, setVisibleCards] = useState<boolean[]>(categories.map(() => false));
  
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const index = cardRefs.current.findIndex(ref => ref === entry.target);
        if (index !== -1) {
          setVisibleCards(prev => {
            const newState = [...prev];
            newState[index] = entry.isIntersecting;
            return newState;
          });
        }
      });
    }, {
      root: null,
      rootMargin: '0px',
      threshold: 0.3,  // Trigger when 30% of the element is visible
    });
    
    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });
    
    return () => {
      cardRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  const handleBookService = () => {
    const message = encodeURIComponent("Hi, I need laptop repair services.");
    window.open(`https://wa.me/919346583393?text=${message}`, '_blank');
  };

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-3 mb-8">
          <h2 className="text-3xl font-bold">Laptop</h2>
          <div className="flex items-center gap-2">
            <span className="text-purple-600 text-xl">4.81</span>
            <span className="text-gray-500">(327K bookings)</span>
          </div>
        </div>

        <div className="bg-gray-50 p-4 mb-8 rounded-lg flex items-center gap-2">
          <span className="p-2 rounded-full bg-gray-100">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </span>
          <span className="text-gray-700">Up to 90 days warranty</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <Card 
              key={index} 
              ref={el => cardRefs.current[index] = el}
              className={`border-0 shadow-sm hover:shadow-md transition-all duration-2000 hover:-translate-y-1 group ${
                visibleCards[index] ? 'animate-card-pop' : 'opacity-80 scale-95'
              }`}
            >
              <CardContent className="p-6">
                <div className="flex flex-col items-center text-center gap-4">
                  {category.icon}
                  <div className="transition-transform duration-1500 group-hover:scale-105">
                    <h3 className="font-medium">{category.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">{category.description}</p>
                  </div>
                  <Button 
                    onClick={handleBookService} 
                    className="w-full bg-uc-blue hover:bg-uc-dark-blue transition-all duration-1500 hover:scale-105"
                  >
                    Book Service
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceCategories;
