
import { EnhancedService } from "@/data/serviceVariants";

export const getAveragePrice = (services: EnhancedService[]): string => {
  if (services.length === 0) return "₹2500";
  const avgPrice = Math.floor(
    services.reduce((sum, service) => sum + (service.variants[0]?.price || 0), 0) / services.length
  );
  return `₹${avgPrice}`;
};
