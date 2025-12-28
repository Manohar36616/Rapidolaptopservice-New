
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import Logo from "./Logo";
import WhatsAppIcon from "./WhatsAppIcon";
import { useAuth } from "@/context/AuthContext";
import { Link } from "react-router-dom";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { hasRole } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      // ... same logic ...
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleCall = () => {
    window.location.href = "tel:+919346583393";
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent("Hi, I need laptop repair services in Hyderabad.");
    window.open(`https://wa.me/919346583393?text=${message}`, '_blank');
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
      ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-slate-900/5 py-2' : 'bg-white py-4'}`}
    >
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="flex items-center justify-between">
          <div className="flex-shrink-0">
            <Logo />
          </div>

          <div className="hidden lg:flex items-center space-x-4">
            {/* Admin Link (Desktop) */}
            {hasRole('admin') && (
              <Link to="/admin">
                <Button variant="outline" className="text-slate-600 border-slate-200 hover:bg-slate-100 flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Admin Portal
                </Button>
              </Link>
            )}

            <Button
              onClick={handleCall}
              variant="ghost"
              size="sm"
              className="flex items-center gap-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 rounded-lg"
            >
              <Phone className="h-4 w-4" />
              <span className="text-sm font-medium">+91 93465 83393</span>
            </Button>

            <Button
              onClick={handleWhatsApp}
              size="lg"
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-900 shadow-lg shadow-amber-500/20 hover:shadow-xl hover:shadow-amber-500/30 transition-all duration-300 font-bold flex items-center gap-2 rounded-xl"
            >
              <WhatsAppIcon size={18} />
              Book Now – Hyderabad
            </Button>
          </div>

          <div className="lg:hidden flex items-center gap-2">
            {/* Admin Link (Mobile) */}
            {hasRole('admin') && (
              <Link to="/admin">
                <Button variant="ghost" size="sm" className="text-slate-600">
                  <FileText className="h-4 w-4" />
                </Button>
              </Link>
            )}

            <Button
              onClick={handleCall}
              variant="ghost"
              size="sm"
              className="text-slate-600 hover:bg-slate-100 hover:text-slate-900 rounded-lg"
            >
              <Phone className="h-4 w-4" />
            </Button>

            <Button
              onClick={handleWhatsApp}
              size="sm"
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-900 font-bold flex items-center gap-1.5 rounded-lg shadow-md"
            >
              <WhatsAppIcon size={14} />
              <span className="text-xs">Book Now</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
