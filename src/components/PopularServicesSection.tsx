
import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Monitor, Battery, Keyboard, FileCode, Shield, Cpu } from "lucide-react";

interface PopularServiceProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  link: string;
}

const PopularService = ({ icon, title, description, link }: PopularServiceProps) => {
  return (
    <Link to={link} className="group">
      <Card className="h-full hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-t-4 border-t-purple-600">
        <CardContent className="pt-6 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-purple-200 transition-colors">
            {icon}
          </div>
          <h3 className="font-semibold text-lg mb-2">{title}</h3>
          <p className="text-gray-600 text-sm">{description}</p>
        </CardContent>
      </Card>
    </Link>
  );
};

const PopularServicesSection = () => {
  const popularServices = [
    {
      icon: <Monitor className="h-8 w-8 text-purple-600" />,
      title: "Screen Replacement",
      description: "Replace cracked or damaged laptop screens with high-quality displays",
      link: "/category/screen-replacement"
    },
    {
      icon: <Keyboard className="h-8 w-8 text-purple-600" />,
      title: "Keyboard Repair",
      description: "Fix non-responsive keys or replace damaged laptop keyboards",
      link: "/category/keyboard-problems"
    },
    {
      icon: <Battery className="h-8 w-8 text-purple-600" />,
      title: "Battery Replacement",
      description: "Extend your laptop's battery life with genuine replacements",
      link: "/category/battery-issues"
    },
    {
      icon: <Cpu className="h-8 w-8 text-purple-600" />,
      title: "Motherboard Repair",
      description: "Expert chip-level repairs for all major laptop brands",
      link: "/category/motherboard-repair"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Most Popular Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Quick solutions for common laptop problems, delivered at your doorstep
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularServices.map((service, index) => (
            <PopularService 
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
              link={service.link}
            />
          ))}
        </div>
        
        <div className="text-center mt-10">
          <Link 
            to="/services" 
            className="inline-block py-3 px-6 bg-uc-blue hover:bg-uc-dark-blue text-white rounded-md transition-colors font-medium"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PopularServicesSection;
