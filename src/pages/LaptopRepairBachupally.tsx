import LocalAreaLanding from "@/components/LocalAreaLanding";
import { getAreaById } from "@/data/localAreas";

const LaptopRepairBachupally = () => {
  const area = getAreaById("bachupally");
  
  if (!area) {
    return <div>Area not found</div>;
  }

  return <LocalAreaLanding area={area} />;
};

export default LaptopRepairBachupally;
