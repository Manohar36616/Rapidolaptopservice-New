import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Shield, Clock, Phone, MapPin, Building2 } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { useGoogleAds } from "@/hooks/useGoogleAds";
import LazyImage from "@/components/LazyImage";
import SEO from "@/components/SEO";

const LaptopServiceCenterNearMe = () => {
  const [searchParams] = useSearchParams();
  const { trackConversion, trackPhoneCall, trackWhatsAppClick } = useGoogleAds();
  
  const location = searchParams.get('location') || 'Hyderabad';
  const keyword = 'laptop service center near me';

  useEffect(() => {
    trackConversion('keyword_landing_view', undefined, 'INR');
  }, []);

  const handleCall = () => {
    trackPhoneCall('laptop_service_center_near_me');
    window.location.href = "tel:+919346583393";
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Hi, I'm looking for a laptop service center near me in ${location}. Do you provide doorstep service?`
    );
    trackWhatsAppClick('laptop_service_center_near_me');
    window.open(`https://wa.me/919346583393?text=${message}`, '_blank');
  };

  const serviceCenterFeatures = [
    {
      title: "Authorized Service Center",
      description: "Certified technicians for all laptop brands",
      icon: <Shield className="h-8 w-8 text-green-600" />
    },
    {
      title: "Doorstep Service",
      description: "Service center quality at your doorstep",
      icon: <Building2 className="h-8 w-8 text-blue-600" />
    },
    {
      title: "Same Day Service",
      description: "Faster than traditional service centers",
      icon: <Clock className="h-8 w-8 text-orange-600" />
    },
    {
      title: "Genuine Parts",
      description: "Original parts with manufacturer warranty",
      icon: <Star className="h-8 w-8 text-yellow-600" />
    }
  ];

  const nearbyAreas = ['Kukatpally', 'Miyapur', 'KPHB', 'Ameenpur', 'Chandanagar', 'Nizampet', 'Bachupally', 'Kompally'];

  return (
    <>
      <SEO
        title={`Laptop Service Center Near Me in ${location} | Authorized Doorstep Service`}
        description={`Professional laptop service center near you in ${location}. Authorized service with genuine parts and 90-day warranty. Doorstep service available.`}
        keywords="laptop service center near me, authorized laptop service, doorstep laptop service center, genuine parts, laptop service center Hyderabad"
        schemaData={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "Hyderabad Urban Company - Laptop Service Center",
          "description": "Authorized laptop service center with doorstep service",
          "telephone": "+919346583393",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": location,
            "addressRegion": "Telangana",
            "addressCountry": "IN"
          },
          "areaServed": nearbyAreas,
          "serviceType": "Laptop Service Center"
        }}
      />
      
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        {/* Hero Section */}
        <section className="pt-8 pb-12 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-blue-100 text-blue-800">
              <Building2 className="h-3 w-3 mr-1" />
              Authorized Service Center
            </Badge>
            
            <h1 className="text-2xl md:text-4xl font-bold mb-4 text-gray-900">
              Laptop Service Center Near Me in {location}
            </h1>
            
            <p className="text-lg text-gray-600 mb-6">
              Authorized laptop service center quality at your doorstep with genuine parts
            </p>
            
            {/* Trust Indicators */}
            <div className="flex justify-center space-x-6 mb-8 text-sm">
              <div className="flex items-center text-gray-600">
                <Star className="h-4 w-4 text-yellow-500 mr-1" />
                <span>4.9 Rating</span>
              </div>
              <div className="flex items-center text-gray-600">
                <Shield className="h-4 w-4 text-green-500 mr-1" />
                <span>Authorized Service</span>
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
                Call Service Center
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
                alt="Laptop service center near me - Professional service"
                className="rounded-lg shadow-lg w-full"
                width={400}
                height={300}
              />
            </div>
          </div>
        </section>

        {/* Service Center Features */}
        <section className="py-12 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-2">
              <Building2 className="h-6 w-6 inline mr-2 text-blue-600" />
              Why Choose Our Service Center?
            </h2>
            <p className="text-center text-gray-600 mb-8">Service center quality with doorstep convenience in {location}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {serviceCenterFeatures.map((feature, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow text-center">
                  <CardContent className="p-6">
                    <div className="flex justify-center mb-4">
                      {feature.icon}
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Service Center Services */}
        <section className="py-12 px-4 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8">Service Center Quality Services</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { 
                  name: "Authorized Screen Replacement", 
                  price: "₹2,500", 
                  time: "2 hours",
                  description: "Genuine LCD/LED screens with manufacturer warranty"
                },
                { 
                  name: "Original Battery Replacement", 
                  price: "₹1,800", 
                  time: "1 hour",
                  description: "Original manufacturer batteries with 6-month warranty"
                },
                { 
                  name: "Motherboard Diagnostics", 
                  price: "₹3,500", 
                  time: "1-2 days",
                  description: "Component-level repair with original chipsets"
                }
              ].map((service, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <Badge className="mb-3 bg-green-100 text-green-800">Authorized Service</Badge>
                    <h3 className="font-semibold text-lg mb-2">{service.name}</h3>
                    <p className="text-2xl font-bold text-green-600 mb-2">{service.price}</p>
                    <p className="text-gray-600 text-sm mb-2">Service time: {service.time}</p>
                    <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                    <Button 
                      onClick={handleWhatsApp}
                      className="w-full bg-blue-600 hover:bg-blue-700"
                    >
                      Book Service
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Brands We Service */}
        <section className="py-12 px-4 bg-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-8">Authorized Service for All Major Brands</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {['Dell', 'HP', 'Lenovo', 'Asus', 'Acer', 'Apple MacBook', 'MSI', 'Toshiba'].map((brand) => (
                <div key={brand} className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-semibold text-gray-800">{brand}</p>
                  <p className="text-sm text-gray-600">Authorized Service</p>
                </div>
              ))}
            </div>
            
            <p className="mt-6 text-gray-600">
              We provide authorized service center quality repairs for all laptop brands
            </p>
          </div>
        </section>

        {/* Service Areas */}
        <section className="py-12 px-4 bg-gray-50">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-8">
              <MapPin className="h-6 w-6 inline mr-2 text-blue-600" />
              Service Center Coverage Areas Near {location}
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
              Doorstep service center available in all these areas with free pickup and delivery
            </p>
          </div>
        </section>

        {/* Advantages Over Traditional Service Centers */}
        <section className="py-12 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8">Why Choose Doorstep Service Center?</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <Clock className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">No Waiting Time</h3>
                    <p className="text-gray-600">Skip the queue - get service center quality at your doorstep</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Shield className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Same Quality Standards</h3>
                    <p className="text-gray-600">Authorized service with genuine parts and manufacturer warranty</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-purple-100 p-3 rounded-full">
                    <MapPin className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Convenient Location</h3>
                    <p className="text-gray-600">Service comes to you - no need to travel to service centers</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-yellow-100 p-3 rounded-full">
                    <Star className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Transparent Pricing</h3>
                    <p className="text-gray-600">No hidden charges - same pricing as authorized service centers</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-12 px-4 bg-blue-600 text-white">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Need Service Center Quality Repair?</h2>
            <p className="text-xl mb-8">Get authorized service at your doorstep in {location}</p>
            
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

export default LaptopServiceCenterNearMe;