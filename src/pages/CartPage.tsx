
import { useEffect, Suspense } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/context/CartContext";
import EnhancedCartItem from "@/components/EnhancedCartItem";
import { ArrowLeft, Shield, Truck, CreditCard, Sparkles } from "lucide-react";
import { professionals } from "@/data/services";
import ProfessionalCard from "@/components/ProfessionalCard";
import { toast } from "sonner";
import MobileCTA from "@/components/MobileCTA";
import { ProfessionalCardSkeleton } from "@/components/ui/skeleton";

const CartPage = () => {
  const { items, clearCart, subTotal } = useCart();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleBookNow = () => {
    toast.success("Redirecting to enhanced booking flow...");
  };

  // Calculate totals
  const serviceFee = 49;
  const gstRate = 0.18;
  const gstAmount = subTotal * gstRate;
  const totalAmount = subTotal + serviceFee + gstAmount;
  
  // Check if there are any bundles for additional discount
  const bundleItems = items.filter(item => item.subcategory === 'service-bundle');
  const additionalSavings = bundleItems.reduce((total, item) => total + (item.quantity * 200), 0); // Example savings

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        <Link to="/services" className="inline-flex items-center text-uc-blue mb-4 mobile-touch-target">
          <ArrowLeft className="h-4 w-4 mr-1" />
          Continue shopping
        </Link>
        
        <h1 className="text-2xl md:text-3xl font-bold mb-6">Your Cart</h1>
        
        {items.length === 0 ? (
          <div className="text-center py-12">
            <h2 className="text-xl font-medium mb-4">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Looks like you haven't added any services yet.</p>
            <Link to="/services">
              <Button className="mobile-touch-target">Browse Services</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {/* Trust Indicators */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="flex flex-col items-center">
                    <Shield className="h-6 w-6 text-green-600 mb-1" />
                    <span className="text-xs font-medium text-green-800">100% Safe</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Truck className="h-6 w-6 text-green-600 mb-1" />
                    <span className="text-xs font-medium text-green-800">Free Pickup</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <CreditCard className="h-6 w-6 text-green-600 mb-1" />
                    <span className="text-xs font-medium text-green-800">Secure Payment</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-semibold">Services ({items.length})</h2>
                  <Button variant="ghost" onClick={clearCart} className="text-uc-blue mobile-touch-target">Clear Cart</Button>
                </div>
                
                <div className="space-y-3">
                  {items.map((item) => (
                    <EnhancedCartItem
                      key={item.id}
                      id={item.id}
                      name={item.name}
                      price={item.price}
                      quantity={item.quantity}
                      description={item.description}
                      subcategory={item.subcategory}
                    />
                  ))}
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-semibold mb-4">Available Technicians</h2>
                <Suspense fallback={
                  <div className="space-y-4">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <ProfessionalCardSkeleton key={i} />
                    ))}
                  </div>
                }>
                  <div className="space-y-4">
                    {professionals.map(professional => (
                      <ProfessionalCard key={professional.id} professional={professional} />
                    ))}
                  </div>
                </Suspense>
              </div>
            </div>
            
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
                <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal ({items.length} items)</span>
                    <span>₹{subTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Service Fee</span>
                    <span>₹{serviceFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">GST (18%)</span>
                    <span>₹{gstAmount.toFixed(2)}</span>
                  </div>
                  {additionalSavings > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Bundle Savings</span>
                      <span>-₹{additionalSavings.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="border-t pt-3 flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span>₹{(totalAmount - additionalSavings).toFixed(2)}</span>
                  </div>
                  {additionalSavings > 0 && (
                    <div className="text-center">
                      <Badge className="bg-green-100 text-green-800">
                        You saved ₹{additionalSavings}!
                      </Badge>
                    </div>
                  )}
                </div>
                
                {/* Enhanced Booking Button */}
                <Link to="/booking">
                  <Button className="w-full mb-3 mobile-touch-target bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                    <Sparkles className="h-4 w-4 mr-2" />
                    Enhanced Booking - ₹{(totalAmount - additionalSavings).toFixed(2)}
                  </Button>
                </Link>
                
                <Button onClick={handleBookNow} variant="outline" className="w-full mb-4 mobile-touch-target">
                  Quick Book - ₹{(totalAmount - additionalSavings).toFixed(2)}
                </Button>
                
                <div className="text-center text-sm text-gray-500 space-y-1">
                  <p>✓ Free cancellation before technician arrives</p>
                  <p>✓ 100% secure payment</p>
                  <p>✓ Money-back guarantee</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      <MobileCTA />
    </div>
  );
};

export default CartPage;
