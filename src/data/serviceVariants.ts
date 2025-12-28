export interface ServiceVariant {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  duration: string;
  warranty: string;
  isPopular?: boolean;
  level: 'basic' | 'standard' | 'premium';
  includes: string[];
}

export interface EnhancedService {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  rating: number;
  reviewCount: number;
  variants: ServiceVariant[];
  brands?: string[];
  frequentlyBoughtWith?: string[];
}

// Enhanced laptop services with variants
export const enhancedLaptopServices: EnhancedService[] = [
  {
    id: "screen-replacement",
    name: "Screen Replacement",
    category: "screen-replacement",
    description: "Professional screen replacement with quality display panels",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviewCount: 156,
    brands: ["Dell", "HP", "Lenovo", "Asus", "Acer"],
    frequentlyBoughtWith: ["keyboard-replacement", "battery-replacement"],
    variants: [
      {
        id: "screen-basic",
        name: "Basic HD Screen",
        description: "Standard HD replacement screen",
        price: 3200,
        originalPrice: 3800,
        duration: "2-3 hours",
        warranty: "3 months",
        level: "basic",
        includes: ["HD Display Panel", "Installation", "Basic Testing"]
      },
      {
        id: "screen-standard",
        name: "Full HD Screen",
        description: "High-quality Full HD display with better colors",
        price: 4200,
        originalPrice: 4800,
        duration: "2-3 hours",
        warranty: "6 months",
        level: "standard",
        isPopular: true,
        includes: ["Full HD Display Panel", "Professional Installation", "Color Calibration", "Quality Testing"]
      },
      {
        id: "screen-premium",
        name: "Premium IPS Screen",
        description: "Premium IPS display with wide viewing angles",
        price: 5500,
        duration: "3-4 hours",
        warranty: "12 months",
        level: "premium",
        includes: ["Premium IPS Panel", "Expert Installation", "Color Calibration", "Anti-glare Coating", "Extended Testing"]
      }
    ]
  },
  {
    id: "battery-replacement",
    name: "Battery Replacement",
    category: "battery-issues",
    description: "Replace your laptop battery with genuine or compatible options",
    image: "https://images.unsplash.com/photo-1609613946581-8a5b6e16f79f?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    reviewCount: 89,
    brands: ["Dell", "HP", "Lenovo", "Asus", "Acer"],
    frequentlyBoughtWith: ["charging-port-repair", "power-issues"],
    variants: [
      {
        id: "battery-compatible",
        name: "Compatible Battery",
        description: "High-quality compatible battery",
        price: 2200,
        originalPrice: 2800,
        duration: "1-2 hours",
        warranty: "6 months",
        level: "basic",
        includes: ["Compatible Battery", "Installation", "Battery Calibration"]
      },
      {
        id: "battery-original",
        name: "Original Battery",
        description: "Genuine manufacturer battery",
        price: 3200,
        originalPrice: 3800,
        duration: "1-2 hours",
        warranty: "12 months",
        level: "standard",
        isPopular: true,
        includes: ["Original Battery", "Professional Installation", "Battery Health Check", "Calibration"]
      },
      {
        id: "battery-premium",
        name: "Extended Life Battery",
        description: "High-capacity battery with extended life",
        price: 4200,
        duration: "1-2 hours",
        warranty: "18 months",
        level: "premium",
        includes: ["High-Capacity Battery", "Expert Installation", "Advanced Calibration", "Power Management Setup"]
      }
    ]
  },
  {
    id: "keyboard-replacement",
    name: "Keyboard Replacement",
    category: "keyboard-problems",
    description: "Replace damaged or non-functioning keyboard",
    image: "https://images.unsplash.com/photo-1595675024853-0f3ec9098ac7?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    reviewCount: 72,
    brands: ["Dell", "HP", "Lenovo", "Asus", "Acer"],
    frequentlyBoughtWith: ["screen-replacement", "touchpad-repair"],
    variants: [
      {
        id: "keyboard-standard",
        name: "Standard Keyboard",
        description: "Quality replacement keyboard",
        price: 1800,
        originalPrice: 2200,
        duration: "1-2 hours",
        warranty: "6 months",
        level: "basic",
        includes: ["Replacement Keyboard", "Installation", "Key Testing"]
      },
      {
        id: "keyboard-backlit",
        name: "Backlit Keyboard",
        description: "Backlit keyboard with multiple brightness levels",
        price: 2800,
        originalPrice: 3200,
        duration: "1-2 hours",
        warranty: "9 months",
        level: "standard",
        isPopular: true,
        includes: ["Backlit Keyboard", "Professional Installation", "Backlight Calibration", "Key Response Testing"]
      },
      {
        id: "keyboard-gaming",
        name: "Gaming Keyboard",
        description: "High-performance gaming keyboard with RGB",
        price: 3800,
        duration: "2-3 hours",
        warranty: "12 months",
        level: "premium",
        includes: ["Gaming Keyboard", "RGB Setup", "Macro Configuration", "Performance Optimization"]
      }
    ]
  },
  {
    id: "motherboard-repair",
    name: "Motherboard Repair",
    category: "motherboard-repair",
    description: "Component-level motherboard repair and diagnostics",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    reviewCount: 45,
    brands: ["Dell", "HP", "Lenovo", "Asus", "Acer"],
    frequentlyBoughtWith: ["data-recovery", "cooling-fan-repair"],
    variants: [
      {
        id: "motherboard-diagnostic",
        name: "Diagnostic & Minor Repair",
        description: "Complete diagnostic with minor component repair",
        price: 2500,
        originalPrice: 3000,
        duration: "4-6 hours",
        warranty: "3 months",
        level: "basic",
        includes: ["Full Diagnostic", "Minor Component Repair", "Testing", "Basic Cleaning"]
      },
      {
        id: "motherboard-component",
        name: "Component Level Repair",
        description: "Advanced component-level motherboard repair",
        price: 4000,
        originalPrice: 4800,
        duration: "1-2 days",
        warranty: "6 months",
        level: "standard",
        isPopular: true,
        includes: ["Component Analysis", "IC Replacement", "Circuit Repair", "Performance Testing"]
      },
      {
        id: "motherboard-rebuild",
        name: "Complete Motherboard Rebuild",
        description: "Full motherboard reconstruction with premium components",
        price: 6500,
        duration: "2-3 days",
        warranty: "12 months",
        level: "premium",
        includes: ["Complete Rebuild", "Premium Components", "Performance Upgrade", "Extended Testing"]
      }
    ]
  },
  {
    id: "software-services",
    name: "Software Services",
    category: "software-issues",
    description: "Complete software solutions and OS services",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviewCount: 234,
    brands: ["Windows", "macOS", "Linux"],
    frequentlyBoughtWith: ["virus-removal", "data-recovery"],
    variants: [
      {
        id: "software-basic",
        name: "Basic OS Install",
        description: "Fresh operating system installation",
        price: 800,
        originalPrice: 1200,
        duration: "2-3 hours",
        warranty: "1 month",
        level: "basic",
        includes: ["OS Installation", "Basic Drivers", "Essential Software", "Basic Setup"]
      },
      {
        id: "software-complete",
        name: "Complete Software Setup",
        description: "Full OS installation with software and optimization",
        price: 1500,
        originalPrice: 2000,
        duration: "4-6 hours",
        warranty: "3 months",
        level: "standard",
        isPopular: true,
        includes: ["OS Installation", "All Drivers", "Office Suite", "Antivirus", "Performance Optimization"]
      },
      {
        id: "software-premium",
        name: "Premium Software Package",
        description: "Complete software ecosystem with premium tools",
        price: 2500,
        duration: "6-8 hours",
        warranty: "6 months",
        level: "premium",
        includes: ["Premium OS Setup", "Professional Software", "Advanced Security", "Custom Configuration", "Data Migration"]
      }
    ]
  }
];

// Service bundles with discounts
export const serviceBundles = [
  {
    id: "complete-refresh",
    name: "Complete Laptop Refresh",
    description: "Screen + Battery + Keyboard replacement bundle",
    services: ["screen-replacement", "battery-replacement", "keyboard-replacement"],
    originalPrice: 9200,
    bundlePrice: 7800,
    savings: 1400,
    duration: "4-6 hours",
    warranty: "12 months",
    isPopular: true
  },
  {
    id: "display-bundle",
    name: "Display & Input Bundle",
    description: "Screen and keyboard replacement together",
    services: ["screen-replacement", "keyboard-replacement"],
    originalPrice: 6000,
    bundlePrice: 5200,
    savings: 800,
    duration: "3-4 hours",
    warranty: "9 months"
  },
  {
    id: "power-bundle",
    name: "Power & Performance Bundle",
    description: "Battery replacement with software optimization",
    services: ["battery-replacement", "software-services"],
    originalPrice: 4700,
    bundlePrice: 3900,
    savings: 800,
    duration: "3-4 hours",
    warranty: "6 months"
  }
];
