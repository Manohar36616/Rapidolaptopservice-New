
interface CategoryPageHeroProps {
  categoryName?: string;
  categoryDescription?: string;
}

const CategoryPageHero = ({ categoryName, categoryDescription }: CategoryPageHeroProps) => {
  return (
    <section className="pt-24 pb-10 bg-gradient-to-r from-uc-blue to-uc-light-blue text-white">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          {categoryName || "Services"}
        </h1>
        <p className="text-xl text-white/90 max-w-3xl">
          {categoryDescription || "Professional laptop repair services in Hyderabad"}
        </p>
      </div>
    </section>
  );
};

export default CategoryPageHero;
