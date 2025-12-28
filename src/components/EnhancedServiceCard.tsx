
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/context/CartContext";
import { Phone, MessageSquare, Clock, Shield, Star } from "lucide-react";
import LazyImage from "@/components/LazyImage";
import { EnhancedService, ServiceVariant } from "@/data/serviceVariants";

interface EnhancedServiceCardProps {
  service: EnhancedService;
}

const EnhancedServiceCard = ({ service }: EnhancedServiceCardProps) => {
  const { addItem } = useCart();
  const [selectedVariant, setSelectedVariant] = useState<ServiceVariant>(
    service.variants.find(v => v.isPopular) || service.variants[0]
  );

  const handleBookNow = () => {
    const message = encodeURIComponent(
      `Hi, I would like to book the ${service.name} - ${selectedVariant.name} service (starting from ₹${selectedVariant.price}). Please help me schedule an appointment.`
    );
    window.open(`https://wa.me/919346583393?text=${message}`, '_blank');
  };

  const handleAddToCart = () => {
    addItem({
      id: `${service.id}-${selectedVariant.id}`,
      name: `${service.name} - ${selectedVariant.name}`,
      description: selectedVariant.description,
      price: selectedVariant.price,
      category: service.category,
      subcategory: selectedVariant.level,
      image: service.image,
      rating: service.rating
    });
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'basic': return 'bg-gray-100 text-gray-800';
      case 'standard': return 'bg-blue-100 text-blue-800';
      case 'premium': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card className="service-card h-full flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      <CardContent className="pt-6 flex-grow">
        <div className="relative h-48 mb-4 rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center">
          <LazyImage 
            src={service.image}
            alt={`${service.name} service`}
            className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-105"
            width={800}
            height={450}
          />
          {selectedVariant.isPopular && (
            <Badge className="absolute top-2 right-2 bg-orange-500 text-white">
              Most Popular
            </Badge>
          )}
        </div>

        <div className="flex items-center justify-between mb-3">
          <h3 className="font-medium text-lg">{service.name}</h3>
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{service.rating}</span>
            <span className="text-xs text-gray-500">({service.reviewCount})</span>
          </div>
        </div>

        {/* Variant Selection */}
        <div className="space-y-3 mb-4">
          <p className="text-sm text-gray-600">Choose service level:</p>
          <div className="space-y-2">
            {service.variants.map((variant) => (
              <div
                key={variant.id}
                className={`p-3 border rounded-lg cursor-pointer transition-all ${
                  selectedVariant.id === variant.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setSelectedVariant(variant)}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">{variant.name}</span>
                    <Badge className={`text-xs ${getLevelColor(variant.level)}`}>
                      {variant.level}
                    </Badge>
                    {variant.isPopular && (
                      <Badge className="text-xs bg-orange-100 text-orange-800">
                        Popular
                      </Badge>
                    )}
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">From ₹{variant.price}</div>
                    {variant.originalPrice && (
                      <div className="text-xs text-gray-500 line-through">
                        ₹{variant.originalPrice}
                      </div>
                    )}
                  </div>
                </div>
                <p className="text-xs text-gray-600 mb-2">{variant.description}</p>
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {variant.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Shield className="h-3 w-3" />
                    {variant.warranty} warranty
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* What's Included */}
        <div className="mb-4">
          <p className="text-sm font-medium mb-2">What's included:</p>
          <ul className="text-xs text-gray-600 space-y-1">
            {selectedVariant.includes.map((item, index) => (
              <li key={index} className="flex items-center gap-2">
                <div className="w-1 h-1 bg-green-500 rounded-full"></div>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Brand Support */}
        {service.brands && (
          <div className="mb-4">
            <p className="text-sm font-medium mb-2">Supported brands:</p>
            <div className="flex flex-wrap gap-1">
              {service.brands.slice(0, 3).map((brand) => (
                <Badge key={brand} variant="outline" className="text-xs">
                  {brand}
                </Badge>
              ))}
              {service.brands.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{service.brands.length - 3} more
                </Badge>
              )}
            </div>
          </div>
        )}
      </CardContent>

      <CardFooter className="pt-0 flex flex-col gap-3 w-full">
        <Button
          onClick={handleAddToCart}
          className="w-full py-6 sm:py-2 text-base mobile-touch-target"
          variant="outline"
        >
          Add to Cart - From ₹{selectedVariant.price}
        </Button>
        
        <Button
          onClick={handleBookNow}
          className="w-full py-6 sm:py-2 text-base font-bold mobile-touch-target"
          variant="default"
        >
          <MessageSquare className="w-5 h-5 mr-2" /> Book Now
        </Button>
      </CardFooter>
    </Card>
  );
};

export default EnhancedServiceCard;
