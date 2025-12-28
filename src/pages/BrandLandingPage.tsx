import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { Helmet } from "react-helmet"; // Ensure react-helmet is installed? If not, just use title
import { Star, Shield, Clock, MapPin, CheckCircle } from "lucide-react";
import BookingWizardModal from "@/components/BookingWizardModal";
import BeforeAfterGallery from "@/components/BeforeAfterGallery";
import BrandReviews from "@/components/BrandReviews";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import { Button } from "@/components/ui/button";

export default function BrandLandingPage() {
    const { brand } = useParams<{ brand: string }>();
    const formattedBrand = brand ? brand.charAt(0).toUpperCase() + brand.slice(1) : "Laptop";
    const [isWizardOpen, setIsWizardOpen] = useState(false);

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [brand]);

    return (
        <div className="min-h-screen bg-slate-50">
            {/* SEO Title - rudimentary */}
            <Helmet>
                <title>{formattedBrand} Laptop Repair in Hyderabad | Home Service</title>
                <meta name="description" content={`Expert ${formattedBrand} repair at home in Hyderabad. Screen replacement, battery, keyboard. 90-day warranty. Book now!`} />
                <script type="application/ld+json">
                    {JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "LocalBusiness",
                        "name": `${formattedBrand} Laptop Repair Hyderabad`,
                        "image": "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?auto=format&fit=crop&q=80&w=300",
                        "priceRange": "\u20B9499 - \u20B95000",
                        "telephone": "+919346583393",
                        "address": {
                            "@type": "PostalAddress",
                            "addressLocality": "Hyderabad",
                            "addressRegion": "Telangana",
                            "addressCountry": "IN"
                        },
                        "url": window.location.href,
                        "aggregateRating": {
                            "@type": "AggregateRating",
                            "ratingValue": "4.8",
                            "reviewCount": "1250"
                        }
                    })}
                </script>
            </Helmet>

            {/* Hero Section */}
            <section className="relative bg-slate-900 text-white py-20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-slate-900 opacity-90"></div>
                {/* Background Pattern or Image could go here */}

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm font-medium mb-6 border border-blue-500/30">
                        <CheckCircle className="w-4 h-4" /> Authorized Quality Parts
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                        Expert <span className="text-amber-400">{formattedBrand}</span> Repair <br className="hidden md:block" /> at Your Doorstep
                    </h1>

                    <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
                        Hyderabad's most trusted service for {formattedBrand}. Screen, Battery, Motherboard & More. Done in 60 mins.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button
                            onClick={() => setIsWizardOpen(true)}
                            className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-amber-500/20 transition-all"
                        >
                            Book {formattedBrand} Repair
                        </Button>
                    </div>

                    <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto mt-12 text-center text-sm text-slate-400">
                        <div className="flex flex-col items-center gap-2">
                            <Shield className="w-6 h-6 text-green-400" />
                            <span>90 Day Warranty</span>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <Clock className="w-6 h-6 text-blue-400" />
                            <span>1 Hr Service</span>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <Star className="w-6 h-6 text-amber-400" />
                            <span>4.8/5 Rated</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Gallery Section */}
            <BeforeAfterGallery filterBrand={formattedBrand} />

            {/* Process Section - Simplified */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-2xl font-bold mb-8 text-slate-800">How It Works for {formattedBrand}</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="p-4">
                            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">1</div>
                            <h3 className="font-semibold mb-2">Book Online</h3>
                            <p className="text-slate-500 text-sm">Select your model and issue.</p>
                        </div>
                        <div className="p-4">
                            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">2</div>
                            <h3 className="font-semibold mb-2">Technician Arrives</h3>
                            <p className="text-slate-500 text-sm">We come to your home/office.</p>
                        </div>
                        <div className="p-4">
                            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">3</div>
                            <h3 className="font-semibold mb-2">Repair & Pay</h3>
                            <p className="text-slate-500 text-sm">Repair done in front of you.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Brand Specific Reviews */}
            <BrandReviews brand={formattedBrand} />

            {/* Footer CTAs */}
            <StickyMobileCTA onBookNow={() => setIsWizardOpen(true)} />

            <BookingWizardModal
                isOpen={isWizardOpen}
                onClose={() => setIsWizardOpen(false)}
                preselectedBrand={formattedBrand}
            />
        </div>
    );
}
