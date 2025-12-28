import BrandLandingPage from "@/components/BrandLandingPage";

const LenovoLaptopService = () => {
  const services = [
    {
      name: "Lenovo Screen Replacement",
      price: "From ₹2,500",
      time: "2-3 hours",
      description: "Original Lenovo display for ThinkPad, IdeaPad, Legion"
    },
    {
      name: "Lenovo Battery Replacement",
      price: "From ₹1,800",
      time: "1 hour",
      description: "Genuine Lenovo battery with 6-month warranty"
    },
    {
      name: "Lenovo Motherboard Repair",
      price: "From ₹3,500",
      time: "1-2 days",
      description: "ThinkPad & IdeaPad motherboard chip-level repair"
    },
    {
      name: "Lenovo Keyboard Replacement",
      price: "From ₹1,200",
      time: "1 hour",
      description: "Original Lenovo keyboard with backlight support"
    },
    {
      name: "Lenovo Hinge Repair",
      price: "From ₹1,500",
      time: "2 hours",
      description: "ThinkPad and IdeaPad hinge replacement"
    },
    {
      name: "Lenovo Data Recovery",
      price: "From ₹1,500",
      time: "1-2 days",
      description: "Recover data from crashed Lenovo hard drives"
    }
  ];

  const faqs = [
    {
      question: "Is this an authorized Lenovo service center?",
      answer: "We are an authorized Lenovo service partner providing repairs with genuine Lenovo parts. All repairs come with 90-day warranty by Lenovo-certified technicians."
    },
    {
      question: "How much does Lenovo ThinkPad screen replacement cost?",
      answer: "Lenovo ThinkPad screen replacement costs between ₹3,000 to ₹5,000 depending on model. IdeaPad screens are ₹2,500 to ₹4,000. Original Lenovo displays used."
    },
    {
      question: "Do you repair Lenovo Legion gaming laptops?",
      answer: "Yes! We are experts in Lenovo Legion gaming laptop repairs including screen, keyboard, cooling system, GPU issues, and motherboard repairs."
    },
    {
      question: "What Lenovo models do you service?",
      answer: "We service all Lenovo models: ThinkPad (T, X, L, E series), IdeaPad, Yoga, Legion Gaming, ThinkBook, and older Lenovo laptops."
    },
    {
      question: "Do you provide doorstep Lenovo laptop repair?",
      answer: "Yes! Free doorstep Lenovo repair across Hyderabad - Kukatpally, Miyapur, KPHB, Ameenpur, Chandanagar. Same-day service available."
    }
  ];

  return (
    <BrandLandingPage
      brand="Lenovo"
      brandLogo="⌨️"
      brandColor="#E2231A"
      tagline="Expert Lenovo ThinkPad & IdeaPad Repair with Genuine Parts"
      services={services}
      faqs={faqs}
    />
  );
};

export default LenovoLaptopService;
