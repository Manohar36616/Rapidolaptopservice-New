export interface LocalArea {
  id: string;
  name: string;
  slug: string;
  coordinates: { lat: number; lng: number };
  customers: number;
  responseTime: string;
  isPriority: boolean;
  landmarks: string[];
  nearbyColonies: string[];
  distanceFromBase: number; // in km from Ameenpur
}

// Priority areas - within 10km of Ameenpur (owner's location)
export const priorityAreas: LocalArea[] = [
  {
    id: "ameenpur",
    name: "Ameenpur",
    slug: "laptop-repair-ameenpur",
    coordinates: { lat: 17.5169, lng: 78.3281 },
    customers: 1250,
    responseTime: "15-20 min",
    isPriority: true,
    distanceFromBase: 0,
    landmarks: ["Ameenpur Lake", "Ameenpur Junction", "Ameenpur Village", "Telangana State Police Housing Colony"],
    nearbyColonies: ["Sai Surya Colony", "Sri Sai Nagar", "Vaishnavi Enclave", "Green Valley", "Lotus Homes"]
  },
  {
    id: "chandanagar",
    name: "Chandanagar",
    slug: "laptop-repair-chandanagar",
    coordinates: { lat: 17.4969, lng: 78.3439 },
    customers: 1180,
    responseTime: "15-25 min",
    isPriority: true,
    distanceFromBase: 2.5,
    landmarks: ["Chandanagar Bus Stop", "GHMC Park", "Chandanagar Railway Station", "Vivekananda Statue"],
    nearbyColonies: ["Gangaram Colony", "Sri Krishna Nagar", "Balaji Nagar", "Raghavendra Colony", "APHB Colony"]
  },
  {
    id: "patancheru",
    name: "Patancheru",
    slug: "laptop-repair-patancheru",
    coordinates: { lat: 17.5330, lng: 78.2640 },
    customers: 680,
    responseTime: "20-30 min",
    isPriority: true,
    distanceFromBase: 6,
    landmarks: ["Patancheru Industrial Area", "Patancheru Bus Stand", "IDA Patancheru", "Patancheru Mandal Office"],
    nearbyColonies: ["RC Puram", "Isnapur", "Muthangi", "Ramachandrapuram", "Gandi Maisamma"]
  },
  {
    id: "miyapur",
    name: "Miyapur",
    slug: "laptop-repair-miyapur",
    coordinates: { lat: 17.4943, lng: 78.3568 },
    customers: 980,
    responseTime: "20-30 min",
    isPriority: true,
    distanceFromBase: 4,
    landmarks: ["Miyapur Metro Station", "Miyapur X Roads", "Allwyn Colony", "Miyapur Bus Depot"],
    nearbyColonies: ["Serilingampally", "Gopanpally", "Nallagandla", "Masjid Banda", "Huda Colony"]
  },
  {
    id: "nizampet",
    name: "Nizampet",
    slug: "laptop-repair-nizampet",
    coordinates: { lat: 17.5130, lng: 78.3870 },
    customers: 720,
    responseTime: "20-30 min",
    isPriority: true,
    distanceFromBase: 5,
    landmarks: ["Nizampet Road", "Pragathi Nagar", "Nizampet X Roads", "Bachupally Junction"],
    nearbyColonies: ["Pragathi Nagar", "BHEL", "Kukatpally Housing Board", "HMT Colony", "Vasanth Nagar"]
  },
  {
    id: "bachupally",
    name: "Bachupally",
    slug: "laptop-repair-bachupally",
    coordinates: { lat: 17.5400, lng: 78.3850 },
    customers: 580,
    responseTime: "25-35 min",
    isPriority: true,
    distanceFromBase: 6,
    landmarks: ["Bachupally Biodiversity Park", "Bachupally Lake", "Kompally Road", "CGR International School"],
    nearbyColonies: ["Mallampet", "Kompally", "Bowrampet", "Dundigal", "Kaziguda"]
  },
  {
    id: "lingampally",
    name: "Lingampally",
    slug: "laptop-repair-lingampally",
    coordinates: { lat: 17.4839, lng: 78.3180 },
    customers: 620,
    responseTime: "20-30 min",
    isPriority: true,
    distanceFromBase: 4,
    landmarks: ["Lingampally Railway Station", "JNTU", "Lingampally Bus Depot", "ICRISAT"],
    nearbyColonies: ["Nallagandla", "Tellapur", "Gopanpally", "Khajaguda", "Serilingampally"]
  }
];

// Secondary areas - outside 10km radius
export const secondaryAreas: LocalArea[] = [
  {
    id: "kukatpally",
    name: "Kukatpally",
    slug: "laptop-repair-kukatpally",
    coordinates: { lat: 17.4947, lng: 78.3996 },
    customers: 850,
    responseTime: "35-45 min",
    isPriority: false,
    distanceFromBase: 8,
    landmarks: ["KPHB Colony", "Kukatpally Metro", "Forum Mall", "JNTU"],
    nearbyColonies: ["KPHB", "Moosapet", "Balanagar", "Bharath Nagar", "Allwyn Colony"]
  },
  {
    id: "kondapur",
    name: "Kondapur",
    slug: "laptop-repair-kondapur",
    coordinates: { lat: 17.4575, lng: 78.3576 },
    customers: 780,
    responseTime: "40-50 min",
    isPriority: false,
    distanceFromBase: 10,
    landmarks: ["Botanical Garden", "Kondapur Junction", "Kothaguda X Roads"],
    nearbyColonies: ["Hafeezpet", "Manikonda", "Gachibowli", "Nanakramguda"]
  },
  {
    id: "gachibowli",
    name: "Gachibowli",
    slug: "laptop-repair-gachibowli",
    coordinates: { lat: 17.4400, lng: 78.3489 },
    customers: 920,
    responseTime: "45-55 min",
    isPriority: false,
    distanceFromBase: 12,
    landmarks: ["DLF Cyber City", "ISB", "IIIT Hyderabad", "Gachibowli Stadium"],
    nearbyColonies: ["Financial District", "Nanakramguda", "Raidurg", "Wipro Circle"]
  },
  {
    id: "hitech-city",
    name: "Hitech City",
    slug: "laptop-repair-hitech-city",
    coordinates: { lat: 17.4483, lng: 78.3824 },
    customers: 1050,
    responseTime: "40-50 min",
    isPriority: false,
    distanceFromBase: 11,
    landmarks: ["Cyber Towers", "Shilparamam", "Hitech City Metro", "Mindspace"],
    nearbyColonies: ["Madhapur", "Jubilee Hills", "Banjara Hills", "Film Nagar"]
  }
];

export const allAreas = [...priorityAreas, ...secondaryAreas];

export const getAreaBySlug = (slug: string): LocalArea | undefined => {
  return allAreas.find(area => area.slug === slug);
};

export const getAreaById = (id: string): LocalArea | undefined => {
  return allAreas.find(area => area.id === id);
};

// Generate hyperlocal keywords for Google Ads
export const generateKeywords = (area: LocalArea): string[] => {
  const baseKeywords = [
    `laptop repair ${area.name}`,
    `laptop service ${area.name}`,
    `laptop repair near ${area.name}`,
    `doorstep laptop repair ${area.name}`,
    `home laptop service ${area.name}`,
    `laptop screen repair ${area.name}`,
    `laptop battery replacement ${area.name}`,
    `computer repair ${area.name}`,
  ];

  // Add landmark-based keywords
  const landmarkKeywords = area.landmarks.flatMap(landmark => [
    `laptop repair near ${landmark}`,
    `laptop service ${landmark}`,
  ]);

  // Add colony-based keywords
  const colonyKeywords = area.nearbyColonies.flatMap(colony => [
    `laptop repair ${colony}`,
    `laptop service near ${colony}`,
  ]);

  return [...baseKeywords, ...landmarkKeywords, ...colonyKeywords];
};
