import { Phone, MapPin, Clock, Shield, Star, CheckCircle, Zap, Award, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/components/SEO";
import { LocalArea, priorityAreas, generateKeywords } from "@/data/localAreas";
import { useGoogleAds } from "@/hooks/useGoogleAds";

interface LocalAreaLandingProps {
  area: LocalArea;
}

const LocalAreaLanding = ({ area }: LocalAreaLandingProps) => {
  const { trackPhoneCall, trackWhatsAppClick } = useGoogleAds();
  const keywords = generateKeywords(area);
  
  const handlePhoneClick = () => {
    trackPhoneCall(`laptop-repair-${area.id}`);
    window.location.href = "tel:+919346583393";
  };

  const handleWhatsAppClick = () => {
    trackWhatsAppClick(`laptop-repair-${area.id}`);
    const message = encodeURIComponent(
      `Hi, I'm from ${area.name}. I need laptop repair service at my doorstep. Please share details.`
    );
    window.open(`https://wa.me/919346583393?text=${message}`, "_blank");
  };

  // Nearby areas for cross-linking
  const nearbyPriorityAreas = priorityAreas
    .filter(a => a.id !== area.id)
    .slice(0, 4);

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": `Rapido Laptop Service - ${area.name}`,
    "description": `Professional doorstep laptop repair service in ${area.name}, Hyderabad. ${area.responseTime} response time. 90-day warranty.`,
    "url": `https://rapidolaptopservice.com/${area.slug}`,
    "telephone": "+919346583393",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": area.name,
      "addressRegion": "Telangana",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": area.coordinates.lat,
      "longitude": area.coordinates.lng
    },
    "areaServed": {
      "@type": "GeoCircle",
      "geoMidpoint": {
        "@type": "GeoCoordinates",
        "latitude": area.coordinates.lat,
        "longitude": area.coordinates.lng
      },
      "geoRadius": "10000"
    },
    "priceRange": "₹₹",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": area.customers
    }
  };

  return (
    <>
      <SEO
        title={`Laptop Repair in ${area.name} | ${area.responseTime} Doorstep Service | 90-Day Warranty`}
        description={`Expert doorstep laptop repair in ${area.name}. Only ${area.responseTime} arrival time! Screen, battery, keyboard repair. ${area.customers}+ happy customers. Book via WhatsApp now!`}
        keywords={keywords.join(", ")}
        location={area.name}
        keyword={`laptop repair ${area.name}`}
        schemaData={schemaData}
      />
      
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-amber-900 text-white overflow-hidden">
          {/* Priority Badge */}
          {area.isPriority && (
            <div className="absolute top-4 right-4 z-10">
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 animate-pulse">
                <Zap className="w-4 h-4" />
                Express Service Zone
              </div>
            </div>
          )}
          
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iNCIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
          
          <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              {/* Location Badge */}
              <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/30 px-4 py-2 rounded-full text-amber-300 text-sm font-medium mb-6">
                <MapPin className="w-4 h-4" />
                Serving {area.name} & {area.nearbyColonies.slice(0, 2).join(", ")}
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Laptop Repair in{" "}
                <span className="text-amber-400">{area.name}</span>
                <br />
                <span className="text-2xl md:text-3xl font-normal text-slate-300">
                  Doorstep Service in Just {area.responseTime}!
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
                Your trusted local laptop repair expert in {area.name}. 
                {area.isPriority && " Our technician lives nearby - fastest service guaranteed!"}
                {" "}Screen, battery, keyboard & motherboard repair at your doorstep.
              </p>
              
              {/* Trust Indicators */}
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                  <Clock className="w-4 h-4 text-green-400" />
                  <span className="font-semibold">{area.responseTime}</span>
                  <span className="text-slate-400">Arrival</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                  <Users className="w-4 h-4 text-blue-400" />
                  <span className="font-semibold">{area.customers}+</span>
                  <span className="text-slate-400">Customers</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="font-semibold">4.9</span>
                  <span className="text-slate-400">Rating</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                  <Shield className="w-4 h-4 text-green-400" />
                  <span className="font-semibold">90-Day</span>
                  <span className="text-slate-400">Warranty</span>
                </div>
              </div>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  onClick={handlePhoneClick}
                  className="bg-amber-500 hover:bg-amber-600 text-white text-lg px-8 py-6 rounded-xl shadow-lg shadow-amber-500/25"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now: 93465 83393
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={handleWhatsAppClick}
                  className="border-green-500 text-green-400 hover:bg-green-500/10 text-lg px-8 py-6 rounded-xl"
                >
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  </svg>
                  WhatsApp Now
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us for This Area */}
        <section className="py-16 bg-slate-50">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Why {area.name} Residents Choose Us
              </h2>
              <p className="text-slate-600 max-w-2xl mx-auto">
                We're your local laptop repair experts. {area.isPriority && "Our technician lives in this area - that means faster response and better service!"}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="border-2 border-green-200 bg-green-50">
                <CardContent className="pt-6 text-center">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {area.responseTime} Arrival
                  </h3>
                  <p className="text-slate-600">
                    {area.isPriority 
                      ? "Express service zone! Our technician is just minutes away from your location."
                      : "Quick response time with dedicated technicians for your area."}
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-amber-200 bg-amber-50">
                <CardContent className="pt-6 text-center">
                  <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    Local Expert
                  </h3>
                  <p className="text-slate-600">
                    We know {area.name} inside out - from {area.landmarks[0]} to {area.nearbyColonies[0]}, we cover it all.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 border-blue-200 bg-blue-50">
                <CardContent className="pt-6 text-center">
                  <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {area.customers}+ Happy Customers
                  </h3>
                  <p className="text-slate-600">
                    Trusted by {area.name} residents for quality laptop repairs with 90-day warranty.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Services in This Area */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 max-w-6xl">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 text-center mb-12">
              Laptop Repair Services in {area.name}
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: "Screen Replacement", price: "₹2,500", time: "Same Day" },
                { name: "Battery Replacement", price: "₹1,500", time: "Same Day" },
                { name: "Keyboard Repair", price: "₹1,200", time: "Same Day" },
                { name: "Motherboard Repair", price: "₹2,000", time: "24-48 Hours" },
                { name: "Virus Removal", price: "₹500", time: "Same Day" },
                { name: "Software Installation", price: "₹300", time: "Same Day" },
              ].map((service, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-slate-900">{service.name}</h3>
                        <p className="text-sm text-slate-500">in {area.name}</p>
                      </div>
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-amber-600">{service.price}</span>
                      <span className="text-sm text-green-600 bg-green-100 px-3 py-1 rounded-full">
                        {service.time}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Areas We Cover */}
        <section className="py-16 bg-slate-50">
          <div className="container mx-auto px-4 max-w-6xl">
            <h2 className="text-3xl font-bold text-slate-900 text-center mb-4">
              We Also Cover Nearby Areas
            </h2>
            <p className="text-center text-slate-600 mb-8">
              Express doorstep laptop service in {area.name} and surrounding localities
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {area.nearbyColonies.map((colony, index) => (
                <div 
                  key={index}
                  className="bg-white border border-slate-200 rounded-lg p-3 text-center hover:border-amber-300 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-amber-500 mx-auto mb-1" />
                  <span className="text-sm font-medium text-slate-700">{colony}</span>
                </div>
              ))}
              {area.landmarks.map((landmark, index) => (
                <div 
                  key={`landmark-${index}`}
                  className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-center"
                >
                  <MapPin className="w-4 h-4 text-amber-600 mx-auto mb-1" />
                  <span className="text-sm font-medium text-slate-700">{landmark}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Nearby Service Areas */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 max-w-6xl">
            <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">
              Laptop Repair Services Near {area.name}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {nearbyPriorityAreas.map((nearbyArea) => (
                <a
                  key={nearbyArea.id}
                  href={`/${nearbyArea.slug}`}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-center hover:border-amber-300 hover:shadow-md transition-all group"
                >
                  <MapPin className="w-5 h-5 text-amber-500 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                  <p className="font-semibold text-slate-900">{nearbyArea.name}</p>
                  <p className="text-sm text-green-600">{nearbyArea.responseTime}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-12 bg-gradient-to-r from-amber-500 to-amber-600">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Need Laptop Repair in {area.name}?
            </h2>
            <p className="text-amber-100 mb-6">
              Our technician can reach you in just {area.responseTime}. Call now!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={handlePhoneClick}
                className="bg-white text-amber-600 hover:bg-amber-50 text-lg px-8"
              >
                <Phone className="w-5 h-5 mr-2" />
                93465 83393
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={handleWhatsAppClick}
                className="border-white text-white hover:bg-white/10 text-lg px-8"
              >
                WhatsApp Us
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default LocalAreaLanding;
