
import { EnhancedService } from "@/data/serviceVariants";

export const generateServicesSchemaData = (services: EnhancedService[]) => {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": services.map((service, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Service",
        "name": service.name,
        "description": service.description,
        "offers": {
          "@type": "Offer",
          "price": service.variants[0]?.price || 0,
          "priceCurrency": "INR"
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": service.rating,
          "reviewCount": service.reviewCount.toString()
        }
      }
    }))
  };
};

export const combineSchemaData = (seoSchemaData: any, servicesSchemaData: any) => {
  return [seoSchemaData, servicesSchemaData];
};
