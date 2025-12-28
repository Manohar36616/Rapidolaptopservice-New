
import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "@/context/CartContext";
import { GeolocationProvider } from "@/context/GeolocationContext";
import { AuthProvider } from "@/context/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { HelmetProvider } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import SplashScreen from "@/components/SplashScreen";
import ErrorBoundary from "@/components/ErrorBoundary";
import { useGoogleAds } from "@/hooks/useGoogleAds";

// Lazy load pages for better performance
const Index = lazy(() => import("@/pages/Index"));
const ServicesPage = lazy(() => import("@/pages/ServicesPage"));
const CategoryPage = lazy(() => import("@/pages/CategoryPage"));
const CartPage = lazy(() => import("@/pages/CartPage"));
const BookingPage = lazy(() => import("@/pages/BookingPage"));
const NotFound = lazy(() => import("@/pages/NotFound"));
const GoogleAdsLandingPage = lazy(() => import("@/components/GoogleAdsLandingPage"));
const LaptopServiceNearMe = lazy(() => import("@/pages/LaptopServiceNearMe"));
const LaptopRepairNearMe = lazy(() => import("@/pages/LaptopRepairNearMe"));
const LaptopServiceCenterNearMe = lazy(() => import("@/pages/LaptopServiceCenterNearMe"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const TechnicianPortal = lazy(() => import("@/pages/TechnicianPortal"));
const AdminDashboard = lazy(() => import("@/pages/AdminDashboard"));
const AuthPage = lazy(() => import("@/pages/AuthPage"));
const DellLaptopService = lazy(() => import("@/pages/DellLaptopService"));
const HPLaptopService = lazy(() => import("@/pages/HPLaptopService"));
const LenovoLaptopService = lazy(() => import("@/pages/LenovoLaptopService"));
const AsusLaptopService = lazy(() => import("@/pages/AsusLaptopService"));
const MacBookService = lazy(() => import("@/pages/MacBookService"));
const SubmitReviewPage = lazy(() => import("@/pages/SubmitReviewPage"));
const OrdersPage = lazy(() => import("@/pages/OrdersPage"));
const BrandLandingPage = lazy(() => import("@/pages/BrandLandingPage"));

// Hyper-local landing pages for Ameenpur/Chandanagar focus
const LaptopRepairAmeenpur = lazy(() => import("@/pages/LaptopRepairAmeenpur"));
const LaptopRepairChandanagar = lazy(() => import("@/pages/LaptopRepairChandanagar"));
const LaptopRepairPatancheru = lazy(() => import("@/pages/LaptopRepairPatancheru"));
const LaptopRepairMiyapur = lazy(() => import("@/pages/LaptopRepairMiyapur"));
const LaptopRepairNizampet = lazy(() => import("@/pages/LaptopRepairNizampet"));
const LaptopRepairBachupally = lazy(() => import("@/pages/LaptopRepairBachupally"));
const LaptopRepairLingampally = lazy(() => import("@/pages/LaptopRepairLingampally"));

const queryClient = new QueryClient();

function AppContent() {
  // Initialize Google Ads tracking
  useGoogleAds();

  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <Header />
      <main>
        <Suspense fallback={<SplashScreen />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/category/:categoryId" element={<CategoryPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/cart" element={
              <ProtectedRoute>
                <CartPage />
              </ProtectedRoute>
            } />
            <Route path="/booking" element={
              <ProtectedRoute>
                <BookingPage />
              </ProtectedRoute>
            } />
            <Route path="/ads-landing" element={<GoogleAdsLandingPage />} />
            <Route path="/laptop-service-near-me" element={<LaptopServiceNearMe />} />
            <Route path="/laptop-repair-near-me" element={<LaptopRepairNearMe />} />
            <Route path="/laptop-service-center-near-me" element={<LaptopServiceCenterNearMe />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/dell-laptop-service" element={<DellLaptopService />} />
            <Route path="/hp-laptop-service" element={<HPLaptopService />} />
            <Route path="/lenovo-laptop-service" element={<LenovoLaptopService />} />
            <Route path="/asus-laptop-service" element={<AsusLaptopService />} />
            <Route path="/macbook-service" element={<MacBookService />} />
            <Route path="/submit-review" element={<SubmitReviewPage />} />
            <Route path="/orders" element={
              <ProtectedRoute>
                <OrdersPage />
              </ProtectedRoute>
            } />

            {/* Dynamic Brand Landing Page */}
            <Route path="/repair/:brand" element={<BrandLandingPage />} />

            {/* Hyper-local landing pages for Google Ads */}
            <Route path="/laptop-repair-ameenpur" element={<LaptopRepairAmeenpur />} />
            <Route path="/laptop-repair-chandanagar" element={<LaptopRepairChandanagar />} />
            <Route path="/laptop-repair-patancheru" element={<LaptopRepairPatancheru />} />
            <Route path="/laptop-repair-miyapur" element={<LaptopRepairMiyapur />} />
            <Route path="/laptop-repair-nizampet" element={<LaptopRepairNizampet />} />
            <Route path="/laptop-repair-bachupally" element={<LaptopRepairBachupally />} />
            <Route path="/laptop-repair-lingampally" element={<LaptopRepairLingampally />} />

            <Route path="/technician" element={
              <ProtectedRoute requireRole="technician">
                <TechnicianPortal />
              </ProtectedRoute>
            } />
            <Route path="/admin" element={
              <ProtectedRoute requireRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            } />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <WhatsAppIcon />
      <Toaster />
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <QueryClientProvider client={queryClient}>
          <GeolocationProvider>
            <CartProvider>
              <TooltipProvider>
                <BrowserRouter>
                  <AuthProvider>
                    <AppContent />
                  </AuthProvider>
                </BrowserRouter>
              </TooltipProvider>
            </CartProvider>
          </GeolocationProvider>
        </QueryClientProvider>
      </HelmetProvider>
    </ErrorBoundary>
  );
}

export default App;
