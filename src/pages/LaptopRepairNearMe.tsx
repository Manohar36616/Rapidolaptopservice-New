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

const LaptopRepairNearMe = () => {
  const [searchParams] = useSearchParams();
  const { trackConversion, trackPhoneCall, trackWhatsAppClick } = useGoogleAds();
  
  const location = searchParams.get('location') || 'Hyderabad';
  const keyword = 'laptop repair near me';

  useEffect(() => {
    trackConversion('keyword_landing_view', undefined, 'INR');
  }, []);

  const handleCall = () => {
    trackPhoneCall('laptop_repair_near_me');
    window.location.href = "tel:+919346583393";
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Hi, I need laptop repair near me in ${location}. Do you provide doorstep laptop repair service?`
    );
    trackWhatsAppClick('laptop_repair_near_me');
    window.open(`https://wa.me/919346583393?text=${message}`, '_blank');
  };

  const repairServices = [
    {
      name: "Screen Repair",
      price: "₹2,500",
      time: "2 hours",
      description: "Cracked, damaged, or black screen repair",
      common: true
    },
    {
      name: "Motherboard Repair",
      price: "₹3,500",
      time: "1-2 days",
      description: "Component level motherboard diagnosis and repair",
      common: true
    },
    {
      name: "Battery Repair",
      price: "₹1,800",
      time: "1 hour",
      description: "Battery replacement and charging issues",
      common: true
    },
    {
      name: "Keyboard Repair",
      price: "₹1,200",
      time: "1 hour",
      description: "Sticky keys, damaged keys, keyboard replacement"
    },
    {
      name: "Overheating Repair",
      price: "₹900",
      time: "2 hours",
      description: "Fan cleaning, thermal paste replacement"
    },
    {
      name: "Liquid Damage Repair",
      price: "₹2,800",
      time: "2-3 days",
      description: "Water damage, liquid spill repair"
    }
  ];

  const nearbyAreas = ['Kukatpally', 'Miyapur', 'KPHB', 'Ameenpur', 'Chandanagar', 'Nizampet', 'Bachupally', 'Kompally'];

  return (
    <>
      <SEO
        title={`Laptop Repair Near Me in ${location} | Expert Doorstep Repair Service`}
        description={`Professional laptop repair near you in ${location}. Screen repair, motherboard repair, battery replacement. Same day service with 90-day warranty.`}
        keywords="laptop repair near me, doorstep laptop repair, laptop screen repair, motherboard repair, battery replacement, Hyderabad laptop repair"
        schemaData={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "Hyderabad Urban Company - Laptop Repair",
          "description": "Professional laptop repair near you with doorstep service",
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
            <Badge className="mb-4 bg-red-100 text-red-800">
              <Wrench className="h-3 w-3 mr-1" />
              Expert Repair Service
            </Badge>
            
            <h1 className="text-2xl md:text-4xl font-bold mb-4 text-gray-900">
              Laptop Repair Near Me in {location}
            </h1>
            
            <p className="text-lg text-gray-600 mb-6">
              Professional doorstep laptop repair service for all brands and models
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
                <span>Same Day Repair</span>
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
                Call for Free Diagnosis
              </Button>
              
              <Button 
                onClick={handleWhatsApp}
                size="lg"
                className="bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 text-lg font-semibold"
              >
                <WhatsAppIcon className="h-5 w-5 mr-2" />
                WhatsApp Repair Request
              </Button>
            </div>
            
            <div className="relative max-w-md mx-auto">
              <LazyImage 
                src="/lovable-uploads/e502bbc0-23cd-42e2-a6c5-4e013ce819aa.png"
                alt="Laptop repair near me - Expert technician repairing laptop"
                className="rounded-lg shadow-lg w-full"
                width={400}
                height={300}
              />
            </div>
          </div>
        </section>

        {/* Popular Repairs Section */}
        <section className="py-12 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-2">
              <Wrench className="h-6 w-6 inline mr-2 text-blue-600" />
              Most Common Laptop Repairs Near You
            </h2>
            <p className="text-center text-gray-600 mb-8">All repairs done at your doorstep in {location}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {repairServices.filter(service => service.common).map((service, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow border-2 border-blue-100">
                  <CardContent className="p-6 text-center">
                    <Badge className="mb-3 bg-blue-100 text-blue-800">Most Popular</Badge>
                    <h3 className="font-semibold text-lg mb-2">{service.name}</h3>
                    <p className="text-2xl font-bold text-green-600 mb-2">{service.price}</p>
                    <p className="text-gray-600 text-sm mb-2">Repair time: {service.time}</p>
                    <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                    <Button 
                      onClick={handleWhatsApp}
                      className="w-full bg-blue-600 hover:bg-blue-700"
                    >
                      Get This Repair
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* All Repair Services */}
        <section className="py-12 px-4 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8">Complete Laptop Repair Services</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {repairServices.map((service, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg mb-2">{service.name}</h3>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xl font-bold text-green-600">{service.price}</span>
                      <span className="text-sm text-gray-600">{service.time}</span>
                    </div>
                    <p className="text-gray-600 text-sm">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Service Areas */}
        <section className="py-12 px-4 bg-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-8">
              <MapPin className="h-6 w-6 inline mr-2 text-blue-600" />
              Laptop Repair Service Areas Near {location}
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
              We provide doorstep laptop repair in all these areas with free pickup and delivery
            </p>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-12 px-4 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8">Why Choose Our Laptop Repair Service?</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Clock className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Same Day Repair</h3>
                    <p className="text-gray-600">Most laptop repairs completed within 4-6 hours at your doorstep</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <Shield className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">90-Day Warranty</h3>
                    <p className="text-gray-600">All repairs backed by comprehensive warranty on parts and service</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-purple-100 p-3 rounded-full">
                    <MapPin className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Doorstep Service</h3>
                    <p className="text-gray-600">Free pickup and delivery service across {location}</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-yellow-100 p-3 rounded-full">
                    <Star className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Expert Technicians</h3>
                    <p className="text-gray-600">10+ years experience in all laptop brands and models</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-12 px-4 bg-blue-600 text-white">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Need Laptop Repair Near You?</h2>
            <p className="text-xl mb-8">Get expert diagnosis and same-day repair service in {location}</p>
            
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

export default LaptopRepairNearMe;