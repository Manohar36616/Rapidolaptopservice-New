
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  schemaData?: any;
  canonicalUrl?: string;
  noIndex?: boolean;
  location?: string;
  keyword?: string;
  serviceName?: string;
  servicePrice?: string;
}

const SEO = ({
  title = "Laptop Repair at Home – Kukatpally & Miyapur | 24hr Service | 90-Day Warranty",
  description = "Expert laptop repair at your doorstep in Hyderabad. ₹1500 onwards. 24-48hr turnaround. 90-day warranty. Serving Kukatpally, Miyapur & nearby. Book via WhatsApp!",
  keywords = "laptop repair, doorstep repair, Hyderabad laptop service, screen replacement, battery repair, laptop repair near me",
  image = "https://lovable.dev/opengraph-image-p98pqg.png",
  schemaData = null,
  canonicalUrl,
  noIndex = false,
  location,
  keyword,
  serviceName,
  servicePrice
}: SEOProps) => {
  const routeLocation = useLocation();
  const pageUrl = canonicalUrl || `https://rapidolaptopservice.com${routeLocation.pathname}`;
  
  // Dynamic title and description with keyword insertion
  const dynamicTitle = keyword && location ? 
    title.replace(/Kukatpally & Miyapur/, location).replace(/Laptop Repair/, keyword) : 
    title;
  
  const dynamicDescription = keyword && location ?
    description.replace(/Hyderabad/, location).replace(/laptop repair/, keyword) :
    description;

  // Generate breadcrumb schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://rapidolaptopservice.com"
      },
      ...(routeLocation.pathname !== "/" ? [{
        "@type": "ListItem",
        "position": 2,
        "name": serviceName || "Services",
        "item": pageUrl
      }] : [])
    ]
  };

  // Generate service schema if service details provided
  const serviceSchema = serviceName ? {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": serviceName,
    "provider": {
      "@type": "LocalBusiness",
      "name": "Rapido Laptop Service",
      "telephone": "+919346583393"
    },
    "areaServed": {
      "@type": "City",
      "name": location || "Hyderabad"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": serviceName,
      "itemListElement": [{
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": serviceName
        },
        "price": servicePrice || "1500",
        "priceCurrency": "INR"
      }]
    }
  } : null;

  return (
    <Helmet>
      <title>{dynamicTitle}</title>
      <meta name="description" content={dynamicDescription} />
      <meta name="keywords" content={keywords} />
      
      {/* Robots meta tag for controlling indexing */}
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
      
      {/* Google Ads specific meta tags */}
      {keyword && <meta name="google-ads-keyword" content={keyword} />}
      {location && <meta name="google-ads-location" content={location} />}
      
      {/* Open Graph tags */}
      <meta property="og:title" content={dynamicTitle} />
      <meta property="og:description" content={dynamicDescription} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="en_IN" />
      
      {/* Twitter Card tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={dynamicTitle} />
      <meta name="twitter:description" content={dynamicDescription} />
      <meta name="twitter:image" content={image} />
      
      {/* Canonical URL */}
      <link rel="canonical" href={pageUrl} />
      
      {/* Geo meta tags for local SEO - Default to Ameenpur coordinates */}
      <meta name="geo.region" content="IN-TS" />
      <meta name="geo.placename" content={location || "Ameenpur, Hyderabad"} />
      <meta name="geo.position" content="17.5169;78.3281" />
      <meta name="ICBM" content="17.5169, 78.3281" />
      
      {/* Breadcrumb Schema */}
      <script type="application/ld+json">
        {JSON.stringify(breadcrumbSchema)}
      </script>
      
      {/* Service Schema if applicable */}
      {serviceSchema && (
        <script type="application/ld+json">
          {JSON.stringify(serviceSchema)}
        </script>
      )}
      
      {/* If additional schema data is provided, add it as JSON-LD */}
      {schemaData && (
        <script type="application/ld+json">
          {JSON.stringify(schemaData)}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;
