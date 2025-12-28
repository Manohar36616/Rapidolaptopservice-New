
interface CategorySEOData {
  title: string;
  description: string;
  keywords: string;
  schemaData: any;
}

export const generateCategorySEOData = (categoryId: string | undefined, categoryName?: string): CategorySEOData => {
  if (categoryId === "screen-replacement") {
    return {
      title: "Professional Laptop Screen Replacement Services in Hyderabad | Same Day Service",
      description: "Expert laptop screen replacement service in Kukatpally, Miyapur & nearby areas. HD & Full HD screens available. Book now for same day service!",
      keywords: "laptop screen replacement, Hyderabad, Kukatpally, Miyapur, broken screen repair, LCD replacement, cracked screen repair, laptop display replacement",
      schemaData: {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Laptop Screen Replacement",
        "serviceType": "Laptop Screen Replacement",
        "areaServed": {
          "@type": "City",
          "name": "Hyderabad",
          "containsPlace": ["Kukatpally", "Miyapur", "KPHB Colony", "Chandanagar", "Ameenpur"]
        },
        "description": "Professional laptop screen replacement service with doorstep repair option. We offer high-quality HD and Full HD replacement screens for all laptop brands with same-day service in Hyderabad.",
        "provider": {
          "@type": "LocalBusiness",
          "name": "Rapido Laptop Service",
          "telephone": "+919346583393",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Hyderabad",
            "addressRegion": "Telangana",
            "addressCountry": "IN"
          },
          "image": "https://lovable.dev/opengraph-image-p98pqg.png",
          "priceRange": "₹₹"
        },
        "offers": {
          "@type": "AggregateOffer",
          "lowPrice": "3500",
          "highPrice": "4500",
          "priceCurrency": "INR"
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "reviewCount": "125"
        }
      }
    };
  } else if (categoryId === "battery-issues") {
    return {
      title: "Laptop Battery Replacement & Repair Services in Hyderabad",
      description: "Expert laptop battery replacement and repair services in Hyderabad. Fix battery drain issues, short battery life, and charging problems. Same-day service available!",
      keywords: "laptop battery replacement, battery repair, Hyderabad, Kukatpally, Miyapur, battery not charging, battery drain",
      schemaData: {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Laptop Battery Repair & Replacement",
        "serviceType": "Laptop Battery Service",
        "areaServed": {
          "@type": "City",
          "name": "Hyderabad",
          "containsPlace": ["Kukatpally", "Miyapur", "KPHB Colony"]
        },
        "description": "Professional laptop battery replacement and repair service with doorstep option in Hyderabad",
        "provider": {
          "@type": "LocalBusiness",
          "name": "Rapido Laptop Service",
          "telephone": "+919346583393",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Hyderabad",
            "addressRegion": "Telangana"
          }
        },
        "offers": {
          "@type": "AggregateOffer",
          "lowPrice": "2500",
          "highPrice": "3500",
          "priceCurrency": "INR"
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.7",
          "reviewCount": "98"
        }
      }
    };
  }
  
  // Default SEO data for other categories
  return {
    title: `${categoryName || 'Laptop Repair'} Services in Hyderabad | Professional Service`,
    description: `Professional ${categoryName?.toLowerCase() || 'laptop repair'} services at your doorstep in Hyderabad. Expert technicians, same-day service for ${categoryName?.toLowerCase() || 'all laptop issues'}.`,
    keywords: `${categoryName?.toLowerCase() || 'laptop repair'}, Hyderabad, doorstep repair, Kukatpally, Miyapur`,
    schemaData: {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": `${categoryName || 'Laptop Repair'} Service`,
      "serviceType": `${categoryName || 'Laptop'} Repair`,
      "areaServed": {
        "@type": "City",
        "name": "Hyderabad",
        "containsPlace": ["Kukatpally", "Miyapur", "KPHB Colony"]
      },
      "provider": {
        "@type": "LocalBusiness",
        "name": "Rapido Laptop Service",
        "telephone": "+919346583393"
      }
    }
  };
};
