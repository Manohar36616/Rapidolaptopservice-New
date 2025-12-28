import LocalAreaLanding from "@/components/LocalAreaLanding";
import { getAreaById } from "@/data/localAreas";

const LaptopRepairNizampet = () => {
  const area = getAreaById("nizampet");
  
  if (!area) {
    return <div>Area not found</div>;
  }

  return <LocalAreaLanding area={area} />;
};

export default LaptopRepairNizampet;
