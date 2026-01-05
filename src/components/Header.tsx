import { useState, useEffect } from "react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Phone, FileText, LogOut, User, LayoutDashboard, Settings, Mail, Calendar } from "lucide-react";
import Logo from "./Logo";
import WhatsAppIcon from "./WhatsAppIcon";
import { useAuth } from "@/context/AuthContext";
import { Link, useLocation } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { user, hasRole, signOut } = useAuth();
  const location = useLocation();

  // Don't render global header on Admin or Partner Portals
  if (location.pathname.startsWith('/admin') || location.pathname.startsWith('/partner')) return null;

  useEffect(() => {
    const handleScroll = () => {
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
            {/* Client/Customer Link (Desktop) - Replaced by Dashboard logic above */}

            {/* Admin Link (Desktop) */}
            {hasRole('admin') && (
              <Link to="/admin">
                <Button variant="outline" className="text-slate-600 border-slate-200 hover:bg-slate-100 flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Admin Portal
                </Button>
              </Link>
            )}

            {/* Partner Link (Desktop) */}
            {hasRole('technician') && (
              <Link to="/partner">
                <Button variant="outline" className="text-slate-600 border-slate-200 hover:bg-slate-100 flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  Partner Portal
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
              Book Now
            </Button>

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                    <Avatar className="h-10 w-10 border border-slate-200">
                      <AvatarImage src={user.user_metadata?.avatar_url} alt={user.user_metadata?.full_name || "User"} />
                      <AvatarFallback className="bg-slate-100 text-slate-600 font-bold">
                        {(user.user_metadata?.full_name || user.email || "U").charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user.user_metadata?.full_name || "LaptopCare User"}</p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {user.email || user.phone}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/" className="cursor-pointer">
                      <LayoutDashboard className="mr-2 h-4 w-4" />
                      <span>Home</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setIsProfileOpen(true)} className="cursor-pointer">
                    <User className="mr-2 h-4 w-4" />
                    <span>My Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/customer" className="cursor-pointer">
                      <User className="mr-2 h-4 w-4" />
                      <span>My Bookings</span>
                    </Link>
                  </DropdownMenuItem>
                  {hasRole('technician') && (
                    <DropdownMenuItem asChild>
                      <Link to="/partner" className="cursor-pointer">
                        <FileText className="mr-2 h-4 w-4" />
                        <span>Partner Portal</span>
                      </Link>
                    </DropdownMenuItem>
                  )}
                  {hasRole('admin') && (
                    <DropdownMenuItem asChild>
                      <Link to="/admin" className="cursor-pointer">
                        <FileText className="mr-2 h-4 w-4" />
                        <span>Admin Portal</span>
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => signOut()} className="text-red-600 cursor-pointer focus:text-red-600">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link to="/login">
                <Button variant="ghost" size="sm" className="text-slate-600 hover:bg-slate-100 hover:text-slate-900 font-medium">
                  Sign In
                </Button>
              </Link>
            )}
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

            {/* Partner Link (Mobile) */}
            {hasRole('technician') && (
              <Link to="/partner">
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
              <span className="text-xs">Book</span>
            </Button>

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full overflow-hidden h-8 w-8 border border-slate-200">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.user_metadata?.avatar_url} />
                      <AvatarFallback className="bg-slate-100 text-[10px] font-bold">
                        {(user.user_metadata?.full_name || user.email || "U").charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user.user_metadata?.full_name || "User"}</p>
                      <p className="text-xs leading-none text-muted-foreground truncate max-w-[180px]">
                        {user.email || user.phone}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/customer" className="flex items-center">
                      <LayoutDashboard className="mr-2 h-4 w-4" /> My Bookings
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => signOut()} className="text-red-600">
                    <LogOut className="mr-2 h-4 w-4" /> Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link to="/login">
                <Button variant="ghost" size="sm" className="text-slate-600">
                  <User className="h-4 w-4" />
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Profile Dialog */}
      <Dialog open={isProfileOpen} onOpenChange={setIsProfileOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>My Profile</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center py-4 space-y-4">
            <Avatar className="h-24 w-24 border-2 border-slate-100">
              <AvatarImage src={user?.user_metadata?.avatar_url} />
              <AvatarFallback className="bg-slate-100 text-2xl font-bold text-slate-600">
                {(user?.user_metadata?.full_name || user?.email || "U").charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="text-center space-y-1">
              <h3 className="font-bold text-xl text-slate-900">{user?.user_metadata?.full_name || "User"}</h3>
              <p className="text-sm text-slate-500 font-medium bg-slate-100 px-3 py-1 rounded-full inline-block">
                Member since {user?.created_at ? format(new Date(user.created_at), 'MMMM yyyy') : 'Recently'}
              </p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-xs font-bold text-slate-400 uppercase">Email Address</Label>
              <div className="flex items-center gap-3 p-3 border rounded-xl bg-slate-50 text-slate-700 font-medium">
                <Mail className="w-4 h-4 text-slate-400" />
                {user?.email || "Not linked"}
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold text-slate-400 uppercase">Phone Number</Label>
              <div className="flex items-center gap-3 p-3 border rounded-xl bg-slate-50 text-slate-700 font-medium">
                <Phone className="w-4 h-4 text-slate-400" />
                {user?.phone || user?.user_metadata?.phone || "Not linked"}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </header>
  );
};

export default Header;
