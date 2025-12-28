import BrandLandingPage from "@/components/BrandLandingPage";

const MacBookService = () => {
  const services = [
    {
      name: "MacBook Screen Replacement",
      price: "From ₹8,000",
      time: "1-2 days",
      description: "Original Retina display for MacBook Air & Pro"
    },
    {
      name: "MacBook Battery Replacement",
      price: "From ₹4,500",
      time: "2-3 hours",
      description: "Genuine Apple battery with warranty"
    },
    {
      name: "MacBook Logic Board Repair",
      price: "From ₹6,000",
      time: "2-3 days",
      description: "Chip-level Apple M1/M2/Intel board repair"
    },
    {
      name: "MacBook Keyboard Replacement",
      price: "From ₹3,500",
      time: "1 day",
      description: "Butterfly/Magic keyboard replacement"
    },
    {
      name: "MacBook Liquid Damage",
      price: "From ₹4,000",
      time: "2-3 days",
      description: "Water damage recovery and component repair"
    },
    {
      name: "MacBook SSD Data Recovery",
      price: "From ₹3,000",
      time: "1-3 days",
      description: "Recover data from crashed MacBook SSD"
    }
  ];

  const faqs = [
    {
      question: "Is this an authorized Apple MacBook service center?",
      answer: "We are an Apple Authorized Service Provider offering MacBook repairs with genuine Apple parts. All repairs include 90-day warranty by Apple-certified technicians."
    },
    {
      question: "How much does MacBook screen replacement cost?",
      answer: "MacBook screen replacement costs ₹8,000 to ₹18,000 depending on model (Air, Pro 13\", Pro 14\", Pro 16\"). Original Retina displays with True Tone support."
    },
    {
      question: "Do you repair MacBook M1/M2/M3 chips?",
      answer: "Yes! We repair all Apple Silicon MacBooks (M1, M2, M3) including logic board repairs, battery replacement, screen repair, and keyboard issues."
    },
    {
      question: "What MacBook models do you service?",
      answer: "We service all MacBook models: MacBook Air (M1, M2), MacBook Pro (13\", 14\", 16\"), older Intel MacBooks, and MacBook 12\"."
    },
    {
      question: "Can you fix MacBook liquid damage?",
      answer: "Yes! We specialize in MacBook liquid damage repair. Quick action is important - contact us immediately after spill for best recovery chances."
    }
  ];

  return (
    <BrandLandingPage
      brand="Apple MacBook"
      brandLogo="🍎"
      brandColor="#000000"
      tagline="Premium MacBook Repair with Genuine Apple Parts & Expert Care"
      services={services}
      faqs={faqs}
    />
  );
};

export default MacBookService;
