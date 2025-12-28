import { Award, BadgeCheck, Shield, Trophy, Medal, Star } from "lucide-react";

const CertificationsAwards = () => {
  const certifications = [
    {
      icon: BadgeCheck,
      title: "Apple Certified",
      description: "Authorized MacBook Repair",
      color: "from-slate-700 to-slate-900",
    },
    {
      icon: Shield,
      title: "CompTIA A+",
      description: "Certified Technicians",
      color: "from-red-500 to-red-600",
    },
    {
      icon: Award,
      title: "Microsoft Certified",
      description: "Windows & Surface Expert",
      color: "from-blue-500 to-blue-600",
    },
  ];

  const awards = [
    { year: "2024", title: "Best Laptop Service Provider - Hyderabad" },
    { year: "2023", title: "Customer Choice Award - Service Excellence" },
    { year: "2023", title: "Fastest Growing Tech Service Startup" },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Trophy className="w-4 h-4" />
            Certified Excellence
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Certifications & Awards
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Our technicians are certified by leading technology companies, ensuring expert-level repairs.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-amber-300 hover:shadow-xl transition-all duration-300 text-center group"
            >
              <div
                className={`w-16 h-16 bg-gradient-to-br ${cert.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg`}
              >
                <cert.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-slate-900 mb-1">{cert.title}</h3>
              <p className="text-sm text-slate-500">{cert.description}</p>
            </div>
          ))}
        </div>

        {/* Awards Section */}
        <div className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl p-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Trophy className="w-8 h-8 text-white" />
            <h3 className="text-2xl font-bold text-white">Award-Winning Service</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {awards.map((award, index) => (
              <div
                key={index}
                className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30"
              >
                <div className="flex items-center justify-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-white fill-white" />
                  ))}
                </div>
                <p className="text-white font-semibold text-sm">{award.title}</p>
                <p className="text-white/80 text-xs mt-1">{award.year}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificationsAwards;
