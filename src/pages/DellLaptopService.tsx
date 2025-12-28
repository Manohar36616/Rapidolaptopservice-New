import BrandLandingPage from "@/components/BrandLandingPage";

const DellLaptopService = () => {
  const services = [
    {
      name: "Dell Screen Replacement",
      price: "From ₹2,500",
      time: "2-3 hours",
      description: "Original Dell LCD/LED display replacement with warranty"
    },
    {
      name: "Dell Battery Replacement",
      price: "From ₹1,800",
      time: "1 hour",
      description: "Genuine Dell battery for Inspiron, Latitude, XPS, Vostro"
    },
    {
      name: "Dell Motherboard Repair",
      price: "From ₹3,500",
      time: "1-2 days",
      description: "Component-level Dell motherboard repair by experts"
    },
    {
      name: "Dell Keyboard Replacement",
      price: "From ₹1,200",
      time: "1 hour",
      description: "Original Dell keyboard for all models"
    },
    {
      name: "Dell Hinge Repair",
      price: "From ₹1,500",
      time: "2 hours",
      description: "Broken hinge repair for Dell laptops"
    },
    {
      name: "Dell Overheating Fix",
      price: "From ₹900",
      time: "2 hours",
      description: "Fan cleaning, thermal paste, cooling system repair"
    }
  ];

  const faqs = [
    {
      question: "Is this an authorized Dell service center?",
      answer: "We are an authorized service partner providing Dell laptop repairs with genuine Dell parts. All repairs come with 90-day warranty and are performed by Dell-certified technicians."
    },
    {
      question: "How much does Dell laptop screen replacement cost?",
      answer: "Dell laptop screen replacement costs between ₹2,500 to ₹4,500 depending on the model (Inspiron, Latitude, XPS, Vostro). We use original Dell displays with warranty."
    },
    {
      question: "Do you provide doorstep Dell laptop repair?",
      answer: "Yes! We provide free doorstep Dell laptop repair service across Hyderabad including Kukatpally, Miyapur, KPHB, Ameenpur and nearby areas. Same-day service available."
    },
    {
      question: "How long does Dell laptop repair take?",
      answer: "Most Dell repairs are completed same-day. Screen replacement takes 2-3 hours, battery replacement 1 hour, and motherboard repairs 1-2 days depending on the issue."
    },
    {
      question: "What Dell laptop models do you service?",
      answer: "We service all Dell models including Inspiron, Latitude, XPS, Vostro, Precision, Alienware, and G-Series gaming laptops."
    }
  ];

  return (
    <BrandLandingPage
      brand="Dell"
      brandLogo="🖥️"
      brandColor="#0076CE"
      tagline="Expert Dell Laptop Repair with Genuine Parts & 90-Day Warranty"
      services={services}
      faqs={faqs}
    />
  );
};

export default DellLaptopService;
