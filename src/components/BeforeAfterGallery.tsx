import { useState } from "react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

import dellScreenBefore from "@/assets/gallery/dell-screen-before.png";
import dellScreenAfter from "@/assets/gallery/dell-screen-after.png";
import hpHingeBefore from "@/assets/gallery/hp-hinge-before.png";
import hpHingeAfter from "@/assets/gallery/hp-hinge-after.png";
import macKeysBefore from "@/assets/gallery/macbook-keys-before.png";
import macKeysAfter from "@/assets/gallery/macbook-keys-after.png";

const BeforeAfterGallery = ({ filterBrand }: { filterBrand?: string }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const allRepairs = [
    {
      title: "Screen Replacement",
      description: "Shattered screen restored to 100% original quality",
      beforeLabel: "Cracked Display",
      afterLabel: "Original Quality",
      brand: "Dell XPS",
      beforeImg: dellScreenBefore,
      afterImg: dellScreenAfter
    },
    {
      title: "Hinge Fabrication",
      description: "Broken hinges fixed with component-level fabrication",
      beforeLabel: "Broken Hinge",
      afterLabel: "Strong & Smooth",
      brand: "HP Pavilion",
      beforeImg: hpHingeBefore,
      afterImg: hpHingeAfter
    },
    {
      title: "Keyboard Replacement",
      description: "Sticky/non-working keys replaced with new top case",
      beforeLabel: "Water Damage",
      afterLabel: "Typing Perfect",
      brand: "MacBook Pro",
      beforeImg: macKeysBefore,
      afterImg: macKeysAfter
    },
  ];

  // Filter logic: if filterBrand is present, strict match first word or substring??
  // Let's do a simple check. If "Dell" is passed, we show "Dell XPS".
  // Note: For a real app, strict tagging is better.

  const repairs = filterBrand
    ? allRepairs.filter(r => r.brand.toLowerCase().includes(filterBrand.toLowerCase()))
    : allRepairs;

  // Safety check to avoid empty array if no matches
  const displayRepairs = repairs.length > 0 ? repairs : allRepairs;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % displayRepairs.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + displayRepairs.length) % displayRepairs.length);
  };

  return (
    <section className="py-16 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-400 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            Real {filterBrand} Repair Results
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Before &amp; After Gallery
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            See the quality of our work. {filterBrand ? `Specialized ${filterBrand} repairs.` : "Every repair is done with precision and genuine parts."}
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Note: using displayRepairs array now */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Before Card */}
            <div className="bg-red-950/30 rounded-2xl p-6 border border-red-900/50">
              <div className="flex items-center justify-between mb-4">
                <span className="text-red-400 font-semibold text-sm uppercase tracking-wider">Before</span>
                <span className="text-slate-500 text-sm">{displayRepairs[currentIndex].brand}</span>
              </div>
              <div className="aspect-video bg-slate-800 rounded-xl overflow-hidden mb-4 border border-slate-700 relative">
                <img
                  src={displayRepairs[currentIndex].beforeImg}
                  alt="Laptop Before Repair"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-red-200 border border-red-500/30">
                  {displayRepairs[currentIndex].beforeLabel}
                </div>
              </div>
              <p className="text-slate-400 text-sm">{displayRepairs[currentIndex].title}</p>
            </div>

            {/* After Card */}
            <div className="bg-green-950/30 rounded-2xl p-6 border border-green-900/50">
              <div className="flex items-center justify-between mb-4">
                <span className="text-green-400 font-semibold text-sm uppercase tracking-wider">After</span>
                <span className="text-slate-500 text-sm">Same Day Service</span>
              </div>
              <div className="aspect-video bg-slate-800 rounded-xl overflow-hidden mb-4 border border-green-700/50 relative">
                <img
                  src={displayRepairs[currentIndex].afterImg}
                  alt="Laptop After Repair"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-green-200 border border-green-500/30">
                  {displayRepairs[currentIndex].afterLabel}
                </div>
              </div>
              <p className="text-green-400 text-sm font-medium">{displayRepairs[currentIndex].description}</p>
            </div>
          </div>

          {/* Navigation */}
          {displayRepairs.length > 1 && (
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prevSlide}
                className="w-12 h-12 rounded-full bg-slate-700 hover:bg-slate-600 flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>
              <div className="flex gap-2">
                {displayRepairs.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${index === currentIndex ? "bg-amber-500" : "bg-slate-600"
                      }`}
                  />
                ))}
              </div>
              <button
                onClick={nextSlide}
                className="w-12 h-12 rounded-full bg-slate-700 hover:bg-slate-600 flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>
            </div>
          )}
        </div>

        <div className="text-center mt-8">
          <p className="text-amber-400 font-semibold">
            1,200+ Successful Repairs This Month
          </p>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterGallery;
