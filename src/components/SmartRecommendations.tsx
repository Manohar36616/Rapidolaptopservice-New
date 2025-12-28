
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart, ServiceItem } from "@/context/CartContext";
import { Zap, TrendingUp, Users, Percent } from "lucide-react";
import LazyImage from "@/components/LazyImage";

interface RecommendationProps {
  currentServices: ServiceItem[];
  allServices: ServiceItem[];
}

interface Recommendation {
  type: 'bundle' | 'frequently-bought' | 'trending' | 'seasonal';
  title: string;
  description: string;
  services: ServiceItem[];
  discount?: number;
  icon: React.ElementType;
  priority: number;
}

const SmartRecommendations = ({ currentServices, allServices }: RecommendationProps) => {
  const { addItem } = useCart();
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);

  useEffect(() => {
    generateRecommendations();
  }, [currentServices]);

  const generateRecommendations = () => {
    const newRecommendations: Recommendation[] = [];

    // Bundle recommendations
    if (currentServices.some(s => s.category === 'screen-replacement')) {
      const complementaryServices = allServices.filter(s => 
        s.category === 'keyboard-problems' || s.category === 'battery-issues'
      );
      
      if (complementaryServices.length > 0) {
        newRecommendations.push({
          type: 'bundle',
          title: 'Complete Laptop Refresh',
          description: 'Save 15% when you bundle screen replacement with other services',
          services: complementaryServices.slice(0, 2),
          discount: 15,
          icon: Percent,
          priority: 1
        });
      }
    }

    // Frequently bought together
    const frequentlyBought = allServices.filter(s => 
      s.category === 'virus-removal' || s.category === 'software-issues'
    );
    
    if (frequentlyBought.length > 0) {
      newRecommendations.push({
        type: 'frequently-bought',
        title: 'Customers Also Book',
        description: '85% of customers also book these services',
        services: frequentlyBought.slice(0, 3),
        icon: Users,
        priority: 2
      });
    }

    // Trending services
    const trendingServices = allServices.filter(s => 
      s.rating && s.rating > 4.5
    );
    
    if (trendingServices.length > 0) {
      newRecommendations.push({
        type: 'trending',
        title: 'Trending This Week',
        description: 'Most popular services in your area',
        services: trendingServices.slice(0, 3),
        icon: TrendingUp,
        priority: 3
      });
    }

    // Seasonal recommendations
    newRecommendations.push({
      type: 'seasonal',
      title: 'Monsoon Special',
      description: 'Protect your laptop from humidity damage',
      services: allServices.filter(s => s.category === 'motherboard-repair').slice(0, 2),
      discount: 10,
      icon: Zap,
      priority: 4
    });

    setRecommendations(newRecommendations.sort((a, b) => a.priority - b.priority));
  };

  const handleAddRecommendation = (service: ServiceItem) => {
    addItem(service);
  };

  if (recommendations.length === 0) return null;

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold">Recommended for You</h3>
      
      {recommendations.map((recommendation, index) => (
        <Card key={`${recommendation.type}-${index}`} className="overflow-hidden">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center text-lg">
              <recommendation.icon className="h-5 w-5 mr-2 text-blue-600" />
              {recommendation.title}
              {recommendation.discount && (
                <Badge className="ml-2 bg-orange-100 text-orange-800">
                  {recommendation.discount}% OFF
                </Badge>
              )}
            </CardTitle>
            <p className="text-sm text-gray-600">{recommendation.description}</p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {recommendation.services.map((service) => (
                <div key={service.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                    <LazyImage 
                      src={service.image || "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800&q=80"}
                      alt={service.name}
                      className="w-full h-full object-cover"
                      width={48}
                      height={48}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm truncate">{service.name}</h4>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-sm font-semibold">₹{service.price}</span>
                      {service.rating && (
                        <div className="flex items-center">
                          <span className="text-xs text-gray-500">★ {service.rating}</span>
                        </div>
                      )}
                    </div>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="w-full mt-2 text-xs"
                      onClick={() => handleAddRecommendation(service)}
                    >
                      Add to Cart
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default SmartRecommendations;
