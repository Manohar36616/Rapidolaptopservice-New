import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Shield, Clock, Phone, MapPin, Wrench, CheckCircle, HelpCircle } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { useGoogleAds } from "@/hooks/useGoogleAds";
import LazyImage from "@/components/LazyImage";
import SEO from "@/components/SEO";
import LiveStatsBar from "@/components/LiveStatsBar";
import CountdownTimer from "@/components/CountdownTimer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface BrandLandingPageProps {
  brand: string;
  brandLogo: string;
  brandColor: string;
  tagline: string;
  services: {
    name: string;
    price: string;
    time: string;
    description: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

const BrandLandingPage = ({ brand, brandLogo, brandColor, tagline, services, faqs }: BrandLandingPageProps) => {
  const [searchParams] = useSearchParams();
  const { trackConversion, trackPhoneCall, trackWhatsAppClick } = useGoogleAds();
  
  const location = searchParams.get('location') || 'Hyderabad';

  useEffect(() => {
    trackConversion(`${brand.toLowerCase()}_landing_view`, undefined, 'INR');
  }, [brand]);

  const handleCall = () => {
    trackPhoneCall(`${brand.toLowerCase()}_service`);
    window.location.href = "tel:+919346583393";
  };

  const handleWhatsApp = (service?: string) => {
    const message = encodeURIComponent(
      `Hi, I need ${brand} laptop ${service || 'repair'} service in ${location}. Can you help?`
    );
    trackWhatsAppClick(`${brand.toLowerCase()}_service`);
    window.open(`https://wa.me/919346583393?text=${message}`, '_blank');
  };

  const nearbyAreas = ['Kukatpally', 'Miyapur', 'KPHB', 'Ameenpur', 'Chandanagar', 'Nizampet', 'Bachupally', 'Kompally'];

  const trustPoints = [
    "Certified technicians for " + brand,
    "Genuine " + brand + " parts with warranty",
    "Same-day doorstep service",
    "90-day service warranty",
    "Free diagnosis & pickup",
    "Transparent pricing - no hidden charges"
  ];

  return (
    <>
      <SEO
        title={`${brand} Laptop Service Center Near Me in ${location} | Authorized Doorstep Repair`}
        description={`Professional ${brand} laptop repair in ${location}. Screen replacement, battery, motherboard repair. Same day doorstep service with genuine ${brand} parts & 90-day warranty. Call now!`}
        keywords={`${brand} laptop service center, ${brand} laptop repair near me, ${brand} service center ${location}, ${brand} screen replacement, ${brand} battery replacement, ${brand} motherboard repair, authorized ${brand} service`}
        schemaData={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": `${brand} Laptop Service Center - Hyderabad`,
          "description": `Authorized ${brand} laptop service center with doorstep repair in ${location}`,
          "telephone": "+919346583393",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": location,
            "addressRegion": "Telangana",
            "addressCountry": "IN"
          },
          "areaServed": nearbyAreas,
          "serviceType": `${brand} Laptop Repair Service`,
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.9",
            "reviewCount": "500"
          },
          "offers": {
            "@type": "AggregateOffer",
            "lowPrice": "1200",
            "highPrice": "8500",
            "priceCurrency": "INR"
          }
        }}
      />
      
      <div className="min-h-screen bg-gradient-to-br from-background to-muted">
        {/* Live Stats Bar */}
        <LiveStatsBar />

        {/* Hero Section */}
        <section className="pt-6 pb-12 px-4">
          <div className="max-w-5xl mx-auto text-center">
            {/* Brand Badge */}
            <Badge className="mb-4 text-lg px-4 py-2" style={{ backgroundColor: brandColor, color: 'white' }}>
              <span className="mr-2">{brandLogo}</span>
              Authorized {brand} Service
            </Badge>
            
            <h1 className="text-2xl md:text-4xl font-bold mb-4 text-foreground">
              {brand} Laptop Service Center Near Me in {location}
            </h1>
            
            <p className="text-lg text-muted-foreground mb-4">
              {tagline}
            </p>

            {/* Countdown Timer */}
            <div className="mb-6">
              <CountdownTimer />
            </div>
            
            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-4 mb-6 text-sm">
              <div className="flex items-center text-foreground bg-yellow-100 dark:bg-yellow-900/30 px-3 py-1 rounded-full">
                <Star className="h-4 w-4 text-yellow-500 mr-1 fill-yellow-500" />
                <span className="font-semibold">4.9/5 Rating</span>
              </div>
              <div className="flex items-center text-foreground bg-green-100 dark:bg-green-900/30 px-3 py-1 rounded-full">
                <Shield className="h-4 w-4 text-green-500 mr-1" />
                <span className="font-semibold">90-Day Warranty</span>
              </div>
              <div className="flex items-center text-foreground bg-blue-100 dark:bg-blue-900/30 px-3 py-1 rounded-full">
                <Clock className="h-4 w-4 text-blue-500 mr-1" />
                <span className="font-semibold">Same Day Service</span>
              </div>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button 
                onClick={handleCall}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-bold shadow-lg"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call Now - Free Quote
              </Button>
              
              <Button 
                onClick={() => handleWhatsApp()}
                size="lg"
                className="bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-6 text-lg font-bold shadow-lg"
              >
                <WhatsAppIcon className="h-5 w-5 mr-2" />
                WhatsApp - Instant Reply
              </Button>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-8 px-4 bg-card">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-6 text-card-foreground">
              Why Choose Our {brand} Service Center?
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {trustPoints.map((point, index) => (
                <div key={index} className="flex items-center space-x-3 bg-background p-4 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-foreground">{point}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-12 px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-2 text-foreground">
              <Wrench className="h-6 w-6 inline mr-2" style={{ color: brandColor }} />
              {brand} Laptop Repair Services
            </h2>
            <p className="text-center text-muted-foreground mb-8">All services with genuine {brand} parts & 90-day warranty</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, index) => (
                <Card key={index} className="hover:shadow-xl transition-all border-2 hover:border-primary">
                  <CardContent className="p-6">
                    <Badge className="mb-3 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">
                      Genuine Parts
                    </Badge>
                    <h3 className="font-semibold text-lg mb-2 text-card-foreground">{service.name}</h3>
                    <p className="text-2xl font-bold text-primary mb-2">{service.price}</p>
                    <p className="text-muted-foreground text-sm mb-2">⏱️ {service.time}</p>
                    <p className="text-muted-foreground text-sm mb-3">{service.description}</p>
                    <p className="text-xs text-muted-foreground mb-4">*Final price varies by model</p>
                    <Button 
                      onClick={() => handleWhatsApp(service.name)}
                      className="w-full"
                      style={{ backgroundColor: brandColor }}
                    >
                      Book {brand} Service
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Service Areas */}
        <section className="py-12 px-4 bg-muted">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-6 text-foreground">
              <MapPin className="h-6 w-6 inline mr-2 text-primary" />
              {brand} Service Available in These Areas
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {nearbyAreas.map((area) => (
                <Badge key={area} variant="outline" className="py-3 text-center bg-background">
                  <MapPin className="h-3 w-3 mr-1" />
                  {area}
                </Badge>
              ))}
            </div>
            
            <p className="mt-6 text-muted-foreground">
              Free doorstep {brand} laptop service with pickup & delivery
            </p>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-12 px-4 bg-card">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8 text-card-foreground">
              <HelpCircle className="h-6 w-6 inline mr-2" style={{ color: brandColor }} />
              Frequently Asked Questions - {brand} Service
            </h2>
            
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`faq-${index}`}>
                  <AccordionTrigger className="text-left text-card-foreground">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-12 px-4" style={{ backgroundColor: brandColor }}>
          <div className="max-w-2xl mx-auto text-center text-white">
            <h2 className="text-2xl font-bold mb-4">Need {brand} Laptop Service Today?</h2>
            <p className="text-xl mb-6 opacity-90">Get instant quote & same-day doorstep repair in {location}</p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={handleCall}
                size="lg"
                variant="outline"
                className="bg-white text-foreground hover:bg-gray-100 px-8 py-4 text-lg font-semibold"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call: +91 93465 83393
              </Button>
              
              <Button 
                onClick={() => handleWhatsApp()}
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

export default BrandLandingPage;
