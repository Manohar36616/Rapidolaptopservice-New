import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Shield, Clock, Phone, MapPin, Wrench } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { useGoogleAds } from "@/hooks/useGoogleAds";
import LazyImage from "@/components/LazyImage";
import SEO from "@/components/SEO";

const LaptopServiceNearMe = () => {
  const [searchParams] = useSearchParams();
  const { trackConversion, trackPhoneCall, trackWhatsAppClick } = useGoogleAds();
  
  const location = searchParams.get('location') || 'Hyderabad';
  const keyword = 'laptop service near me';

  useEffect(() => {
    trackConversion('keyword_landing_view', undefined, 'INR');
  }, []);

  const handleCall = () => {
    trackPhoneCall('laptop_service_near_me');
    window.location.href = "tel:+919346583393";
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Hi, I'm looking for laptop service near me in ${location}. Can you help with doorstep laptop repair?`
    );
    trackWhatsAppClick('laptop_service_near_me');
    window.open(`https://wa.me/919346583393?text=${message}`, '_blank');
  };

  const nearbyAreas = ['Kukatpally', 'Miyapur', 'KPHB', 'Ameenpur', 'Chandanagar', 'Nizampet', 'Bachupally', 'Kompally'];

  return (
    <>
      <SEO
        title={`Laptop Service Near Me in ${location} | Same Day Doorstep Repair`}
        description={`Professional laptop service near you in ${location}. Expert doorstep repair with 90-day warranty. Call now for same-day service!`}
        keywords="laptop service near me, doorstep laptop repair, laptop service center, same day repair, Hyderabad laptop service"
        schemaData={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "Hyderabad Urban Company - Laptop Service",
          "description": "Professional laptop service near you with doorstep repair",
          "telephone": "+919346583393",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": location,
            "addressRegion": "Telangana",
            "addressCountry": "IN"
          },
          "areaServed": nearbyAreas,
          "serviceType": "Laptop Repair Service"
        }}
      />
      
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        {/* Hero Section */}
        <section className="pt-8 pb-12 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-green-100 text-green-800">
              <MapPin className="h-3 w-3 mr-1" />
              Service Available Near You
            </Badge>
            
            <h1 className="text-2xl md:text-4xl font-bold mb-4 text-gray-900">
              Laptop Service Near Me in {location}
            </h1>
            
            <p className="text-lg text-gray-600 mb-6">
              Professional doorstep laptop service with same-day repair and 90-day warranty
            </p>
            
            {/* Trust Indicators */}
            <div className="flex justify-center space-x-6 mb-8 text-sm">
              <div className="flex items-center text-gray-600">
                <Star className="h-4 w-4 text-yellow-500 mr-1" />
                <span>4.9 Rating</span>
              </div>
              <div className="flex items-center text-gray-600">
                <Shield className="h-4 w-4 text-green-500 mr-1" />
                <span>90-Day Warranty</span>
              </div>
              <div className="flex items-center text-gray-600">
                <Clock className="h-4 w-4 text-blue-500 mr-1" />
                <span>Same Day Service</span>
              </div>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button 
                onClick={handleCall}
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call Now - Instant Quote
              </Button>
              
              <Button 
                onClick={handleWhatsApp}
                size="lg"
                className="bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 text-lg font-semibold"
              >
                <WhatsAppIcon className="h-5 w-5 mr-2" />
                WhatsApp Service Request
              </Button>
            </div>
            
            <div className="relative max-w-md mx-auto">
              <LazyImage 
                src="/lovable-uploads/e502bbc0-23cd-42e2-a6c5-4e013ce819aa.png"
                alt="Laptop service near me - Professional technician"
                className="rounded-lg shadow-lg w-full"
                width={400}
                height={300}
              />
            </div>
          </div>
        </section>

        {/* Services Near You Section */}
        <section className="py-12 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-2">
              <Wrench className="h-6 w-6 inline mr-2 text-blue-600" />
              Laptop Services Available Near You
            </h2>
            <p className="text-center text-gray-600 mb-8">All services available at your doorstep in {location}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { 
                  name: "Screen Repair Service", 
                  price: "₹2,500", 
                  time: "2 hours",
                  description: "Cracked or damaged screen replacement at your location"
                },
                { 
                  name: "Battery Service", 
                  price: "₹1,800", 
                  time: "1 hour",
                  description: "Battery replacement and power issue diagnosis"
                },
                { 
                  name: "Keyboard Service", 
                  price: "₹1,200", 
                  time: "1 hour",
                  description: "Keyboard repair and replacement service"
                }
              ].map((service, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <h3 className="font-semibold text-lg mb-2">{service.name}</h3>
                    <p className="text-2xl font-bold text-green-600 mb-2">{service.price}</p>
                    <p className="text-gray-600 text-sm mb-2">Service time: {service.time}</p>
                    <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                    <Button 
                      onClick={handleWhatsApp}
                      className="w-full bg-green-600 hover:bg-green-700"
                    >
                      Book This Service
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Service Areas */}
        <section className="py-12 px-4 bg-gray-50">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-8">
              <MapPin className="h-6 w-6 inline mr-2 text-blue-600" />
              Laptop Service Areas Near {location}
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              {nearbyAreas.map((area) => (
                <Badge key={area} variant="outline" className="py-3 text-center">
                  <MapPin className="h-3 w-3 mr-1" />
                  {area}
                </Badge>
              ))}
            </div>
            
            <p className="mt-6 text-gray-600">
              We provide doorstep laptop service in all these areas with free pickup and delivery
            </p>
          </div>
        </section>

        {/* Why Choose Our Service */}
        <section className="py-12 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8">Why Choose Our Laptop Service?</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Clock className="h-5 w-5 text-blue-600 mt-1" />
                  <div>
                    <h3 className="font-semibold">Same Day Service</h3>
                    <p className="text-gray-600 text-sm">Most laptop repairs completed within 4-6 hours</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Shield className="h-5 w-5 text-green-600 mt-1" />
                  <div>
                    <h3 className="font-semibold">90-Day Warranty</h3>
                    <p className="text-gray-600 text-sm">All repairs backed by comprehensive warranty</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-purple-600 mt-1" />
                  <div>
                    <h3 className="font-semibold">Doorstep Service</h3>
                    <p className="text-gray-600 text-sm">Free pickup and delivery at your location</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Star className="h-5 w-5 text-yellow-600 mt-1" />
                  <div>
                    <h3 className="font-semibold">Expert Technicians</h3>
                    <p className="text-gray-600 text-sm">10+ years experience in laptop repairs</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-12 px-4 bg-blue-600 text-white">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Need Laptop Service Near You?</h2>
            <p className="text-xl mb-8">Get instant quote and same-day doorstep service in {location}</p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={handleCall}
                size="lg"
                variant="outline"
                className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call: +91 93465 83393
              </Button>
              
              <Button 
                onClick={handleWhatsApp}
                size="lg"
                className="bg-[#25D366] hover:bg-[#128C7E] px-8 py-4 text-lg font-semibold"
              >
                <WhatsAppIcon className="h-5 w-5 mr-2" />
                WhatsApp Now
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default LaptopServiceNearMe;