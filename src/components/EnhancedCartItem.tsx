
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/context/CartContext";
import { Minus, Plus, X, Clock, Shield } from "lucide-react";

interface EnhancedCartItemProps {
  id: string;
  name: string;
  price: number;
  quantity: number;
  description?: string;
  subcategory?: string;
  estimatedTime?: string;
  warranty?: string;
}

const EnhancedCartItem = ({ 
  id, 
  name, 
  price, 
  quantity, 
  description, 
  subcategory,
  estimatedTime = "2-3 hours",
  warranty = "6 months"
}: EnhancedCartItemProps) => {
  const { removeItem, updateQuantity } = useCart();

  const getLevelColor = (level?: string) => {
    switch (level) {
      case 'basic': return 'bg-gray-100 text-gray-800';
      case 'standard': return 'bg-blue-100 text-blue-800';
      case 'premium': return 'bg-purple-100 text-purple-800';
      case 'service-bundle': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card className="p-4 mb-3">
      <div className="flex justify-between">
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-medium">{name}</h3>
                {subcategory && (
                  <Badge className={`text-xs ${getLevelColor(subcategory)}`}>
                    {subcategory === 'service-bundle' ? 'Bundle' : subcategory}
                  </Badge>
                )}
              </div>
              {description && <p className="text-gray-600 text-sm mb-2">{description}</p>}
              
              <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {estimatedTime}
                </div>
                <div className="flex items-center gap-1">
                  <Shield className="h-3 w-3" />
                  {warranty} warranty
                </div>
              </div>
            </div>
            
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-6 w-6 text-gray-500 hover:text-red-600 ml-2"
              onClick={() => removeItem(id)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center border rounded overflow-hidden">
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8 rounded-none border-r"
                onClick={() => updateQuantity(id, quantity - 1)}
                disabled={quantity <= 1}
              >
                <Minus className="h-3 w-3" />
              </Button>
              <span className="px-3 py-1 min-w-[40px] text-center">{quantity}</span>
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8 rounded-none border-l"
                onClick={() => updateQuantity(id, quantity + 1)}
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>
            <div className="text-right">
              <div className="font-medium text-lg">₹{price * quantity}</div>
              {quantity > 1 && (
                <div className="text-xs text-gray-500">₹{price} each</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default EnhancedCartItem;
