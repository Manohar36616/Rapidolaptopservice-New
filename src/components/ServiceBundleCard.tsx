
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/context/CartContext";
import { Clock, Shield, Star, Percent } from "lucide-react";

interface ServiceBundle {
  id: string;
  name: string;
  description: string;
  services: string[];
  originalPrice: number;
  bundlePrice: number;
  savings: number;
  duration: string;
  warranty: string;
  isPopular?: boolean;
}

interface ServiceBundleCardProps {
  bundle: ServiceBundle;
}

const ServiceBundleCard = ({ bundle }: ServiceBundleCardProps) => {
  const { addItem } = useCart();

  const handleAddBundle = () => {
    addItem({
      id: bundle.id,
      name: bundle.name,
      description: bundle.description,
      price: bundle.bundlePrice,
      category: "bundle",
      subcategory: "service-bundle"
    });
  };

  const discountPercentage = Math.round((bundle.savings / bundle.originalPrice) * 100);

  return (
    <Card className="relative h-full flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-2 border-green-200">
      {bundle.isPopular && (
        <Badge className="absolute -top-2 left-4 bg-green-500 text-white z-10">
          Most Popular Bundle
        </Badge>
      )}
      
      <CardContent className="pt-8 flex-grow">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-lg">{bundle.name}</h3>
          <Badge className="bg-red-100 text-red-800 flex items-center gap-1">
            <Percent className="h-3 w-3" />
            Save {discountPercentage}%
          </Badge>
        </div>
        
        <p className="text-gray-600 text-sm mb-4">{bundle.description}</p>
        
        <div className="space-y-3 mb-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Original Price:</span>
            <span className="text-sm line-through text-gray-500">₹{bundle.originalPrice}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Bundle Price:</span>
            <span className="text-lg font-bold text-green-600">From ₹{bundle.bundlePrice}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">You Save:</span>
            <span className="text-sm font-semibold text-green-600">₹{bundle.savings}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {bundle.duration}
          </div>
          <div className="flex items-center gap-1">
            <Shield className="h-3 w-3" />
            {bundle.warranty} warranty
          </div>
        </div>
        
        <div className="bg-green-50 p-3 rounded-lg">
          <p className="text-xs text-green-800 font-medium mb-1">Bundle includes:</p>
          <ul className="text-xs text-green-700 space-y-1">
            {bundle.services.map((service, index) => (
              <li key={index} className="flex items-center gap-2">
                <div className="w-1 h-1 bg-green-500 rounded-full"></div>
                {service.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
      
      <CardFooter className="pt-0 flex flex-col gap-2 w-full">
        <Button
          onClick={handleAddBundle}
          className="w-full py-6 sm:py-2 text-base font-bold mobile-touch-target bg-green-600 hover:bg-green-700"
        >
          Add Bundle to Cart - From ₹{bundle.bundlePrice}
        </Button>
        <p className="text-xs text-center text-gray-500">
          Save ₹{bundle.savings} compared to individual services
        </p>
      </CardFooter>
    </Card>
  );
};

export default ServiceBundleCard;
