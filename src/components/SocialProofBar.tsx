import { useState, useEffect } from "react";
import { Star, Users, MapPin, CheckCircle } from "lucide-react";

const SocialProofBar = () => {
  const [currentBooking, setCurrentBooking] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  // Prioritize Ameenpur and Chandanagar areas for social proof
  const recentBookings = [
    { name: "Venkat", service: "Screen Replacement", location: "Ameenpur", time: "3 min ago" },
    { name: "Priya", service: "Battery Replacement", location: "Chandanagar", time: "8 min ago" },
    { name: "Raju", service: "Keyboard Repair", location: "Patancheru", time: "12 min ago" },
    { name: "Lakshmi", service: "Virus Removal", location: "Ameenpur", time: "18 min ago" },
    { name: "Suresh", service: "Motherboard Repair", location: "Miyapur", time: "22 min ago" },
    { name: "Anitha", service: "Software Installation", location: "Chandanagar", time: "28 min ago" },
    { name: "Krishna", service: "Screen Replacement", location: "Nizampet", time: "35 min ago" },
    { name: "Padma", service: "Battery Replacement", location: "Bachupally", time: "42 min ago" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentBooking((prev) => (prev + 1) % recentBookings.length);
        setIsVisible(true);
      }, 500);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const booking = recentBookings[currentBooking];

  return (
    <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-y border-green-100">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-between py-3 gap-3">
          {/* Live Booking Notification */}
          <div
            className={`flex items-center gap-3 transition-all duration-500 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
            }`}
          >
            <div className="relative">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <div className="absolute inset-0 w-2 h-2 bg-green-500 rounded-full animate-ping"></div>
            </div>
            <span className="text-sm text-slate-700">
              <strong className="text-slate-900">{booking.name}</strong> just booked{" "}
              <strong className="text-amber-600">{booking.service}</strong> in{" "}
              <span className="text-slate-600">{booking.location}</span>
              <span className="text-slate-400 ml-2">{booking.time}</span>
            </span>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span className="font-semibold text-slate-900">4.9</span>
              <span className="text-slate-500">(2,847 reviews)</span>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <Users className="w-4 h-4 text-green-600" />
              <span className="text-slate-600">
                <strong className="text-slate-900">47</strong> technicians available
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialProofBar;
