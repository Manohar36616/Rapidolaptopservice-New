
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

interface ProfessionalCardProps {
  professional: {
    id: string;
    name: string;
    rating: number;
    reviews: number;
    experience: string;
    expertise?: string;
    image?: string;
  };
}

const ProfessionalCard = ({ professional }: ProfessionalCardProps) => {
  const { name, rating, reviews, experience, expertise, image } = professional;
  
  const initials = name
    .split(' ')
    .map(part => part[0])
    .join('');

  return (
    <Card className="service-card flex flex-col items-center text-center p-6">
      <Avatar className="h-24 w-24 mb-4">
        <AvatarImage src={image} alt={`${name} - Laptop technician in Kukatpally, Hyderabad`} />
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>
      <div className="text-center">
        <h3 className="font-medium text-lg">{name}</h3>
        <div className="flex items-center justify-center mt-1">
          <span className="rating-star mr-1">★</span>
          <span className="font-medium">{rating}</span>
          <span className="text-gray-500 text-sm ml-1">({reviews} reviews)</span>
        </div>
        <p className="text-gray-600 mt-1">{experience} experience</p>
        {expertise && (
          <p className="text-gray-600 mt-1 text-sm italic">
            Specializes in: {expertise}
          </p>
        )}
      </div>
    </Card>
  );
};

export default ProfessionalCard;
