import BrandLandingPage from "@/components/BrandLandingPage";

const HPLaptopService = () => {
  const services = [
    {
      name: "HP Screen Replacement",
      price: "From ₹2,500",
      time: "2-3 hours",
      description: "Original HP LCD/LED display for Pavilion, Envy, EliteBook"
    },
    {
      name: "HP Battery Replacement",
      price: "From ₹1,800",
      time: "1 hour",
      description: "Genuine HP battery replacement with 6-month warranty"
    },
    {
      name: "HP Motherboard Repair",
      price: "From ₹3,500",
      time: "1-2 days",
      description: "Expert HP motherboard chip-level repair"
    },
    {
      name: "HP Keyboard Replacement",
      price: "From ₹1,200",
      time: "1 hour",
      description: "Original HP keyboard for all laptop series"
    },
    {
      name: "HP Charging Port Repair",
      price: "From ₹1,000",
      time: "2 hours",
      description: "DC jack repair and charging port replacement"
    },
    {
      name: "HP SSD/RAM Upgrade",
      price: "From ₹2,000",
      time: "1 hour",
      description: "Speed up your HP laptop with SSD and RAM upgrade"
    }
  ];

  const faqs = [
    {
      question: "Is this an authorized HP service center?",
      answer: "We are an authorized HP service partner providing laptop repairs with genuine HP parts. All repairs include 90-day warranty by HP-certified technicians."
    },
    {
      question: "How much does HP laptop screen replacement cost?",
      answer: "HP laptop screen replacement costs between ₹2,500 to ₹4,500 depending on model (Pavilion, Envy, EliteBook, ProBook, Omen). Original HP displays used."
    },
    {
      question: "Do you repair HP Pavilion laptops?",
      answer: "Yes! We repair all HP Pavilion models including Pavilion x360, Pavilion Gaming, and older Pavilion series. Same-day doorstep service available."
    },
    {
      question: "What HP laptop models do you service?",
      answer: "We service all HP models: Pavilion, Envy, Spectre, EliteBook, ProBook, Omen Gaming, ZBook, Stream, and older HP laptops."
    },
    {
      question: "How fast can you repair my HP laptop?",
      answer: "Most HP repairs completed same-day! Screen replacement: 2-3 hours, battery: 1 hour, keyboard: 1 hour, motherboard: 1-2 days."
    }
  ];

  return (
    <BrandLandingPage
      brand="HP"
      brandLogo="💻"
      brandColor="#0096D6"
      tagline="Professional HP Laptop Repair with Genuine Parts & Same-Day Service"
      services={services}
      faqs={faqs}
    />
  );
};

export default HPLaptopService;
