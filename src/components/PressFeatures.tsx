import { Star } from "lucide-react";

const PressFeatures = () => {
  const pressLogos = [
    { name: "Times of India", abbrev: "TOI" },
    { name: "Economic Times", abbrev: "ET" },
    { name: "YourStory", abbrev: "YS" },
    { name: "Inc42", abbrev: "Inc42" },
    { name: "Business Standard", abbrev: "BS" },
    { name: "Startup India", abbrev: "SI" },
  ];

  return (
    <section className="py-8 bg-slate-50 border-y border-slate-200">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
          <div className="flex items-center gap-2 text-slate-600">
            <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
            <span className="text-sm font-medium whitespace-nowrap">As Featured In</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {pressLogos.map((logo, index) => (
              <div
                key={index}
                className="flex items-center justify-center px-4 py-2 bg-white rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
              >
                <span className="text-lg font-bold text-slate-700">{logo.abbrev}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="text-center text-sm text-slate-500 mt-4">
          Trusted by <span className="font-semibold text-slate-700">5,000+</span> customers across Hyderabad
        </p>
      </div>
    </section>
  );
};

export default PressFeatures;
