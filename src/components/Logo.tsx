import React from "react";
import { Link } from "react-router-dom";

interface LogoProps {
  className?: string;
  variant?: "default" | "white";
  disableLink?: boolean;
  to?: string;
}

const Logo = ({ className, variant = "default", disableLink = false, to = "/" }: LogoProps) => {
  const textColor = variant === "white" ? "text-white" : "text-slate-800";
  const subtextColor = variant === "white" ? "text-slate-200" : "text-slate-600";

  const content = (
    <>
      {/* Logo Icon - Yellow box with RL */}
      <div className="flex flex-col items-center justify-center bg-gradient-to-br from-amber-400 to-amber-500 rounded-lg px-2.5 py-1.5 shadow-md">
        <span className="text-amber-900 font-extrabold text-base leading-none tracking-tight">RL</span>
        <span className="text-amber-800 text-[7px] font-medium leading-none mt-0.5">service</span>
      </div>
      {/* Logo Text - "Service" is now prominent */}
      <div className="flex flex-col leading-tight">
        <div className="flex items-baseline gap-0">
          <span className={`font-bold text-lg md:text-xl ${textColor} tracking-tight`}>Rapido</span>
          <span className="font-bold text-lg md:text-xl text-amber-500 tracking-tight">Laptop</span>
        </div>
        <span className={`text-sm md:text-base font-semibold ${subtextColor} -mt-0.5 tracking-wide`}>Service</span>
      </div>
    </>
  );

  if (disableLink) {
    return (
      <div className={`flex items-center gap-2.5 cursor-default ${className || ""}`}>
        {content}
      </div>
    );
  }

  return (
    <Link to={to} className={`flex items-center gap-2.5 ${className || ""}`}>
      {content}
    </Link>
  );
};

export default Logo;
