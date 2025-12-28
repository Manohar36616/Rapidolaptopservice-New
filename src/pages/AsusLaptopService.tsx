import BrandLandingPage from "@/components/BrandLandingPage";

const AsusLaptopService = () => {
  const services = [
    {
      name: "Asus Screen Replacement",
      price: "From ₹2,500",
      time: "2-3 hours",
      description: "Original Asus display for VivoBook, ZenBook, ROG"
    },
    {
      name: "Asus Battery Replacement",
      price: "From ₹1,800",
      time: "1 hour",
      description: "Genuine Asus battery with warranty"
    },
    {
      name: "Asus Motherboard Repair",
      price: "From ₹3,500",
      time: "1-2 days",
      description: "ROG & ZenBook motherboard chip-level repair"
    },
    {
      name: "Asus Keyboard Replacement",
      price: "From ₹1,200",
      time: "1 hour",
      description: "Original Asus keyboard with RGB backlight"
    },
    {
      name: "Asus ROG Cooling Fix",
      price: "From ₹1,500",
      time: "2-3 hours",
      description: "Gaming laptop thermal paste, fan repair, cooling"
    },
    {
      name: "Asus GPU Repair",
      price: "From ₹4,000",
      time: "2-3 days",
      description: "Graphics card repair for ROG gaming laptops"
    }
  ];

  const faqs = [
    {
      question: "Is this an authorized Asus service center?",
      answer: "We are an authorized Asus service partner providing repairs with genuine Asus parts. All repairs include 90-day warranty by Asus-certified technicians."
    },
    {
      question: "How much does Asus ROG laptop screen replacement cost?",
      answer: "Asus ROG gaming laptop screen replacement costs ₹4,000 to ₹5,500 depending on refresh rate and resolution. VivoBook screens are ₹2,500 to ₹3,500."
    },
    {
      question: "Do you repair Asus gaming laptops (ROG)?",
      answer: "Yes! We specialize in Asus ROG gaming laptop repairs including GPU issues, overheating, screen, keyboard RGB, and motherboard repairs."
    },
    {
      question: "What Asus laptop models do you service?",
      answer: "We service all Asus models: ROG Strix, ROG Zephyrus, ZenBook, VivoBook, TUF Gaming, ProArt, and older Asus laptops."
    },
    {
      question: "Can you fix Asus laptop overheating issues?",
      answer: "Yes! We fix Asus overheating with thermal paste replacement, fan cleaning/replacement, and cooling system optimization. Common in ROG gaming laptops."
    }
  ];

  return (
    <BrandLandingPage
      brand="Asus"
      brandLogo="🎮"
      brandColor="#00539B"
      tagline="Expert Asus ROG & ZenBook Repair with Genuine Parts"
      services={services}
      faqs={faqs}
    />
  );
};

export default AsusLaptopService;
