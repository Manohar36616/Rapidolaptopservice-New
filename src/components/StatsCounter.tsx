import { useState, useEffect, useRef } from "react";
import { Users, Wrench, Star, Clock } from "lucide-react";

interface StatItemProps {
  icon: React.ElementType;
  value: number;
  suffix: string;
  label: string;
  color: string;
}

const StatItem = ({ icon: Icon, value, suffix, label, color }: StatItemProps) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 2000;
          const steps = 60;
          const increment = value / steps;
          let current = 0;

          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <div ref={ref} className="text-center group">
      <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
        <Icon className="w-7 h-7 text-white" />
      </div>
      <div className="text-3xl md:text-4xl font-bold text-slate-900 mb-1">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-slate-600 font-medium">{label}</div>
    </div>
  );
};

const StatsCounter = () => {
  const stats = [
    { icon: Users, value: 5000, suffix: "+", label: "Happy Customers", color: "bg-gradient-to-br from-blue-500 to-blue-600" },
    { icon: Wrench, value: 15000, suffix: "+", label: "Repairs Completed", color: "bg-gradient-to-br from-amber-500 to-amber-600" },
    { icon: Star, value: 4.9, suffix: "", label: "Average Rating", color: "bg-gradient-to-br from-yellow-500 to-yellow-600" },
    { icon: Clock, value: 45, suffix: " min", label: "Avg. Response Time", color: "bg-gradient-to-br from-green-500 to-green-600" },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-slate-50 to-slate-100 overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <StatItem key={index} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;
