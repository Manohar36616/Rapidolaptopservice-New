
export const services = [
  {
    id: "1",
    name: "Screen Replacement",
    description: "Replace cracked or damaged laptop screens with high-quality replacements.",
    price: 2500,
    category: "Hardware",
    image: "/lovable-uploads/laptop-screen-replacement.jpg",
    details: {
      type: "Replacement",
      screenSize: "13-inch",
      resolution: "1920x1080",
      warranty: "1 Year"
    }
  },
  {
    id: "2",
    name: "Battery Replacement",
    description: "Replace old or faulty laptop batteries to restore battery life and performance.",
    price: 1800,
    category: "Hardware",
    image: "/lovable-uploads/laptop-battery-replacement.jpg",
    details: {
      type: "Replacement",
      batteryType: "Lithium-ion",
      capacity: "4000mAh",
      warranty: "6 Months"
    }
  },
  {
    id: "3",
    name: "Keyboard Repair",
    description: "Repair or replace damaged laptop keyboards with genuine parts.",
    price: 1200,
    category: "Hardware",
    image: "/lovable-uploads/laptop-keyboard-repair.jpg",
    details: {
      type: "Repair/Replacement",
      keyboardType: "Backlit",
      keyLayout: "QWERTY",
      warranty: "3 Months"
    }
  },
  {
    id: "4",
    name: "Virus Removal",
    description: "Remove viruses, malware, and spyware from your laptop to ensure optimal performance.",
    price: 800,
    category: "Software",
    image: "/lovable-uploads/laptop-virus-removal.jpg",
    details: {
      type: "Removal",
      virusDatabase: "Updated Daily",
      scanType: "Full System Scan",
      warranty: "7 Days"
    }
  },
  {
    id: "5",
    name: "Data Recovery",
    description: "Recover lost or deleted data from your laptop's hard drive or storage devices.",
    price: 2000,
    category: "Software",
    image: "/lovable-uploads/laptop-data-recovery.jpg",
    details: {
      type: "Recovery",
      dataLossType: "Accidental Deletion",
      recoveryRate: "95%",
      warranty: "No Data, No Charge"
    }
  },
  {
    id: "6",
    name: "Motherboard Repair",
    description: "Repair or replace faulty laptop motherboards to fix hardware issues.",
    price: 3500,
    category: "Hardware",
    image: "/lovable-uploads/laptop-motherboard-repair.jpg",
    details: {
      type: "Repair/Replacement",
      chipset: "Intel",
      repairTime: "3-5 Days",
      warranty: "3 Months"
    }
  },
  {
    id: "7",
    name: "Software Installation",
    description: "Install and configure software applications on your laptop for optimal performance.",
    price: 500,
    category: "Software",
    image: "/lovable-uploads/laptop-software-installation.jpg",
    details: {
      type: "Installation",
      softwareType: "Operating System",
      installationTime: "1 Hour",
      warranty: "7 Days"
    }
  },
  {
    id: "8",
    name: "Overheating Solutions",
    description: "Diagnose and fix laptop overheating issues to prevent hardware damage.",
    price: 900,
    category: "Hardware",
    image: "/lovable-uploads/laptop-overheating-repair.jpg",
    details: {
      type: "Repair",
      coolingType: "Fan Cleaning",
      temperatureThreshold: "80°C",
      warranty: "1 Month"
    }
  },
  {
    id: "9",
    name: "Liquid Damage Repair",
    description: "Repair laptops damaged by liquid spills or exposure to moisture.",
    price: 2800,
    category: "Hardware",
    image: "/lovable-uploads/laptop-liquid-damage-repair.jpg",
    details: {
      type: "Repair",
      liquidType: "Water",
      dryingTime: "24 Hours",
      warranty: "No Warranty"
    }
  },
  {
    id: "10",
    name: "Wi-Fi Connectivity Issues",
    description: "Troubleshoot and resolve Wi-Fi connectivity problems on your laptop.",
    price: 600,
    category: "Software",
    image: "/lovable-uploads/laptop-wifi-repair.jpg",
    details: {
      type: "Repair",
      connectivityType: "Wi-Fi",
      signalStrength: "Excellent",
      warranty: "7 Days"
    }
  }
];

export const categories = [
  {
    id: "hardware",
    name: "Hardware",
    description: "Repair and replacement of physical components.",
    image: "/lovable-uploads/hardware-category.jpg"
  },
  {
    id: "software",
    name: "Software",
    description: "Solutions for software-related issues and optimization.",
    image: "/lovable-uploads/software-category.jpg"
  }
];

export const professionals = [
  {
    id: "1",
    name: "Manohar L",
    rating: 4.9,
    reviews: 156,
    experience: "8+ years",
    expertise: "Screen Repair, Battery Replacement",
    phone: "+91 93465 83393",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: "2",
    name: "Priya Sharma",
    rating: 4.8,
    reviews: 89,
    experience: "6+ years",
    expertise: "Software Issues, Virus Removal",
    phone: "+91 98765 43210",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b193?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: "3",
    name: "Ramesh Kumar",
    rating: 4.7,
    reviews: 112,
    experience: "10+ years",
    expertise: "Motherboard, Data Recovery",
    phone: "+91 98765 01234",
    image: "https://images.unsplash.com/photo-1500648767791-00d5a4ee9baa?w=100&h=100&fit=crop&crop=face"
  }
];

// Category images
import categoryScreenReplacement from "@/assets/category-screen-replacement.jpg";
import categoryBatteryIssues from "@/assets/category-battery-issues.jpg";
import categoryKeyboardProblems from "@/assets/category-keyboard-problems.jpg";
import categorySoftwareIssues from "@/assets/category-software-issues.jpg";
import categoryMotherboardRepair from "@/assets/category-motherboard-repair.jpg";

// Export aliases for backward compatibility
export const laptopServices = services;
export const laptopCategories = [
  {
    id: "screen-replacement",
    name: "Screen Replacement",
    description: "Professional screen repair and replacement services",
    image: categoryScreenReplacement
  },
  {
    id: "battery-issues",
    name: "Battery Issues",
    description: "Battery replacement and power-related repairs",
    image: categoryBatteryIssues
  },
  {
    id: "keyboard-problems",
    name: "Keyboard Problems",
    description: "Keyboard repair and replacement services",
    image: categoryKeyboardProblems
  },
  {
    id: "software-issues",
    name: "Software Issues",
    description: "Software troubleshooting and optimization",
    image: categorySoftwareIssues
  },
  {
    id: "motherboard-repair",
    name: "Motherboard Repair",
    description: "Component-level motherboard diagnostics and repair",
    image: categoryMotherboardRepair
  }
];

// FAQ data
export const faqs = [
  {
    question: "How long does a typical laptop repair take?",
    answer: "Most repairs are completed within 2-4 hours. Complex issues like motherboard repairs may take 1-2 days. We provide estimated completion times for each service."
  },
  {
    question: "Do you provide warranty on repairs?",
    answer: "Yes, we provide warranty ranging from 1 month to 1 year depending on the type of repair. All genuine parts come with manufacturer warranty."
  },
  {
    question: "Do you offer doorstep service?",
    answer: "Yes, we provide free doorstep pickup and delivery service across Hyderabad. Our technicians can also perform on-site repairs for software issues."
  },
  {
    question: "What brands do you repair?",
    answer: "We repair all major laptop brands including Dell, HP, Lenovo, Asus, Acer, Apple MacBook, and many others. Our technicians are trained on all popular models."
  },
  {
    question: "How do I track my repair status?",
    answer: "You'll receive SMS updates on your repair progress. You can also call us anytime to check the status of your laptop repair."
  },
  {
    question: "What if my laptop cannot be repaired?",
    answer: "If your laptop cannot be economically repaired, we'll inform you upfront. You only pay for the diagnostic charge, and we'll help you explore other options."
  }
];
