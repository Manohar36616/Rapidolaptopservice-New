import React from 'react';
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { professionals } from "@/data/services";
import ProfessionalCard from "@/components/ProfessionalCard";
import FAQ from "@/components/FAQ";
import ServiceCategories from "@/components/ServiceCategories";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import CTABanner from "@/components/CTABanner";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PopularServicesSection from "@/components/PopularServicesSection";
import LazyImage from "@/components/LazyImage";
import LiveStatsBar from "@/components/LiveStatsBar";
import ExitIntentPopup from "@/components/ExitIntentPopup";
import LimitedOfferBanner from "@/components/LimitedOfferBanner";
import TrustBadges from "@/components/TrustBadges";
import SocialProofBar from "@/components/SocialProofBar";
import UrgencyBanner from "@/components/UrgencyBanner";
import GuaranteeBadge from "@/components/GuaranteeBadge";
import SecurityBadges from "@/components/SecurityBadges";
import StatsCounter from "@/components/StatsCounter";
// NEW CONVERSION OPTIMIZATION COMPONENTS
import PressFeatures from "@/components/PressFeatures";
import BeforeAfterGallery from "@/components/BeforeAfterGallery";
import VideoTestimonials from "@/components/VideoTestimonials";
import CorporatePartners from "@/components/CorporatePartners";
import CertificationsAwards from "@/components/CertificationsAwards";
import PriceComparison from "@/components/PriceComparison";
import TeamShowcase from "@/components/TeamShowcase";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import CallbackForm from "@/components/CallbackForm";
import ServiceAreaMap from "@/components/ServiceAreaMap";
import FirstTimeOffer from "@/components/FirstTimeOffer";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import DynamicLandingHeadline from "@/components/DynamicLandingHeadline";
import BookingWizardModal from "@/components/BookingWizardModal";
import { useGoogleAds } from "@/hooks/useGoogleAds";
import heroImage from "@/assets/hero-technician-home-repair.jpg";
import { MessageCircle, Wrench, CheckCircle, Phone, Star, Shield, Clock, Award } from "lucide-react";

const Index = () => {
  const { trackWhatsAppClick } = useGoogleAds();
  const [isWizardOpen, setIsWizardOpen] = React.useState(false);

  const handleWhatsApp = () => {
    trackWhatsAppClick('homepage');
    setIsWizardOpen(true);
  };

  const handleCall = () => {
    window.location.href = 'tel:+919346583393';
  };

  // Brand logos data with links
  const brands = [
    { name: "Dell", logo: "🖥️", link: "/dell-laptop-service" },
    { name: "HP", logo: "💻", link: "/hp-laptop-service" },
    { name: "Lenovo", logo: "⌨️", link: "/lenovo-laptop-service" },
    { name: "Asus", logo: "🎮", link: "/asus-laptop-service" },
    { name: "Acer", logo: "📺", link: null },
    { name: "Apple", logo: "🍎", link: "/macbook-service" },
    { name: "MSI", logo: "🎯", link: null },
    { name: "Samsung", logo: "📱", link: null },
  ];

  return <div className="min-h-screen overflow-x-hidden bg-background pb-32 md:pb-0">
    {/* Urgency Banner - Top */}
    <div className="pt-16 md:pt-20">
      <UrgencyBanner />
    </div>
    {/* Hero Section - Premium Professional Design */}
    <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(251,191,36,0.15)_0%,transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(59,130,246,0.15)_0%,transparent_50%)]"></div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-amber-400 text-sm font-medium">⭐ Rated 4.9/5 by 5000+ Customers</span>
            </div>

            <DynamicLandingHeadline />
            <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Expert technicians at your location within <strong className="text-amber-400">60 minutes</strong>. Fast, reliable, and professional laptop repair with <strong className="text-green-400">90-day warranty</strong>.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={handleWhatsApp}
                className="group flex items-center justify-center gap-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-900 py-4 px-8 rounded-xl shadow-lg shadow-amber-500/25 hover:shadow-xl hover:shadow-amber-500/30 transition-all duration-300 font-bold text-lg mobile-touch-target"
              >
                <WhatsAppIcon className="h-6 w-6 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span className="whitespace-nowrap">Book Now – Free Diagnosis</span>
              </button>
              <button
                onClick={handleCall}
                className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white py-4 px-8 rounded-xl border border-white/20 font-semibold transition-all duration-300"
              >
                <Phone className="h-5 w-5" />
                <span>Call: 9346-583-393</span>
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 mt-8 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-green-500" />
                <span>90-Day Warranty</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-amber-500" />
                <span>Free Diagnosis</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-blue-500" />
                <span>60-Min Arrival</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500" />
                <span>Certified Experts</span>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Decorative Elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-amber-500/20 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl"></div>

              <img
                src={heroImage}
                alt="Professional technician repairing laptop at customer's home in Hyderabad"
                className="rounded-2xl shadow-2xl max-w-full h-auto w-full max-w-lg border border-white/10"
                width={1280}
                height={720}
                fetchpriority="high"
                loading="eager"
                decoding="async"
              />

              {/* Floating Badge */}
              <div className="absolute -bottom-4 -left-4 md:left-4 bg-white rounded-xl shadow-xl p-3 flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">15,000+</p>
                  <p className="text-xs text-slate-500">Repairs Done</p>
                </div>
              </div>

              {/* Rating Badge */}
              <div className="absolute -top-4 -right-4 md:right-4 bg-white rounded-xl shadow-xl p-3 flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                <span className="font-bold text-slate-900">4.9</span>
                <span className="text-xs text-slate-500">(2,847)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Social Proof Bar */}
    <SocialProofBar />

    {/* Trust Badges Section */}
    <section className="py-8 bg-white border-b border-slate-100">
      <div className="container mx-auto px-4 max-w-7xl">
        <TrustBadges />
      </div>
    </section>

    {/* Live Stats Section */}
    <LiveStatsBar />

    {/* NEW: Press Features / As Featured In */}
    <PressFeatures />

    {/* CTA Banners */}
    <section className="py-8 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        <CTABanner useGeoLocation={true} autoFetchOnMobile={true} />
        <div className="mt-4">
          <CTABanner location="Kukatpally, Miyapur, KPHB" />
        </div>
      </div>
    </section>

    {/* How It Works Section */}
    <section className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-14">
          <span className="inline-block text-amber-600 font-semibold text-sm uppercase tracking-wider mb-3">Simple Process</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-4">How It Works</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">Get your laptop repaired in 3 simple steps</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto relative">
          {/* Connection Line */}
          <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400"></div>

          {/* Step 1 */}
          <div className="text-center relative bg-white rounded-2xl p-8 shadow-lg shadow-slate-100 border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="w-20 h-20 bg-gradient-to-br from-amber-400 to-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-amber-500/25 rotate-3 hover:rotate-0 transition-transform">
              <MessageCircle className="h-10 w-10 text-white" />
            </div>
            <span className="inline-block bg-slate-900 text-white text-xs font-bold px-4 py-1.5 rounded-full mb-4">Step 1</span>
            <h3 className="font-bold text-xl text-slate-900 mb-3">Book via WhatsApp</h3>
            <p className="text-slate-600 leading-relaxed">Send us a message describing your laptop issue. We'll respond within 5 minutes.</p>
          </div>

          {/* Step 2 */}
          <div className="text-center relative bg-white rounded-2xl p-8 shadow-lg shadow-slate-100 border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="w-20 h-20 bg-gradient-to-br from-amber-400 to-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-amber-500/25 -rotate-3 hover:rotate-0 transition-transform">
              <Wrench className="h-10 w-10 text-white" />
            </div>
            <span className="inline-block bg-slate-900 text-white text-xs font-bold px-4 py-1.5 rounded-full mb-4">Step 2</span>
            <h3 className="font-bold text-xl text-slate-900 mb-3">Technician Visits You</h3>
            <p className="text-slate-600 leading-relaxed">Our expert technician arrives at your doorstep at your preferred time.</p>
          </div>

          {/* Step 3 */}
          <div className="text-center relative bg-white rounded-2xl p-8 shadow-lg shadow-slate-100 border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/25 rotate-3 hover:rotate-0 transition-transform">
              <CheckCircle className="h-10 w-10 text-white" />
            </div>
            <span className="inline-block bg-slate-900 text-white text-xs font-bold px-4 py-1.5 rounded-full mb-4">Step 3</span>
            <h3 className="font-bold text-xl text-slate-900 mb-3">Laptop Fixed!</h3>
            <p className="text-slate-600 leading-relaxed">Pay only after satisfaction. Get 90-day warranty on all repairs.</p>
          </div>
        </div>

        <div className="text-center mt-12">
          <button
            onClick={handleWhatsApp}
            className="inline-flex items-center gap-3 bg-gradient-to-r from-slate-900 to-slate-800 hover:from-slate-800 hover:to-slate-700 text-white py-4 px-8 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 mobile-touch-target"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Start Booking Now
          </button>
        </div>
      </div>
    </section>

    {/* NEW: Price Comparison Table */}
    <PriceComparison />

    {/* Popular Services Section */}
    <PopularServicesSection />

    {/* Our Services Section */}
    <ServicesSection />

    {/* NEW: Before/After Gallery */}
    <BeforeAfterGallery />

    <ServiceCategories />

    {/* NEW: Video Testimonials */}
    <VideoTestimonials />

    {/* NEW: Corporate Partners */}
    <CorporatePartners />

    {/* NEW: Certifications & Awards */}
    <CertificationsAwards />

    {/* Brands We Service Section */}
    <section className="py-16 md:py-20 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <span className="inline-block text-amber-600 font-semibold text-sm uppercase tracking-wider mb-3">Expertise</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-4">Brands We Service</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">Expert repair for all major laptop brands</p>
        </div>

        <div className="grid grid-cols-4 md:grid-cols-8 gap-4 max-w-5xl mx-auto">
          {brands.map((brand) => (
            brand.link ? (
              <Link
                key={brand.name}
                to={brand.link}
                className="flex flex-col items-center justify-center p-5 bg-white rounded-xl hover:bg-amber-50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group border border-slate-100"
              >
                <span className="text-3xl mb-2 group-hover:scale-110 transition-transform">{brand.logo}</span>
                <span className="text-xs font-semibold text-slate-700 group-hover:text-amber-600">{brand.name}</span>
              </Link>
            ) : (
              <div
                key={brand.name}
                className="flex flex-col items-center justify-center p-5 bg-white rounded-xl hover:bg-slate-100 transition-all duration-300 border border-slate-100"
              >
                <span className="text-3xl mb-2">{brand.logo}</span>
                <span className="text-xs font-semibold text-slate-700">{brand.name}</span>
              </div>
            )
          ))}
        </div>
      </div>
    </section>

    {/* Why Choose Us Section */}
    <section className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-14">
          <span className="inline-block text-amber-600 font-semibold text-sm uppercase tracking-wider mb-3">Why Us</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mb-4">Why Choose Us</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="group text-center p-8 bg-gradient-to-br from-slate-50 to-white rounded-2xl border border-slate-100 hover:shadow-xl hover:border-amber-200 transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-amber-500/20 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-8 h-8 text-white">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-bold text-xl text-slate-900 mb-3">Quick Service</h3>
            <p className="text-slate-600 leading-relaxed">Most laptop repairs completed within 24-48 hours with doorstep service</p>
          </div>

          <div className="group text-center p-8 bg-gradient-to-br from-slate-50 to-white rounded-2xl border border-slate-100 hover:shadow-xl hover:border-amber-200 transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/20 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-8 h-8 text-white">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="font-bold text-xl text-slate-900 mb-3">90-Day Warranty</h3>
            <p className="text-slate-600 leading-relaxed">All our repairs come with a 90-day warranty on parts and service</p>
          </div>

          <div className="group text-center p-8 bg-gradient-to-br from-slate-50 to-white rounded-2xl border border-slate-100 hover:shadow-xl hover:border-amber-200 transition-all duration-300">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-8 h-8 text-white">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="font-bold text-xl text-slate-900 mb-3">Expert Technicians</h3>
            <p className="text-slate-600 leading-relaxed">Skilled professionals with at least 12+ years of experience in laptop repairs</p>
          </div>
        </div>
      </div>
    </section>

    {/* NEW: Team Showcase */}
    <TeamShowcase />

    {/* Stats Counter Section */}
    <StatsCounter />

    {/* NEW: Service Area Map */}
    <ServiceAreaMap />

    {/* Guarantee Section */}
    <section className="py-12 md:py-16 bg-white overflow-hidden">
      <div className="container mx-auto px-4 max-w-5xl">
        <GuaranteeBadge />
      </div>
    </section>

    {/* Testimonials Section */}
    <TestimonialsSection />

    {/* FAQ Section */}
    <section className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        <FAQ />
      </div>
    </section>

    {/* NEW: Callback Request Form */}
    <CallbackForm />

    {/* Bottom CTA Section */}
    <section className="py-20 md:py-28 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden relative">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(251,191,36,0.1)_0%,transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(59,130,246,0.1)_0%,transparent_50%)]"></div>
      </div>

      <div className="container mx-auto px-4 text-center max-w-4xl relative z-10">
        <span className="inline-block text-amber-400 font-semibold text-sm uppercase tracking-wider mb-4">Get Started Today</span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight">Ready to Fix Your Laptop?</h2>
        <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          Get expert doorstep repair service in Hyderabad. Book now and get your laptop fixed within 24-48 hours!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto">
          <button
            onClick={handleWhatsApp}
            className="group flex items-center justify-center gap-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-900 py-4 px-10 rounded-xl shadow-lg shadow-amber-500/25 hover:shadow-xl hover:shadow-amber-500/30 transition-all duration-300 font-bold text-lg mobile-touch-target"
          >
            <WhatsAppIcon className="h-6 w-6 flex-shrink-0 group-hover:scale-110 transition-transform" />
            <span className="whitespace-nowrap">Book Now – Hyderabad</span>
          </button>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-6 mt-10 text-sm text-slate-400">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <span>Free Doorstep Service</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <span>90-Day Warranty</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <span>Expert Technicians</span>
          </div>
        </div>

        {/* Security Badges */}
        <div className="mt-10 pt-8 border-t border-slate-700">
          <SecurityBadges />
        </div>
      </div>
    </section>

    {/* Exit Intent Popup */}
    <ExitIntentPopup />

    {/* Limited Offer Banner */}
    <LimitedOfferBanner />

    {/* NEW: Floating WhatsApp Button */}
    <div className="hidden md:block">
      <FloatingWhatsApp />
    </div>

    {/* NEW: First Time Customer Offer */}
    <FirstTimeOffer />

    <StickyMobileCTA onBookNow={() => setIsWizardOpen(true)} />

    <BookingWizardModal
      isOpen={isWizardOpen}
      onClose={() => setIsWizardOpen(false)}
    />
  </div>;
};
export default Index;
