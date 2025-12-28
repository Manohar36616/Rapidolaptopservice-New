
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { MapPin, Phone, CreditCard, Shield, Clock, CheckCircle, Copy, Check, MessageSquarePlus } from "lucide-react";
import ProfessionalSelection from "./ProfessionalSelection";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { bookingSchema } from "@/lib/validation";

interface BookingData {
  customerInfo: {
    name: string;
    phone: string;
    email: string;
    address: string;
    landmark: string;
  };
  professionalId?: string;
  bookingDate?: Date;
  timeSlot?: string;
  specialInstructions: string;
  paymentMethod: 'cash' | 'card' | 'upi';
}

const professionals = [
  {
    id: "tech1",
    name: "Rajesh Kumar",
    rating: 4.9,
    reviews: 156,
    experience: "8+ years",
    expertise: ["Screen Repair", "Battery Replacement", "Motherboard"],
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    isAvailable: true,
    distance: "2.3 km"
  },
  {
    id: "tech2",
    name: "Priya Sharma",
    rating: 4.8,
    reviews: 89,
    experience: "6+ years",
    expertise: ["Software Issues", "Virus Removal", "Data Recovery"],
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b193?w=100&h=100&fit=crop&crop=face",
    isAvailable: true,
    distance: "1.8 km"
  }
];

const EnhancedBookingFlow = () => {
  const { items, subTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState<BookingData>({
    customerInfo: {
      name: '',
      phone: '',
      email: '',
      address: '',
      landmark: ''
    },
    specialInstructions: '',
    paymentMethod: 'cash'
  });
  const [jobCode, setJobCode] = useState<string | null>(null);
  const [isBooking, setIsBooking] = useState(false);
  const [codeCopied, setCodeCopied] = useState(false);

  const serviceFee = 49;
  const gstAmount = subTotal * 0.18;
  const totalAmount = subTotal + serviceFee + gstAmount;

  const steps = [
    { id: 1, title: "Service Details", icon: CheckCircle },
    { id: 2, title: "Professional & Time", icon: Clock },
    { id: 3, title: "Contact Info", icon: Phone },
    { id: 4, title: "Payment", icon: CreditCard }
  ];

  const handleCustomerInfoChange = (field: keyof BookingData['customerInfo'], value: string) => {
    setBookingData(prev => ({
      ...prev,
      customerInfo: {
        ...prev.customerInfo,
        [field]: value
      }
    }));
  };

  const handleProfessionalSelection = (professionalId: string, date: Date, timeSlot: string) => {
    setBookingData(prev => ({
      ...prev,
      professionalId,
      bookingDate: date,
      timeSlot
    }));
    setCurrentStep(3);
  };

  const handleConfirmBooking = async () => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to complete booking",
        variant: "destructive",
      });
      navigate('/auth');
      return;
    }

    // Validate input data
    try {
      bookingSchema.parse({
        customerName: bookingData.customerInfo.name,
        customerPhone: bookingData.customerInfo.phone,
        customerEmail: bookingData.customerInfo.email,
        customerAddress: bookingData.customerInfo.address,
        landmark: bookingData.customerInfo.landmark,
        specialInstructions: bookingData.specialInstructions,
      });
    } catch (error: any) {
      toast({
        title: "Validation Error",
        description: error.errors?.[0]?.message || "Please check your input",
        variant: "destructive",
      });
      return;
    }

    setIsBooking(true);
    try {
      // Generate job code
      const { data: codeData, error: codeError } = await supabase
        .rpc('generate_job_code');

      if (codeError) throw codeError;

      const generatedCode = codeData as string;

      // Find selected professional
      const selectedProfessional = professionals.find(p => p.id === bookingData.professionalId);

      // Save booking to database
      const { error: bookingError } = await supabase
        .from('bookings')
        .insert({
          user_id: user.id,
          job_code: generatedCode,
          customer_name: bookingData.customerInfo.name,
          customer_phone: bookingData.customerInfo.phone,
          customer_email: bookingData.customerInfo.email || null,
          customer_address: bookingData.customerInfo.address,
          landmark: bookingData.customerInfo.landmark || null,
          service_items: items,
          professional_id: bookingData.professionalId,
          professional_name: selectedProfessional?.name,
          booking_date: bookingData.bookingDate?.toISOString(),
          time_slot: bookingData.timeSlot,
          special_instructions: bookingData.specialInstructions || null,
          payment_method: bookingData.paymentMethod,
          subtotal: subTotal,
          service_fee: serviceFee,
          gst_amount: gstAmount,
          total_amount: totalAmount,
          status: 'pending'
        } as any);

      if (bookingError) throw bookingError;

      // Set job code and move to success screen
      setJobCode(generatedCode);
      setCurrentStep(5);

      // Clear cart
      clearCart();

      toast({
        title: "Booking Confirmed!",
        description: `Your job code is ${generatedCode}`,
      });

      // Also send WhatsApp message
      const message = encodeURIComponent(
        `Hi! I'd like to book the following services:\n\nJob Code: ${generatedCode}\n\n${items.map(item => `• ${item.name} - ₹${item.price}`).join('\n')}\n\nTotal: ₹${totalAmount.toFixed(2)}\n\nCustomer Details:\nName: ${bookingData.customerInfo.name}\nPhone: ${bookingData.customerInfo.phone}\nAddress: ${bookingData.customerInfo.address}\n\nPreferred Time: ${bookingData.timeSlot}\nPayment: ${bookingData.paymentMethod.toUpperCase()}\n\nSpecial Instructions: ${bookingData.specialInstructions || 'None'}`
      );
      window.open(`https://wa.me/919346583393?text=${message}`, '_blank');

    } catch (error) {
      console.error('Booking error:', error);
      toast({
        title: "Booking Failed",
        description: "Unable to complete booking. Please try again or contact support.",
        variant: "destructive"
      });
    } finally {
      setIsBooking(false);
    }
  };

  const copyJobCode = () => {
    if (jobCode) {
      navigator.clipboard.writeText(jobCode);
      setCodeCopied(true);
      toast({
        title: "Code Copied!",
        description: "Job code copied to clipboard",
      });
      setTimeout(() => setCodeCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Progress Steps */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full ${currentStep >= step.id ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                  <step.icon className="h-5 w-5" />
                </div>
                <div className="ml-3 hidden sm:block">
                  <p className={`text-sm font-medium ${currentStep >= step.id ? 'text-blue-600' : 'text-gray-500'
                    }`}>
                    {step.title}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-12 h-1 mx-4 ${currentStep > step.id ? 'bg-blue-600' : 'bg-gray-200'
                    }`} />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Step Content */}
      {currentStep === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>Review Your Services</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">{item.name}</h4>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">₹{item.price}</p>
                    <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                  </div>
                </div>
              ))}
              <Separator />
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{subTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Service Fee</span>
                  <span>₹{serviceFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST (18%)</span>
                  <span>₹{gstAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span>₹{totalAmount.toFixed(2)}</span>
                </div>
              </div>
              <Button onClick={() => setCurrentStep(2)} className="w-full">
                Continue to Professional Selection
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {currentStep === 2 && (
        <Card>
          <CardHeader>
            <CardTitle>Select Professional & Time</CardTitle>
          </CardHeader>
          <CardContent>
            <ProfessionalSelection
              professionals={professionals}
              onSelect={handleProfessionalSelection}
            />
          </CardContent>
        </Card>
      )}

      {currentStep === 3 && (
        <Card>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent>
            {/* Address Selection Section */}
            <div className="mb-6">
              <h4 className="text-sm font-medium mb-3">Select Address</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                {/* This would be dynamically fetched in a real scenario, adding placeholder for now to match UI update */}
                <div
                  className="p-3 border rounded-lg cursor-pointer hover:border-blue-500 bg-blue-50 border-blue-200"
                  onClick={() => handleCustomerInfoChange('address', '123 Main St, Hyderabad')}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1 text-blue-600" />
                      <span className="font-medium text-blue-900">Home</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 truncate">123 Main St, Hyderabad</p>
                </div>
                <div
                  className="p-3 border rounded-lg cursor-pointer hover:border-gray-400 border-dashed flex items-center justify-center text-gray-500"
                  onClick={() => toast({ title: "Add Address", description: "This feature will be available soon!" })}
                >
                  + Add New Address
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={bookingData.customerInfo.name}
                  onChange={(e) => handleCustomerInfoChange('name', e.target.value)}
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  value={bookingData.customerInfo.phone}
                  onChange={(e) => handleCustomerInfoChange('phone', e.target.value)}
                  placeholder="+91 9876543210"
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="address">Complete Address *</Label>
                <Textarea
                  id="address"
                  value={bookingData.customerInfo.address}
                  onChange={(e) => handleCustomerInfoChange('address', e.target.value)}
                  placeholder="Flat/House number, Street, Area, City"
                  rows={3}
                />
              </div>
              <div>
                <Label htmlFor="landmark">Landmark</Label>
                <Input
                  id="landmark"
                  value={bookingData.customerInfo.landmark}
                  onChange={(e) => handleCustomerInfoChange('landmark', e.target.value)}
                  placeholder="Near Metro Station, Mall, etc."
                />
              </div>
              <div>
                <Label htmlFor="email">Email (Optional)</Label>
                <Input
                  id="email"
                  type="email"
                  value={bookingData.customerInfo.email}
                  onChange={(e) => handleCustomerInfoChange('email', e.target.value)}
                  placeholder="your@email.com"
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="instructions">Special Instructions</Label>
                <Textarea
                  id="instructions"
                  value={bookingData.specialInstructions}
                  onChange={(e) => setBookingData(prev => ({ ...prev, specialInstructions: e.target.value }))}
                  placeholder="Any specific requirements, laptop model, or other details..."
                  rows={2}
                />
              </div>
            </div>
            <Button
              onClick={() => setCurrentStep(4)}
              className="w-full mt-4"
              disabled={!bookingData.customerInfo.name || !bookingData.customerInfo.phone || !bookingData.customerInfo.address}
            >
              Continue to Payment
            </Button>
          </CardContent>
        </Card>
      )}

      {currentStep === 4 && (
        <Card>
          <CardHeader>
            <CardTitle>Payment Method</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { id: 'cash', label: 'Cash on Service', icon: '💵' },
                  { id: 'upi', label: 'UPI Payment', icon: '📱' },
                  { id: 'card', label: 'Card Payment', icon: '💳' }
                ].map((method) => (
                  <div
                    key={method.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${bookingData.paymentMethod === method.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                      }`}
                    onClick={() => setBookingData(prev => ({ ...prev, paymentMethod: method.id as any }))}
                  >
                    <div className="text-center">
                      <div className="text-2xl mb-2">{method.icon}</div>
                      <p className="font-medium">{method.label}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center">
                  <Shield className="h-5 w-5 text-green-600 mr-2" />
                  <div>
                    <h4 className="font-medium text-green-800">100% Secure Payment</h4>
                    <p className="text-sm text-green-600">Your payment information is protected with bank-level security</p>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleConfirmBooking}
                className="w-full bg-green-600 hover:bg-green-700"
                disabled={isBooking}
              >
                {isBooking ? 'Processing...' : `Confirm Booking - ₹${totalAmount.toFixed(2)}`}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {currentStep === 5 && jobCode && (
        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
          <CardContent className="p-8 text-center">
            <div className="mb-6">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-10 w-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-green-800 mb-2">Booking Confirmed!</h2>
              <p className="text-green-700">Your service has been successfully booked</p>
            </div>

            <div className="bg-white rounded-lg p-6 mb-6 border-2 border-green-300">
              <p className="text-sm text-gray-600 mb-2">Your Job Code</p>
              <div className="flex items-center justify-center gap-2">
                <span className="text-4xl font-bold text-green-600 tracking-wider font-mono">
                  {jobCode}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={copyJobCode}
                  className="ml-2"
                >
                  {codeCopied ? (
                    <Check className="h-5 w-5 text-green-600" />
                  ) : (
                    <Copy className="h-5 w-5" />
                  )}
                </Button>
              </div>
              <p className="text-sm text-gray-600 mt-3">
                Please share this code with the technician when they arrive
              </p>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 mb-6 border border-blue-200">
              <h3 className="font-semibold text-blue-800 mb-2">What's Next?</h3>
              <ul className="text-sm text-blue-700 space-y-2 text-left">
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Our technician will arrive at your scheduled time</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Share your job code <strong>{jobCode}</strong> with them</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                  <span>They'll diagnose and repair your device</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Payment after service completion</span>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <Link to={`/submit-review?job=${jobCode}`} className="block">
                <Button
                  variant="default"
                  className="w-full bg-amber-500 hover:bg-amber-600"
                >
                  <MessageSquarePlus className="w-4 h-4 mr-2" />
                  Share Your Experience
                </Button>
              </Link>
              <Button
                onClick={() => window.location.href = '/'}
                className="w-full"
              >
                Back to Home
              </Button>
              <Button
                onClick={() => window.location.href = '/services'}
                variant="outline"
                className="w-full"
              >
                Book Another Service
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default EnhancedBookingFlow;
