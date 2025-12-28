import { Play, Star, Quote } from "lucide-react";

const VideoTestimonials = () => {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "IT Professional",
      location: "Gachibowli",
      rating: 5,
      quote: "Fixed my MacBook in just 2 hours at my home. Excellent service!",
      views: "2.3K",
    },
    {
      name: "Priya Sharma",
      role: "Business Owner",
      location: "Hitech City",
      rating: 5,
      quote: "They saved my data when everyone else said it was impossible. Highly recommended!",
      views: "1.8K",
    },
    {
      name: "Anil Reddy",
      role: "Student",
      location: "Kukatpally",
      rating: 5,
      quote: "Affordable pricing and transparent service. No hidden charges at all.",
      views: "3.1K",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">
            Real Customer Stories
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-4">
            Watch What Our Customers Say
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Don't just take our word for it. Hear from real customers who trusted us with their laptops.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 hover:border-amber-300 hover:shadow-xl transition-all duration-300"
            >
              {/* Video Thumbnail */}
              <div className="relative aspect-video bg-gradient-to-br from-slate-800 to-slate-900">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center shadow-lg shadow-amber-500/30 group-hover:scale-110 transition-transform cursor-pointer">
                    <Play className="w-7 h-7 text-white ml-1" fill="white" />
                  </div>
                </div>
                <div className="absolute bottom-3 right-3 bg-black/70 px-2 py-1 rounded text-xs text-white">
                  {testimonial.views} views
                </div>
                <div className="absolute top-3 left-3">
                  <Quote className="w-8 h-8 text-amber-500/50" />
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
                  ))}
                </div>
                <p className="text-slate-700 mb-4 italic">"{testimonial.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{testimonial.name}</p>
                    <p className="text-xs text-slate-500">
                      {testimonial.role} • {testimonial.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <div className="inline-flex items-center gap-3 bg-green-50 text-green-700 px-6 py-3 rounded-full">
            <div className="flex -space-x-2">
              {["R", "P", "A", "S"].map((letter, i) => (
                <div
                  key={i}
                  className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                >
                  {letter}
                </div>
              ))}
            </div>
            <span className="font-medium">Join 5,000+ Happy Customers</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoTestimonials;
