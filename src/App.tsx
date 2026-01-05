
import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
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
const PartnerPanel = lazy(() => import("@/pages/PartnerPanel"));
const AdminDashboard = lazy(() => import("@/pages/AdminDashboard"));
const AuthPage = lazy(() => import("@/pages/AuthPage"));
// ... (omitting lines for brevity in match, but ensures context)

// ...

// Removed misplaced route

const DellLaptopService = lazy(() => import("@/pages/DellLaptopService"));
const HPLaptopService = lazy(() => import("@/pages/HPLaptopService"));
const LenovoLaptopService = lazy(() => import("@/pages/LenovoLaptopService"));
const AsusLaptopService = lazy(() => import("@/pages/AsusLaptopService"));
const MacBookService = lazy(() => import("@/pages/MacBookService"));
const SubmitReviewPage = lazy(() => import("@/pages/SubmitReviewPage"));
const OrdersPage = lazy(() => import("@/pages/OrdersPage"));
const BrandLandingPage = lazy(() => import("@/pages/BrandLandingPage"));
const CustomerDashboard = lazy(() => import("@/pages/dashboard/CustomerDashboard"));
const AdminPortal = lazy(() => import("@/pages/dashboard/AdminPortal"));

// Hyper-local landing pages for Ameenpur/Chandanagar focus
const LaptopRepairAmeenpur = lazy(() => import("@/pages/LaptopRepairAmeenpur"));
const LaptopRepairChandanagar = lazy(() => import("@/pages/LaptopRepairChandanagar"));
const LaptopRepairPatancheru = lazy(() => import("@/pages/LaptopRepairPatancheru"));
const LaptopRepairMiyapur = lazy(() => import("@/pages/LaptopRepairMiyapur"));
const LaptopRepairNizampet = lazy(() => import("@/pages/LaptopRepairNizampet"));
const LaptopRepairBachupally = lazy(() => import("@/pages/LaptopRepairBachupally"));
const LaptopRepairLingampally = lazy(() => import("@/pages/LaptopRepairLingampally"));

// Admin Pages
const AdminOverviewPage = lazy(() => import("@/pages/admin/AdminOverviewPage"));
const AdminKanbanPage = lazy(() => import("@/pages/admin/AdminKanbanPage"));
const AdminBookingsPage = lazy(() => import("@/pages/admin/AdminBookingsPage"));
const AdminTechsPage = lazy(() => import("@/pages/admin/AdminTechsPage"));
const AdminRatesPage = lazy(() => import("@/pages/admin/AdminRatesPage"));
const AdminSettingsPage = lazy(() => import("@/pages/admin/AdminSettingsPage"));
const AdminFinancePage = lazy(() => import("@/pages/admin/AdminFinancePage"));
const AdminCustomersPage = lazy(() => import("@/pages/admin/AdminCustomersPage"));
const AdminMarketingPage = lazy(() => import("@/pages/admin/AdminMarketingPage"));
const AdminInventoryPage = lazy(() => import("@/pages/admin/AdminInventoryPage"));
const AdminStaffPage = lazy(() => import("@/pages/admin/AdminStaffPage"));
const PartnerLoginPage = lazy(() => import("@/pages/PartnerLoginPage"));
const AdminLoginPage = lazy(() => import("@/pages/AdminLoginPage"));


const queryClient = new QueryClient();

function AppContent() {
  // Initialize Google Ads tracking
  useGoogleAds();
  const portalPaths = ['/customer', '/admin', '/partner'];
  const location = useLocation();
  const isPortal = portalPaths.some(path => location.pathname.startsWith(path)) ||
    location.pathname.startsWith('/partner/login') ||
    location.pathname.startsWith('/admin/login');

  return (
    <div className="min-h-screen bg-background font-sans antialiased flex flex-col">
      <Header />
      <main className="flex-grow">
        <Suspense fallback={<SplashScreen />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/category/:categoryId" element={<CategoryPage />} />
            <Route path="/login" element={<AuthPage />} />
            <Route path="/cart" element={
              <ProtectedRoute>
                <CartPage />
              </ProtectedRoute>
            } />
            <Route path="/book" element={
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
            <Route path="/admin" element={
              <ProtectedRoute requireRole="admin" redirectPath="/admin/login">
                <AdminPortal />
              </ProtectedRoute>
            }>
              <Route index element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="dashboard" element={<AdminOverviewPage />} />
              <Route path="kanban" element={<AdminKanbanPage />} />
              <Route path="new-bookings" element={<AdminBookingsPage onlyUnassigned />} />
              <Route path="bookings" element={<AdminBookingsPage />} />
              <Route path="finance" element={<AdminFinancePage />} />
              <Route path="customers" element={<AdminCustomersPage />} />
              <Route path="marketing" element={<AdminMarketingPage />} />
              <Route path="inventory" element={<AdminInventoryPage />} />
              <Route path="technicians" element={<AdminTechsPage />} />
              <Route path="rates" element={<AdminRatesPage />} />
              <Route path="staff" element={<AdminStaffPage />} />
              <Route path="settings" element={<AdminSettingsPage />} />
            </Route>
            <Route path="/customer" element={
              <ProtectedRoute>
                <CustomerDashboard />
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

            <Route path="/partner" element={
              <ProtectedRoute requireRole="technician" redirectPath="/partner/login">
                <PartnerPanel />
              </ProtectedRoute>
            } />
            <Route path="/partner/login" element={<PartnerLoginPage />} />
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      {!isPortal && <Footer />}
      {!isPortal && <WhatsAppIcon />}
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
