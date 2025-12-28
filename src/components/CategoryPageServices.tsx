
import EnhancedServiceCard from "@/components/EnhancedServiceCard";
import { EnhancedService } from "@/data/serviceVariants";

interface CategoryPageServicesProps {
  services: EnhancedService[];
}

const CategoryPageServices = ({ services }: CategoryPageServicesProps) => {
  return (
    <section className="py-10 pb-24 sm:pb-10">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-semibold mb-8">Available Services</h2>
        
        {services.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <EnhancedServiceCard key={service.id} service={service} />
            ))}
          </div>
        ) : (
          <p className="text-center py-10 text-gray-500">
            No services found in this category.
          </p>
        )}
      </div>
    </section>
  );
};

export default CategoryPageServices;
