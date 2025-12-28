import LocalAreaLanding from "@/components/LocalAreaLanding";
import { getAreaById } from "@/data/localAreas";

const LaptopRepairChandanagar = () => {
  const area = getAreaById("chandanagar");
  
  if (!area) {
    return <div>Area not found</div>;
  }

  return <LocalAreaLanding area={area} />;
};

export default LaptopRepairChandanagar;
