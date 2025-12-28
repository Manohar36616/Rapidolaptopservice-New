
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";

interface CategoryCardProps {
  category: {
    id: string;
    name: string;
    description: string;
    image?: string;
  };
}

const CategoryCard = ({ category }: CategoryCardProps) => {
  return (
    <Link to={`/category/${category.id}`}>
      <Card className="service-card h-full hover:scale-105 transition-transform duration-200">
        <CardContent className="p-0">
          <div className="relative overflow-hidden rounded-t-lg h-48">
            <img 
              src={category.image || '/placeholder.svg'} 
              alt={category.name} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="font-semibold text-white text-xl">{category.name}</h3>
              <p className="text-white text-opacity-90 text-sm mt-1">{category.description}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default CategoryCard;
