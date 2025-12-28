import React, { Suspense } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ServiceCardSkeleton } from "@/components/ui/skeleton";
import { useStaggeredAnimation } from "@/hooks/useStaggeredAnimation";
import LazyImage from "@/components/LazyImage";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import screenReplacementImg from "@/assets/service-screen-replacement.jpg";
import batteryReplacementImg from "@/assets/service-battery-replacement.jpg";
import keyboardRepairImg from "@/assets/service-keyboard-repair.jpg";
import softwareRepairImg from "@/assets/service-software-repair.jpg";
import virusRemovalImg from "@/assets/service-virus-removal.jpg";
import motherboardRepairImg from "@/assets/service-motherboard-repair.jpg";

interface ServiceItemProps {
  title: string;
  description: string;
  price: number;
  image: string;
  altText: string;
  index: number;
  isVisible: boolean;
}

const ServiceItem = ({ title, description, price, image, altText, index, isVisible }: ServiceItemProps) => {
  const handleBookService = () => {
    const message = encodeURIComponent(`Hi, I would like to book ${title} service starting from ₹${price}. Please help me schedule an appointment in Hyderabad.`);
    window.open(`https://wa.me/919346583393?text=${message}`, '_blank');
  };

  return (
    <Card 
      className="service-card h-full flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all duration-300 mobile-touch-target overflow-hidden"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: `translateY(${isVisible ? 0 : 20}px)`,
        transition: `opacity 0.6s ease-out ${index * 0.1}s, transform 0.6s ease-out ${index * 0.1}s`
      }}
    >
      <div className="relative h-48 overflow-hidden">
        <LazyImage 
          src={image}
          alt={altText}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          width={800}
          height={600}
        />
      </div>
      <CardContent className="pt-5 pb-5 flex flex-col flex-grow">
        <h3 className="font-semibold text-lg mb-2">{title}</h3>
        <p className="text-gray-600 text-sm mb-4 flex-grow">
          {description}
        </p>
        <div className="mb-4">
          <p className="text-xl font-bold text-uc-blue">From ₹{price.toLocaleString()}</p>
        </div>
        <Button 
          onClick={handleBookService}
          className="w-full py-6 sm:py-3 text-base font-bold mobile-touch-target flex items-center justify-center gap-2 bg-gradient-to-r from-[#7C3AED] to-[#9333EA] hover:from-[#6D28D9] hover:to-[#7C3AED] text-white shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
          size="lg"
        >
          <WhatsAppIcon className="h-5 w-5" />
          Book Service
        </Button>
      </CardContent>
    </Card>
  );
};

const ServicesSection = () => {
  const services = [
    {
      title: "Screen Replacement",
      description: "Cracked or black screen? We replace it with original parts and ensure perfect display quality.",
      price: 2500,
      image: screenReplacementImg,
      altText: "Technician replacing laptop screen in Hyderabad"
    },
    {
      title: "Battery Replacement",
      description: "Battery draining fast? Get a quick doorstep replacement with genuine batteries.",
      price: 1800,
      image: batteryReplacementImg,
      altText: "Professional laptop battery replacement service in Hyderabad"
    },
    {
      title: "Keyboard Repair",
      description: "Sticky or non-working keys? Get a smooth typing experience with our expert keyboard repair.",
      price: 1200,
      image: keyboardRepairImg,
      altText: "Laptop keyboard repair and replacement in Hyderabad"
    },
    {
      title: "Software Troubleshooting",
      description: "Fix Windows issues, boot errors, and software crashes with our professional software services.",
      price: 500,
      image: softwareRepairImg,
      altText: "Laptop software troubleshooting and repair in Hyderabad"
    },
    {
      title: "Virus Removal",
      description: "Protect your laptop with a full malware scan, virus removal and security optimization.",
      price: 800,
      image: virusRemovalImg,
      altText: "Laptop virus removal and security service in Hyderabad"
    },
    {
      title: "Motherboard Repair",
      description: "Chip-level repair by experts. Doorstep pickup available for complex motherboard issues.",
      price: 3500,
      image: motherboardRepairImg,
      altText: "Professional motherboard repair service in Hyderabad"
    }
  ];

  const { visibleItems, setContainerRef } = useStaggeredAnimation(services.length, 150);

  return (
    <section className="py-16 md:py-20 bg-white" aria-labelledby="services-heading">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 id="services-heading" className="text-2xl md:text-3xl font-bold mb-4">
            Our Laptop Services at Your Doorstep
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Professional laptop repair services delivered to your location in Kukatpally, Miyapur & nearby areas
          </p>
        </div>
        
        <Suspense fallback={
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8" role="status" aria-label="Loading services">
            {Array.from({ length: 6 }).map((_, i) => (
              <ServiceCardSkeleton key={i} />
            ))}
          </div>
        }>
          <div 
            ref={setContainerRef}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
            role="list"
            aria-label="Available laptop repair services"
          >
            {services.map((service, index) => (
              <div key={service.title} role="listitem">
                <ServiceItem 
                  title={service.title}
                  description={service.description}
                  price={service.price}
                  image={service.image}
                  altText={service.altText}
                  index={index}
                  isVisible={visibleItems[index]}
                />
              </div>
            ))}
          </div>
        </Suspense>
      </div>
    </section>
  );
};

export default ServicesSection;
