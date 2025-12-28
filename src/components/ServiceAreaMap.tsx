import { MapPin, Users, Clock, CheckCircle, Zap, Star } from "lucide-react";
import { Link } from "react-router-dom";

const ServiceAreaMap = () => {
  // Priority areas - Express Service Zones (within 10km of Ameenpur)
  const priorityAreas = [
    { name: "Ameenpur", customers: 1250, time: "15-20 min", slug: "laptop-repair-ameenpur", isPriority: true },
    { name: "Chandanagar", customers: 1180, time: "15-25 min", slug: "laptop-repair-chandanagar", isPriority: true },
    { name: "Patancheru", customers: 680, time: "20-30 min", slug: "laptop-repair-patancheru", isPriority: true },
    { name: "Miyapur", customers: 980, time: "20-30 min", slug: "laptop-repair-miyapur", isPriority: true },
    { name: "Nizampet", customers: 720, time: "20-30 min", slug: "laptop-repair-nizampet", isPriority: true },
    { name: "Bachupally", customers: 580, time: "25-35 min", slug: "laptop-repair-bachupally", isPriority: true },
    { name: "Lingampally", customers: 620, time: "20-30 min", slug: "laptop-repair-lingampally", isPriority: true },
  ];

  const regularAreas = [
    { name: "Kukatpally", customers: 850, time: "35-45 min", isPriority: false },
    { name: "Kondapur", customers: 780, time: "40-50 min", isPriority: false },
    { name: "Gachibowli", customers: 920, time: "45-55 min", isPriority: false },
    { name: "Hitech City", customers: 1050, time: "40-50 min", isPriority: false },
    { name: "Madhapur", customers: 780, time: "45 min", isPriority: false },
    { name: "Jubilee Hills", customers: 580, time: "50 min", isPriority: false },
    { name: "Banjara Hills", customers: 490, time: "55 min", isPriority: false },
    { name: "Secunderabad", customers: 620, time: "60 min", isPriority: false },
  ];

  return (
    <section className="py-16 bg-slate-50">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <MapPin className="w-4 h-4" />
            Service Coverage
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Doorstep Service Across Hyderabad
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            We cover all major areas in Hyderabad with quick response times. Our technicians reach you within 60 minutes.
          </p>
        </div>

        {/* Stats Bar */}
        <div className="flex flex-wrap justify-center gap-6 mb-10">
          <div className="flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-sm border border-slate-200">
            <MapPin className="w-5 h-5 text-amber-500" />
            <span className="font-semibold text-slate-900">100+</span>
            <span className="text-slate-600">Areas Covered</span>
          </div>
          <div className="flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-sm border border-slate-200">
            <Users className="w-5 h-5 text-green-500" />
            <span className="font-semibold text-slate-900">5,000+</span>
            <span className="text-slate-600">Happy Customers</span>
          </div>
          <div className="flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-sm border border-slate-200">
            <Clock className="w-5 h-5 text-blue-500" />
            <span className="font-semibold text-slate-900">60 Min</span>
            <span className="text-slate-600">Avg Arrival</span>
          </div>
        </div>

        {/* Express Service Zones - Priority Areas */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-green-500" />
            <h3 className="text-lg font-bold text-slate-900">Express Service Zones</h3>
            <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">15-35 min arrival</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {priorityAreas.map((area, index) => (
              <Link
                to={`/${area.slug}`}
                key={index}
                className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-300 hover:border-green-500 hover:shadow-lg transition-all duration-300 group relative overflow-hidden"
              >
                {index < 2 && (
                  <div className="absolute -top-1 -right-1 bg-amber-500 text-white text-[10px] px-2 py-0.5 rounded-bl-lg font-bold">
                    Owner's Area
                  </div>
                )}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <Zap className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-bold text-slate-900">{area.name}</span>
                  </div>
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1 text-slate-600">
                    <Users className="w-3 h-3" />
                    <span>{area.customers}+ served</span>
                  </div>
                  <div className="flex items-center gap-1 text-green-700 font-bold">
                    <Clock className="w-3 h-3" />
                    <span>{area.time}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Regular Areas */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="w-5 h-5 text-amber-500" />
            <h3 className="text-lg font-bold text-slate-900">Other Areas We Serve</h3>
            <span className="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded-full">35-60 min arrival</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {regularAreas.map((area, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-4 border border-slate-200 hover:border-amber-300 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-amber-500" />
                    <span className="font-semibold text-slate-900">{area.name}</span>
                  </div>
                  <CheckCircle className="w-4 h-4 text-green-500" />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1 text-slate-500">
                    <Users className="w-3 h-3" />
                    <span>{area.customers}+ served</span>
                  </div>
                  <div className="flex items-center gap-1 text-green-600 font-medium">
                    <Clock className="w-3 h-3" />
                    <span>{area.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-8 py-4 rounded-2xl inline-block">
            <p className="font-semibold mb-1">Not in the list? Don't worry!</p>
            <p className="text-sm text-amber-100">We cover all of Hyderabad. Call us to confirm your area.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceAreaMap;
