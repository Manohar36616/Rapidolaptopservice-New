
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { useCart, ServiceItem } from "@/context/CartContext";
import { Phone, MessageSquare } from "lucide-react";
import LazyImage from "@/components/LazyImage";

interface ServiceCardProps {
  service: ServiceItem;
}

const ServiceCard = ({ service }: ServiceCardProps) => {
  const { addItem, items } = useCart();
  const isInCart = items.some(item => item.id === service.id);
  
  // Set default image if none provided
  const imageUrl = service.image || "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800&q=80";
  
  // Generate meaningful alt text based on service type
  const getAltText = (serviceName: string) => {
    if (serviceName.toLowerCase().includes('screen')) {
      return `Technician replacing laptop screen - ${serviceName}`;
    } else if (serviceName.toLowerCase().includes('battery')) {
      return `Laptop battery replacement service - ${serviceName}`;
    } else if (serviceName.toLowerCase().includes('keyboard')) {
      return `Professional keyboard repair service - ${serviceName}`;
    } else if (serviceName.toLowerCase().includes('motherboard')) {
      return `Technician checking laptop motherboard - ${serviceName}`;
    } else if (serviceName.toLowerCase().includes('virus')) {
      return `Laptop security and virus removal - ${serviceName}`;
    } else if (serviceName.toLowerCase().includes('charging') || serviceName.toLowerCase().includes('port')) {
      return `Laptop charging port repair - ${serviceName}`;
    } else if (serviceName.toLowerCase().includes('os') || serviceName.toLowerCase().includes('reinstall')) {
      return `Operating system installation service - ${serviceName}`;
    } else {
      return `Professional laptop repair service - ${serviceName}`;
    }
  };

  // WhatsApp booking handler
  const handleBookNow = () => {
    const message = encodeURIComponent(`Hi, I would like to book the ${service.name} service (starting from ₹${service.price}). Please help me schedule an appointment.`);
    window.open(`https://wa.me/919346583393?text=${message}`, '_blank');
  };
  
  return (
    <Card className="service-card h-full flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all duration-300 mobile-touch-target">
      <CardContent className="pt-6 flex-grow">
        <div className="relative h-48 mb-4 rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center">
          <LazyImage 
            src={imageUrl}
            alt={getAltText(service.name)}
            className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-105"
            width={800}
            height={450}
          />
        </div>
        <div className="flex flex-wrap items-start justify-between mb-3 gap-2">
          <h3 className="font-medium text-base sm:text-lg break-words flex-grow">
            {service.name}
          </h3>
          {service.rating && (
            <div className="flex items-center bg-green-100 text-green-800 px-2 py-1 rounded text-xs shrink-0">
              <span className="rating-star mr-1">★</span> 
              {service.rating}
            </div>
          )}
        </div>
        <p className="text-gray-600 text-sm md:text-base">{service.description}</p>
        <div className="mt-4">
          <p className="text-lg font-semibold">From ₹{service.price}</p>
        </div>

        {/* Hidden JSON-LD data */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ 
          __html: JSON.stringify({
            '@context': 'https://schema.org/',
            '@type': 'Service',
            'name': service.name,
            'description': service.description,
            'provider': {
              '@type': 'LocalBusiness',
              'name': 'Rapido Laptop Service',
              'address': {
                '@type': 'PostalAddress',
                'addressLocality': 'Hyderabad',
                'addressRegion': 'Telangana'
              }
            },
            'offers': {
              '@type': 'Offer',
              'price': service.price,
              'priceCurrency': 'INR'
            },
            ...(service.rating && {
              'aggregateRating': {
                '@type': 'AggregateRating',
                'ratingValue': service.rating,
                'reviewCount': '25'
              }
            }),
            'image': imageUrl
          })
        }} />
      </CardContent>
      <CardFooter className="pt-0 flex flex-col gap-3 w-full">
        <Button
          onClick={() => addItem(service)}
          className="w-full py-6 sm:py-2 text-base mobile-touch-target"
          variant={isInCart ? "outline" : "default"}
        >
          {isInCart ? "Add Again" : "Add to Cart"}
        </Button>
        
        {/* New Book Now Button */}
        <Button
          onClick={handleBookNow}
          className="w-full py-6 sm:py-2 text-base font-bold mobile-touch-target"
          variant="secondary"
          animation="pulse"
          shadow="md"
        >
          <MessageSquare className="w-5 h-5 mr-2" /> Book Now
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ServiceCard;
