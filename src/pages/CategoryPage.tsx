
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { laptopCategories } from "@/data/services";
import { enhancedLaptopServices } from "@/data/serviceVariants";
import SEO from "@/components/SEO";
import MobileCTA from "@/components/MobileCTA";
import CategoryPageHero from "@/components/CategoryPageHero";
import CategoryPageServices from "@/components/CategoryPageServices";
import { generateCategorySEOData } from "@/utils/categoryPageSEO";
import { generateServicesSchemaData, combineSchemaData } from "@/utils/categoryPageSchema";
import { getAveragePrice } from "@/utils/categoryPageHelpers";

const CategoryPage = () => {
  const { categoryId } = useParams();
  const category = laptopCategories.find((cat) => cat.id === categoryId);
  const services = enhancedLaptopServices.filter((service) => service.category === categoryId);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [categoryId]);

  const seoData = generateCategorySEOData(categoryId, category?.name);
  const servicesSchemaData = generateServicesSchemaData(services);
  const combinedSchemaData = combineSchemaData(seoData.schemaData, servicesSchemaData);

  return (
    <div className="min-h-screen">
      <SEO 
        title={seoData.title}
        description={seoData.description}
        keywords={seoData.keywords}
        schemaData={combinedSchemaData}
      />
      
      <CategoryPageHero 
        categoryName={category?.name}
        categoryDescription={category?.description}
      />
      
      <CategoryPageServices services={services} />
      
      <MobileCTA 
        text={`Fix My ${category?.name || "Laptop"}`}
        price={getAveragePrice(services)}
        service={category?.name}
      />
    </div>
  );
};

export default CategoryPage;
