import { useState, useEffect } from "react";
import { Clock, Zap, Users } from "lucide-react";

const UrgencyBanner = () => {
  const [slotsLeft, setSlotsLeft] = useState(7);
  const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59 };
        }
        return prev;
      });
    }, 60000);

    // Randomly decrease slots
    const slotTimer = setInterval(() => {
      if (Math.random() > 0.7 && slotsLeft > 2) {
        setSlotsLeft((prev) => prev - 1);
      }
    }, 30000);

    return () => {
      clearInterval(timer);
      clearInterval(slotTimer);
    };
  }, [slotsLeft]);

  return (
    <div className="bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-slate-900">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 py-2.5 text-sm font-medium">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4" />
            <span>🔥 Limited Time: <strong>FREE Diagnosis</strong> Today Only!</span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-amber-700/30"></div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>Offer ends in <strong>{timeLeft.hours}h {timeLeft.minutes}m</strong></span>
            </div>
            <div className="flex items-center gap-1.5 bg-red-600 text-white px-2 py-0.5 rounded-full text-xs font-bold animate-pulse">
              <Users className="w-3 h-3" />
              <span>Only {slotsLeft} slots left today!</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UrgencyBanner;
