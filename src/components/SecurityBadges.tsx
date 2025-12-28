import { Shield, Lock, CreditCard, Award, BadgeCheck, FileCheck } from "lucide-react";

const SecurityBadges = () => {
  const badges = [
    { icon: Lock, label: "SSL Secured" },
    { icon: Shield, label: "Verified Business" },
    { icon: CreditCard, label: "Secure Payments" },
    { icon: BadgeCheck, label: "Certified Techs" },
    { icon: FileCheck, label: "Insured Service" },
    { icon: Award, label: "ISO Certified" },
  ];

  return (
    <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
      {badges.map((badge, index) => (
        <div
          key={index}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-700 transition-colors"
        >
          <badge.icon className="w-4 h-4 md:w-5 md:h-5" />
          <span className="text-xs md:text-sm font-medium">{badge.label}</span>
        </div>
      ))}
    </div>
  );
};

export default SecurityBadges;
