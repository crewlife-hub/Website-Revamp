export const DEPARTMENTS = [
  { id: "HOSPITALITY", name: "Hospitality", icon: "Utensils" },
  { id: "CULINARY", name: "Culinary", icon: "ChefHat" },
  { id: "ENTERTAINMENT", name: "Entertainment", icon: "Music" },
  { id: "TECHNICAL", name: "Technical", icon: "Wrench" },
  { id: "HOUSEKEEPING", name: "Housekeeping", icon: "Sparkles" },
  { id: "RETAIL", name: "Retail", icon: "ShoppingBag" },
  { id: "SPA_WELLNESS", name: "Spa & Wellness", icon: "Heart" },
  { id: "KIDS_CLUB", name: "Kids Club", icon: "Baby" },
  { id: "CASINO", name: "Casino", icon: "Dice5" },
  { id: "MEDICAL", name: "Medical", icon: "Stethoscope" },
] as const;

export const CRUISE_LINES = [
  "Royal Caribbean International",
  "Celebrity Cruises",
  "Costa Cruises",
  "Mein Schiff (TUI Cruises)",
  "Princess Cruises",
  "Holland America Line",
] as const;

export const EXPERIENCE_LEVELS = [
  { id: "ENTRY", name: "Entry Level" },
  { id: "MID", name: "Mid Level" },
  { id: "SENIOR", name: "Senior Level" },
] as const;

export const IMAGES = {
  hero: "https://cdn.abacus.ai/images/a2aeb027-0bdb-45e3-8ff2-7259277a4049.png",
  about: "https://cdn.abacus.ai/images/9e1cdaf4-46eb-4902-971f-f1b36384e112.png",
  services: "https://cdn.abacus.ai/images/3996875d-69a4-44ee-9809-36cd6c182add.png",
  logos: "https://cdn.abacus.ai/images/6961994a-5b0e-429b-b311-442f48bbb60a.png",
  departments: {
    HOSPITALITY: "https://cdn.abacus.ai/images/bd73e40a-c787-4fb8-8aba-d8fe1f1b2ac8.png",
    CULINARY: "https://cdn.abacus.ai/images/1793573e-c25d-4b11-9c8f-f49ed6d7a553.png",
    ENTERTAINMENT: "https://cdn.abacus.ai/images/571eb846-085f-4824-99ee-d829563a2918.png",
    TECHNICAL: "https://cdn.abacus.ai/images/95fc35ba-cb57-4130-bc8a-bc8811d8f06f.png",
    HOUSEKEEPING: "https://cdn.abacus.ai/images/28a18302-dd46-4fdb-bcb1-77eb69872c3e.png",
    RETAIL: "https://cdn.abacus.ai/images/3b4624bf-ece6-4823-b193-b719f590fdb6.png",
    SPA_WELLNESS: "https://cdn.abacus.ai/images/75ad4e7d-e1c4-4fbe-929d-117ac3f8f96d.png",
    KIDS_CLUB: "https://cdn.abacus.ai/images/576cdbfd-545b-4d34-9ee5-ae9910835ef9.png",
    CASINO: "https://cdn.abacus.ai/images/c34ad251-0e2c-4351-9050-4e77e45b3bfa.png",
    MEDICAL: "https://cdn.abacus.ai/images/19b2ae65-dfa1-4d6b-8016-d206dc815924.png",
  } as Record<string, string>,
};

export const COMPANY_INFO = {
  name: "Crew Life at Sea",
  tagline: "Sea's The Day",
  slogan: "Your Adventure Out at Sea Awaits You",
  phone: "+27 21 300 3992",
  email: "info@crewlifeatsea.com",
  address: "1 Waterford Place, Century City",
  city: "Cape Town",
  province: "Western Cape",
  postalCode: "7441",
  country: "South Africa",
  founded: 2017,
  socialFollowers: 490600,
  crewPlaced: 2900,
  countriesRepresented: 125,
  hiringDepartments: 30,
  mission: "We connect global talent with cruise ship opportunities in line with international recruitment standards.",
  aboutText: "At Crew Life at Sea, we are passionate about connecting skilled professionals with life-changing opportunities aboard cruise ships. Founded by industry veterans with decades of onboard experience, our mission is to bridge the gap between exceptional talent and the unique demands of the maritime industry. Our team is a dynamic blend of cruise industry experts, recruitment specialists, and tech-savvy professionals who understand the challenges and rewards of working at sea.",
};

export const PROCESS_STEPS = [
  { step: 1, title: "Apply Online", description: "Submit your application through our secure portal with your CV and documents." },
  { step: 2, title: "Interview With Our Recruitment Team", description: "Meet with our experienced recruiters who understand the cruise industry." },
  { step: 3, title: "Documents, Visa & Medical Processing", description: "We guide you through obtaining STCW, visas, medicals, and police clearance." },
  { step: 4, title: "Client Interview & Approval", description: "Get interviewed by cruise line representatives and receive your job offer." },
  { step: 5, title: "Travel & Embarkation", description: "We arrange your travel and prepare you for your first day at sea." },
];
