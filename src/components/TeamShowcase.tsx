import { Star, BadgeCheck, Clock, Award } from "lucide-react";

const TeamShowcase = () => {
  const teamMembers = [
    {
      name: "Ravi Prasad",
      role: "Senior MacBook Specialist",
      experience: "8+ Years",
      repairs: "2,500+",
      rating: 4.9,
      certifications: ["Apple Certified", "CompTIA A+"],
      specialty: "MacBook Logic Board Repair",
    },
    {
      name: "Suresh Kumar",
      role: "Dell & HP Expert",
      experience: "6+ Years",
      repairs: "1,800+",
      rating: 4.8,
      certifications: ["Dell Certified", "Microsoft"],
      specialty: "Motherboard Chip-Level",
    },
    {
      name: "Venkat Rao",
      role: "Lenovo Specialist",
      experience: "7+ Years",
      repairs: "2,100+",
      rating: 4.9,
      certifications: ["Lenovo Certified", "CompTIA"],
      specialty: "ThinkPad Expert",
    },
    {
      name: "Kiran Reddy",
      role: "Software & Data Recovery",
      experience: "5+ Years",
      repairs: "1,500+",
      rating: 4.7,
      certifications: ["Microsoft", "Data Recovery Pro"],
      specialty: "Data Recovery Specialist",
    },
  ];

  return (
    <section className="py-16 bg-slate-900">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-400 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Award className="w-4 h-4" />
            Expert Team
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Meet Our Certified Technicians
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            50+ certified professionals ready to fix your laptop. All technicians undergo rigorous training and background verification.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-2xl p-6 border border-slate-700 hover:border-amber-500/50 hover:shadow-xl hover:shadow-amber-500/10 transition-all duration-300 group"
            >
              {/* Avatar */}
              <div className="relative mb-4">
                <div className="w-24 h-24 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center mx-auto text-4xl font-bold text-white group-hover:scale-110 transition-transform">
                  {member.name.charAt(0)}
                </div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-green-500 text-white text-xs px-3 py-1 rounded-full flex items-center gap-1">
                  <BadgeCheck className="w-3 h-3" />
                  Verified
                </div>
              </div>

              {/* Info */}
              <div className="text-center">
                <h3 className="font-bold text-white text-lg mb-1">{member.name}</h3>
                <p className="text-amber-400 text-sm mb-3">{member.role}</p>

                {/* Rating */}
                <div className="flex items-center justify-center gap-1 mb-4">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span className="text-white font-semibold">{member.rating}</span>
                  <span className="text-slate-500 text-sm">({member.repairs} repairs)</span>
                </div>

                {/* Stats */}
                <div className="flex justify-center gap-4 mb-4">
                  <div className="text-center">
                    <Clock className="w-4 h-4 text-slate-500 mx-auto mb-1" />
                    <span className="text-xs text-slate-400">{member.experience}</span>
                  </div>
                </div>

                {/* Certifications */}
                <div className="flex flex-wrap justify-center gap-2">
                  {member.certifications.map((cert, i) => (
                    <span
                      key={i}
                      className="bg-slate-700 text-slate-300 text-xs px-2 py-1 rounded-full"
                    >
                      {cert}
                    </span>
                  ))}
                </div>

                {/* Specialty */}
                <p className="text-xs text-slate-500 mt-3 border-t border-slate-700 pt-3">
                  Specialty: {member.specialty}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <div className="inline-flex items-center gap-4 bg-slate-800 px-8 py-4 rounded-2xl border border-slate-700">
            <div className="text-center">
              <span className="text-3xl font-bold text-amber-400">50+</span>
              <p className="text-xs text-slate-400">Technicians</p>
            </div>
            <div className="w-px h-10 bg-slate-700"></div>
            <div className="text-center">
              <span className="text-3xl font-bold text-amber-400">15K+</span>
              <p className="text-xs text-slate-400">Repairs Done</p>
            </div>
            <div className="w-px h-10 bg-slate-700"></div>
            <div className="text-center">
              <span className="text-3xl font-bold text-amber-400">4.8</span>
              <p className="text-xs text-slate-400">Avg Rating</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamShowcase;
