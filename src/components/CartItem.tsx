
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { Minus, Plus, X } from "lucide-react";

interface CartItemProps {
  id: string;
  name: string;
  price: number;
  quantity: number;
  description?: string;
}

const CartItem = ({ id, name, price, quantity, description }: CartItemProps) => {
  const { removeItem, updateQuantity } = useCart();

  return (
    <Card className="p-4 mb-3">
      <div className="flex justify-between">
        <div className="flex-1">
          <div className="flex justify-between">
            <h3 className="font-medium">{name}</h3>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-6 w-6 text-gray-500 hover:text-red-600"
              onClick={() => removeItem(id)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          {description && <p className="text-gray-600 text-sm mt-1">{description}</p>}
          
          <div className="flex items-center justify-between mt-3">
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
              <span className="px-3">{quantity}</span>
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8 rounded-none border-l"
                onClick={() => updateQuantity(id, quantity + 1)}
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>
            <div className="font-medium">₹{price * quantity}</div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default CartItem;
