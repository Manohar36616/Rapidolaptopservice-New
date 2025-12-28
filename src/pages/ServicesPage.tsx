import { useEffect, Suspense } from "react";
import { laptopCategories } from "@/data/services";
import { enhancedLaptopServices, serviceBundles } from "@/data/serviceVariants";
import EnhancedServiceCard from "@/components/EnhancedServiceCard";
import ServiceBundleCard from "@/components/ServiceBundleCard";
import CategoryCard from "@/components/CategoryCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import FAQ from "@/components/FAQ";
import SEO from "@/components/SEO";
import MobileCTA from "@/components/MobileCTA";
import Breadcrumb from "@/components/Breadcrumb";
import { ServiceCardSkeleton } from "@/components/ui/skeleton";
import { usePerformanceMonitor } from "@/hooks/usePerformanceMonitor";

const ServicesPage = () => {
  usePerformanceMonitor('Services Page');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Create schema data for all services
  const servicesSchemaData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Laptop Repair Services in Hyderabad",
    "description": "Complete laptop repair services including screen replacement, battery repair, keyboard repair, and more in Hyderabad",
    "numberOfItems": enhancedLaptopServices.length,
    "itemListElement": enhancedLaptopServices.map((service, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Service",
        "name": service.name,
        "description": service.description,
        "provider": {
          "@type": "LocalBusiness",
          "name": "Hyderabad Laptop Repair",
          "telephone": "+919346583393",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Hyderabad",
            "addressRegion": "Telangana",
            "addressCountry": "IN"
          }
        },
        "areaServed": {
          "@type": "City",
          "name": "Hyderabad"
        },
        "offers": {
          "@type": "Offer",
          "price": service.variants[0].price,
          "priceCurrency": "INR",
          "availability": "https://schema.org/InStock"
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": service.rating,
          "reviewCount": service.reviewCount.toString(),
          "bestRating": "5"
        }
      }
    }))
  };

  // Local Business Schema
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Hyderabad Laptop Repair Services",
    "description": "Professional laptop repair services in Hyderabad with doorstep service. Expert technicians for all brands.",
    "telephone": "+919346583393",
    "url": "https://hyderabadlaptoprepair.com/services",
    "priceRange": "₹₹",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Kukatpally",
      "addressLocality": "Hyderabad",
      "addressRegion": "Telangana",
      "postalCode": "500072",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "17.4948",
      "longitude": "78.3996"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "09:00",
      "closes": "20:00"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "500",
      "bestRating": "5"
    }
  };

  // FAQ Schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What laptop brands do you repair?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We repair all major laptop brands including Dell, HP, Lenovo, Asus, Acer, Apple MacBook, MSI, and more."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide doorstep laptop repair in Hyderabad?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we offer doorstep laptop repair services across Hyderabad including Kukatpally, Miyapur, KPHB, Madhapur, and Gachibowli."
        }
      },
      {
        "@type": "Question",
        "name": "How long does laptop screen replacement take?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Most laptop screen replacements are completed within 1-2 hours. Same-day service is available for common screen sizes."
        }
      },
      {
        "@type": "Question",
        "name": "What is the cost of laptop repair in Hyderabad?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Laptop repair costs vary based on the issue and model. Screen replacement starts from ₹3,500, battery replacement from ₹2,500, and keyboard repair from ₹1,500."
        }
      }
    ]
  };

  const combinedSchema = [servicesSchemaData, localBusinessSchema, faqSchema];

  return (
    <main className="min-h-screen" itemScope itemType="https://schema.org/WebPage">
      <SEO 
        title="Laptop Repair Services in Hyderabad | Screen, Battery, Keyboard Repair | Doorstep Service"
        description="Professional laptop repair services in Hyderabad. Screen replacement from ₹3,500, battery repair from ₹2,500, keyboard repair from ₹1,500. Same-day doorstep service in Kukatpally, Miyapur, KPHB. All brands supported."
        keywords="laptop repair services Hyderabad, laptop screen replacement Hyderabad, laptop battery repair, laptop keyboard repair, doorstep laptop repair, Kukatpally laptop repair, Miyapur laptop service, KPHB laptop repair, Dell laptop repair, HP laptop service, Lenovo laptop repair"
        schemaData={combinedSchema}
        canonicalUrl="https://hyderabadlaptoprepair.com/services"
      />
      
      {/* Hero Section */}
      <header className="pt-24 pb-10 bg-gradient-to-r from-uc-blue to-uc-light-blue text-white">
        <div className="container mx-auto px-4">
          <Breadcrumb 
            items={[
              { label: 'Home', href: '/' },
              { label: 'Services', href: '/services' }
            ]}
            className="mb-6 text-white/80"
          />
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Laptop Repair Services in Hyderabad
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Professional laptop repair services for all brands and models with doorstep service across Hyderabad
            </p>
          </div>
        </div>
      </header>

      {/* Service Bundles Section */}
      <section className="py-10 bg-gradient-to-r from-green-50 to-blue-50" aria-labelledby="bundles-heading">
        <div className="container mx-auto px-4">
          <h2 id="bundles-heading" className="text-2xl font-semibold text-center mb-8">
            Money-Saving Service Bundles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {serviceBundles.map((bundle) => (
              <ServiceBundleCard key={bundle.id} bundle={bundle} />
            ))}
          </div>
        </div>
      </section>
      
      {/* Categories Section */}
      <section className="py-10" aria-labelledby="categories-heading">
        <div className="container mx-auto px-4">
          <h2 id="categories-heading" className="text-2xl font-semibold text-center mb-8">
            Browse by Category
          </h2>
          <nav aria-label="Service categories">
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {laptopCategories.map((category) => (
                <li key={category.id}>
                  <CategoryCard category={category} />
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
      
      {/* Enhanced Services Section */}
      <section className="py-10 bg-gray-50" aria-labelledby="all-services-heading" itemScope itemType="https://schema.org/ItemList">
        <div className="container mx-auto px-4">
          <h2 id="all-services-heading" className="text-2xl font-semibold text-center mb-8">
            All Laptop Repair Services
          </h2>
          
          <Suspense fallback={
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" role="status" aria-label="Loading services">
              {Array.from({ length: 6 }).map((_, i) => (
                <ServiceCardSkeleton key={i} />
              ))}
            </div>
          }>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {enhancedLaptopServices.map((service, index) => (
                <li key={service.id} itemScope itemType="https://schema.org/Service">
                  <meta itemProp="position" content={String(index + 1)} />
                  <EnhancedServiceCard service={service} />
                </li>
              ))}
            </ul>
          </Suspense>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 pb-24 sm:pb-12" aria-labelledby="faq-heading">
        <div className="container mx-auto px-4">
          <FAQ />
        </div>
      </section>
      
      <MobileCTA />
    </main>
  );
};

export default ServicesPage;
