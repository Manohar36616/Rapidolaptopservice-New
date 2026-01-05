
import { useEffect, Suspense } from "react";
import { Link } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { laptopServices } from "@/data/services";
import EnhancedBookingFlow from "@/components/EnhancedBookingFlow";
import SmartRecommendations from "@/components/SmartRecommendations";
import TrustIndicators from "@/components/TrustIndicators";
import MobileEnhancements from "@/components/MobileEnhancements";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/Breadcrumb";
import { ServiceCardSkeleton } from "@/components/ui/skeleton";

const BookingPage = () => {
  const { items } = useCart();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-12">
      <SEO
        title="Book Laptop Repair Service - Enhanced Booking Experience"
        description="Complete your laptop repair booking with our enhanced flow. Select professionals, choose time slots, and enjoy seamless service."
        keywords="book laptop repair, professional technicians, time slot booking, Hyderabad"
      />

      <div className="container mx-auto px-4">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Services', href: '/services' },
            { label: 'Book Service', href: '/booking' }
          ]}
          className="mb-6"
        />

        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Complete Your Booking</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Enhanced booking experience with professional selection and flexible scheduling
          </p>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-12">
            <h2 className="text-xl font-medium mb-4">No services in cart</h2>
            <p className="text-gray-600 mb-6">Add some services to start booking</p>
            <a href="/services" className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
              Browse Services
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Booking Flow */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
                <div className="bg-slate-900 p-6 text-white text-center">
                  <h2 className="text-xl font-bold">Standard 4-Step Booking</h2>
                  <p className="text-slate-400 text-sm">Issue → Brand → Slot → Details</p>
                </div>
                <div className="p-0">
                  <Link to="/" className="block p-12 text-center text-blue-600 font-bold hover:underline">
                    Click here to open the Booking Wizard on the Home Page
                  </Link>
                </div>
              </div>
            </div>

            {/* Sidebar with Trust Indicators and Recommendations */}
            <div className="lg:col-span-1 space-y-6">
              <TrustIndicators />

              <Suspense fallback={
                <div className="space-y-4">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <ServiceCardSkeleton key={i} />
                  ))}
                </div>
              }>
                <SmartRecommendations
                  currentServices={items}
                  allServices={laptopServices}
                />
              </Suspense>
            </div>
          </div>
        )}

        {/* Mobile Enhancements for Touch Devices */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4 md:hidden">Explore More Services</h2>
          <Suspense fallback={<ServiceCardSkeleton />}>
            <MobileEnhancements services={laptopServices.slice(0, 6)} />
          </Suspense>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
