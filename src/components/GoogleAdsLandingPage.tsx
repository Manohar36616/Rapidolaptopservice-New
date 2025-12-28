import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Shield, Clock, Phone, MapPin, CheckCircle } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { useGoogleAds } from "@/hooks/useGoogleAds";
import LazyImage from "@/components/LazyImage";
import LiveStatsBar from "@/components/LiveStatsBar";
import CountdownTimer from "@/components/CountdownTimer";

const GoogleAdsLandingPage = () => {
  const [searchParams] = useSearchParams();
  const { trackConversion, trackPhoneCall, trackWhatsAppClick, trackPageView } = useGoogleAds();
  
  // Get ad campaign parameters
  const adKeyword = searchParams.get('keyword') || 'laptop repair';
  const location = searchParams.get('location') || 'Hyderabad';

  useEffect(() => {
    trackPageView('Google Ads Landing Page');
    trackConversion('landing_page_view');
  }, [trackPageView, trackConversion]);

  const handleCall = () => {
    trackPhoneCall('ads_landing');
    window.location.href = "tel:+919346583393";
  };

  const handleWhatsApp = (service?: string, price?: number) => {
    const message = encodeURIComponent(
      service 
        ? `Hi, I need ${service} service in ${location}. Can you help?`
        : `Hi, I found you through Google for ${adKeyword} in ${location}. I need laptop repair service. Can you help?`
    );
    trackWhatsAppClick('ads_landing', price);
    window.open(`https://wa.me/919346583393?text=${message}`, '_blank');
  };

  const services = [
    { name: "Screen Replacement", price: 3500, time: "2 hours", popular: true },
    { name: "Battery Replacement", price: 2500, time: "1 hour", popular: false },
    { name: "Keyboard Repair", price: 1500, time: "1 hour", popular: false },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
      {/* Live Stats Bar */}
      <LiveStatsBar />
      
      {/* Hero Section */}
      <section className="pt-6 pb-10 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="mb-4 bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 text-sm">
            ⚡ Same Day Service Available
          </Badge>
          
          <h1 className="text-2xl md:text-4xl font-bold mb-4 text-foreground">
            Expert Laptop Repair in {location}
          </h1>
          
          <p className="text-lg text-muted-foreground mb-4">
            Professional doorstep laptop repair service with 90-day warranty
          </p>
          
          {/* Countdown Timer */}
          <div className="max-w-md mx-auto mb-6">
            <CountdownTimer variant="full" />
          </div>
          
          {/* Trust Indicators */}
          <div className="flex justify-center flex-wrap gap-4 md:gap-6 mb-6 text-sm">
            <div className="flex items-center text-muted-foreground">
              <Star className="h-4 w-4 text-yellow-500 mr-1" />
              <span>4.9 Rating</span>
            </div>
            <div className="flex items-center text-muted-foreground">
              <Shield className="h-4 w-4 text-green-500 mr-1" />
              <span>Verified Experts</span>
            </div>
            <div className="flex items-center text-muted-foreground">
              <Clock className="h-4 w-4 text-primary mr-1" />
              <span>30 Min Response</span>
            </div>
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button 
              onClick={handleCall}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold touch-manipulation"
            >
              <Phone className="h-5 w-5 mr-2" />
              Call Now - Free Quote
            </Button>
            
            <Button 
              onClick={() => handleWhatsApp()}
              size="lg"
              className="bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 text-lg font-semibold touch-manipulation"
            >
              <WhatsAppIcon className="h-5 w-5 mr-2" />
              WhatsApp Booking
            </Button>
          </div>
          
          <div className="relative max-w-md mx-auto">
            <LazyImage 
              src="/lovable-uploads/e502bbc0-23cd-42e2-a6c5-4e013ce819aa.png"
              alt="Professional laptop repair service"
              className="rounded-lg shadow-lg w-full"
              width={400}
              height={300}
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 px-4 bg-card">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-2 text-foreground">Popular Repair Services</h2>
          <p className="text-center text-muted-foreground mb-8">Fixed pricing with no hidden charges</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card key={index} className="relative hover:shadow-lg transition-shadow border-border">
                {service.popular && (
                  <Badge className="absolute -top-2 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">
                    Most Popular
                  </Badge>
                )}
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold text-lg mb-2 text-foreground">{service.name}</h3>
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400 mb-1">From ₹{service.price.toLocaleString()}</p>
                  <p className="text-muted-foreground text-sm mb-4">Completed in {service.time}</p>
                  
                  <div className="space-y-2 text-left text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>90-day warranty</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Genuine parts</span>
                    </div>
                  </div>
                  
                  <Button 
                    onClick={() => handleWhatsApp(service.name, service.price)}
                    className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white"
                  >
                    <WhatsAppIcon className="h-4 w-4 mr-2" />
                    Book Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-12 px-4 bg-secondary/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-8 text-foreground">
            <MapPin className="h-6 w-6 inline mr-2 text-primary" />
            Serving {location} & Nearby Areas
          </h2>
          
          <div className="flex flex-wrap justify-center gap-3">
            {['Kukatpally', 'Miyapur', 'KPHB', 'Ameenpur', 'Chandanagar', 'Nizampet', 'Bachupally', 'Kompally'].map((area) => (
              <Badge key={area} variant="secondary" className="py-2 px-4">
                {area}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-12 px-4 bg-primary text-primary-foreground">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Fix Your Laptop?</h2>
          <p className="text-xl mb-6 opacity-90">Get instant quote and same-day service</p>
          
          <CountdownTimer variant="compact" className="justify-center mb-6 text-primary-foreground [&_*]:text-primary-foreground" />
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={handleCall}
              size="lg"
              variant="secondary"
              className="px-8 py-4 text-lg font-semibold"
            >
              <Phone className="h-5 w-5 mr-2" />
              Call: +91 93465 83393
            </Button>
            
            <Button 
              onClick={() => handleWhatsApp()}
              size="lg"
              className="bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 text-lg font-semibold"
            >
              <WhatsAppIcon className="h-5 w-5 mr-2" />
              WhatsApp Now
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GoogleAdsLandingPage;
