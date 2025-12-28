import { Shield, Award, Clock, Headphones, BadgeCheck, Lock, CreditCard, Zap } from "lucide-react";

const TrustBadges = () => {
  const badges = [
    { icon: Shield, label: "100% Secure", sublabel: "Verified Technicians" },
    { icon: BadgeCheck, label: "90-Day Warranty", sublabel: "On All Repairs" },
    { icon: Clock, label: "60 Min Arrival", sublabel: "Doorstep Service" },
    { icon: CreditCard, label: "Pay After Fix", sublabel: "No Advance" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
      {badges.map((badge, index) => (
        <div
          key={index}
          className="flex items-center gap-3 bg-white/80 backdrop-blur-sm rounded-xl px-4 py-3 border border-slate-200 shadow-sm hover:shadow-md hover:border-amber-300 transition-all duration-300"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-500 rounded-lg flex items-center justify-center flex-shrink-0">
            <badge.icon className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-semibold text-slate-900 text-sm">{badge.label}</p>
            <p className="text-xs text-slate-500">{badge.sublabel}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TrustBadges;
