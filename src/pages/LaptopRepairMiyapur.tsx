import LocalAreaLanding from "@/components/LocalAreaLanding";
import { getAreaById } from "@/data/localAreas";

const LaptopRepairMiyapur = () => {
  const area = getAreaById("miyapur");
  
  if (!area) {
    return <div>Area not found</div>;
  }

  return <LocalAreaLanding area={area} />;
};

export default LaptopRepairMiyapur;
