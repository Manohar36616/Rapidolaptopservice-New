import LocalAreaLanding from "@/components/LocalAreaLanding";
import { getAreaById } from "@/data/localAreas";

const LaptopRepairPatancheru = () => {
  const area = getAreaById("patancheru");
  
  if (!area) {
    return <div>Area not found</div>;
  }

  return <LocalAreaLanding area={area} />;
};

export default LaptopRepairPatancheru;
