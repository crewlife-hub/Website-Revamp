import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Starting seed...");

  // Create admin user
  const hashedPassword = await bcrypt.hash("johndoe123", 12);
  await prisma.user.upsert({
    where: { email: "john@doe.com" },
    update: {},
    create: {
      email: "john@doe.com",
      password: hashedPassword,
      firstName: "John",
      lastName: "Doe",
      role: "ADMIN",
      isApproved: true,
      controlNumber: "ADMIN001",
    },
  });
  console.log("Admin user created");

  // Create sample jobs
  const jobs = [
    {
      title: "Restaurant Waiter/Waitress",
      department: "HOSPITALITY" as const,
      cruiseLine: "Royal Caribbean International",
      location: "Caribbean Itinerary",
      contractLength: "6-8 months",
      description:
        "Join the world-class service team aboard Royal Caribbean's fleet. As a Restaurant Waiter/Waitress, you'll provide exceptional dining experiences to guests in our main dining rooms. This is an excellent opportunity to travel the world while building a career in hospitality.",
      responsibilities: [
        "Provide professional table service in main dining venues",
        "Take food and beverage orders accurately",
        "Ensure guest satisfaction throughout the dining experience",
        "Maintain cleanliness and organization of service areas",
        "Assist with special dietary requirements and allergies",
      ],
      requirements: [
        "Minimum 2 years restaurant experience",
        "Fluent English communication skills",
        "Valid passport with 12+ months validity",
        "Able to work long hours in a fast-paced environment",
        "Professional appearance and positive attitude",
      ],
      benefits: [
        "Competitive salary plus tips",
        "Free accommodation and meals",
        "Travel to exotic destinations",
        "Medical coverage included",
        "Career advancement opportunities",
      ],
      salaryRange: "$1,800 - $2,500/month",
      experienceLevel: "MID" as const,
      languageRequired: ["English"],
      featured: true,
    },
    {
      title: "Executive Chef",
      department: "CULINARY" as const,
      cruiseLine: "Celebrity Cruises",
      location: "Mediterranean Itinerary",
      contractLength: "4-6 months",
      description:
        "Lead the culinary team aboard Celebrity Cruises' premium fleet. As Executive Chef, you'll oversee all food production, menu development, and kitchen operations across multiple venues.",
      responsibilities: [
        "Lead and manage entire culinary team",
        "Develop innovative menus and special dishes",
        "Ensure food quality and presentation standards",
        "Manage food costs and inventory",
        "Train and mentor junior culinary staff",
      ],
      requirements: [
        "5+ years as Executive Chef or equivalent",
        "Culinary degree or equivalent certification",
        "Experience managing large teams (50+)",
        "Knowledge of international cuisines",
        "Strong leadership and communication skills",
      ],
      benefits: [
        "Premium salary package",
        "Single cabin accommodation",
        "Flights provided",
        "Comprehensive medical coverage",
        "Annual bonuses",
      ],
      salaryRange: "$6,000 - $8,000/month",
      experienceLevel: "SENIOR" as const,
      languageRequired: ["English"],
      featured: true,
    },
    {
      title: "Spa Therapist",
      department: "SPA_WELLNESS" as const,
      cruiseLine: "Mein Schiff (TUI Cruises)",
      location: "Northern Europe & Baltic",
      contractLength: "6 months",
      description:
        "Join our award-winning spa team and provide world-class wellness treatments to our German-speaking guests. Experience the beauty of Northern Europe while advancing your spa career.",
      responsibilities: [
        "Perform massage and body treatments",
        "Provide facial and skincare services",
        "Recommend products and additional services",
        "Maintain treatment rooms and equipment",
        "Achieve sales targets for retail products",
      ],
      requirements: [
        "Professional spa therapy certification",
        "2+ years spa or salon experience",
        "German language proficiency preferred",
        "Knowledge of various massage techniques",
        "Sales experience advantageous",
      ],
      benefits: [
        "Base salary plus commission",
        "Free accommodation and meals",
        "Product training provided",
        "Tips and retail bonuses",
        "Career development programs",
      ],
      salaryRange: "$2,000 - $3,500/month",
      experienceLevel: "MID" as const,
      languageRequired: ["English", "German"],
      featured: true,
    },
    {
      title: "Youth Counselor",
      department: "KIDS_CLUB" as const,
      cruiseLine: "Costa Cruises",
      location: "Mediterranean Cruises",
      contractLength: "6-8 months",
      description:
        "Create magical experiences for young guests aboard Costa Cruises. Lead engaging activities, games, and programs for children ages 3-17 in our dedicated youth facilities.",
      responsibilities: [
        "Lead age-appropriate activities and games",
        "Supervise children in dedicated youth areas",
        "Organize themed events and parties",
        "Ensure safety and wellbeing of all participants",
        "Communicate with parents about daily activities",
      ],
      requirements: [
        "Experience working with children",
        "Education or childcare certification preferred",
        "Creative and energetic personality",
        "Italian or Spanish language skills advantageous",
        "Clean criminal background check required",
      ],
      benefits: [
        "Competitive salary",
        "Full room and board",
        "Training provided",
        "Travel to Mediterranean ports",
        "Employee discounts",
      ],
      salaryRange: "$1,500 - $2,000/month",
      experienceLevel: "ENTRY" as const,
      languageRequired: ["English", "Italian"],
      featured: true,
    },
    {
      title: "Casino Dealer",
      department: "CASINO" as const,
      cruiseLine: "Royal Caribbean International",
      location: "Alaska & Pacific Coast",
      contractLength: "6-8 months",
      description:
        "Deal table games in our exciting casino environment. We're looking for skilled dealers with experience in blackjack, roulette, and poker.",
      responsibilities: [
        "Deal various table games professionally",
        "Ensure game integrity and security",
        "Provide excellent customer service",
        "Handle chips and cash accurately",
        "Follow all gaming regulations",
      ],
      requirements: [
        "Casino dealing certification",
        "Proficiency in multiple table games",
        "Strong math skills",
        "Excellent customer service abilities",
        "Gaming license eligible",
      ],
      benefits: [
        "Base salary plus tips",
        "Free accommodation and meals",
        "Tax-free earnings",
        "Travel benefits",
        "Casino training provided",
      ],
      salaryRange: "$2,200 - $3,500/month",
      experienceLevel: "MID" as const,
      languageRequired: ["English"],
      featured: false,
    },
    {
      title: "Stateroom Attendant",
      department: "HOUSEKEEPING" as const,
      cruiseLine: "Celebrity Cruises",
      location: "Caribbean & Bahamas",
      contractLength: "6-8 months",
      description:
        "Maintain guest staterooms to the highest standards of cleanliness and presentation. Create memorable experiences through excellent cabin service.",
      responsibilities: [
        "Clean and maintain assigned staterooms",
        "Provide turndown service",
        "Respond to guest requests promptly",
        "Create towel art and special arrangements",
        "Report maintenance issues",
      ],
      requirements: [
        "Housekeeping experience preferred",
        "Basic English communication",
        "Attention to detail",
        "Physical fitness for demanding work",
        "Positive attitude and work ethic",
      ],
      benefits: [
        "Salary plus tips",
        "Free room and board",
        "Training provided",
        "Career advancement path",
        "Travel perks",
      ],
      salaryRange: "$1,400 - $2,200/month",
      experienceLevel: "ENTRY" as const,
      languageRequired: ["English"],
      featured: false,
    },
    {
      title: "Ship's Nurse",
      department: "MEDICAL" as const,
      cruiseLine: "Princess Cruises",
      location: "Worldwide Itineraries",
      contractLength: "4-6 months",
      description:
        "Provide medical care to guests and crew aboard our fleet. Work in a state-of-the-art medical facility with experienced physicians.",
      responsibilities: [
        "Provide nursing care to patients",
        "Assist ship's doctor with treatments",
        "Manage medical inventory and supplies",
        "Handle emergency situations",
        "Maintain accurate medical records",
      ],
      requirements: [
        "Registered Nurse qualification",
        "3+ years clinical experience",
        "Emergency/critical care experience preferred",
        "Current nursing license",
        "BLS and ACLS certification",
      ],
      benefits: [
        "Competitive medical salary",
        "Single cabin accommodation",
        "Flights provided",
        "Comprehensive insurance",
        "Continuing education support",
      ],
      salaryRange: "$4,500 - $6,000/month",
      experienceLevel: "SENIOR" as const,
      languageRequired: ["English"],
      featured: false,
    },
    {
      title: "Sound Technician",
      department: "ENTERTAINMENT" as const,
      cruiseLine: "Royal Caribbean International",
      location: "Worldwide",
      contractLength: "6-8 months",
      description:
        "Join our award-winning entertainment team managing sound for Broadway-style productions, live music, and events across multiple venues.",
      responsibilities: [
        "Operate sound systems for shows and events",
        "Set up and maintain audio equipment",
        "Mix live performances and recorded shows",
        "Troubleshoot technical issues",
        "Support rehearsals and sound checks",
      ],
      requirements: [
        "Professional audio engineering experience",
        "Knowledge of digital mixing consoles",
        "Live event production background",
        "Problem-solving abilities",
        "Flexible schedule availability",
      ],
      benefits: [
        "Competitive technical salary",
        "Shared cabin accommodation",
        "Access to world-class equipment",
        "Career growth in entertainment",
        "Travel to global destinations",
      ],
      salaryRange: "$2,800 - $4,000/month",
      experienceLevel: "MID" as const,
      languageRequired: ["English"],
      featured: false,
    },
  ];

  for (const job of jobs) {
    const jobId = `${job.department}-${job.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "")}`;
    await prisma.job.upsert({
      where: {
        id: jobId,
      },
      update: job,
      create: {
        id: jobId,
        ...job,
      },
    });
  }
  console.log(`${jobs.length} jobs created`);

  // Create testimonials - Real crew members from Crew Life at Sea
  const testimonials = [
    {
      name: "Judith Sanyama",
      position: "Animation Staff",
      cruiseLine: "Costa Cruises",
      shipName: "Costa Diadema",
      content:
        "Crew Life at Sea made my dream of working on cruise ships a reality. From the application to boarding, they guided me every step of the way. The team helped with my visa, STCW training, and answered all my questions. I'm now enjoying an amazing career traveling the Mediterranean! No fees required - they truly care about getting you seabound.",
      rating: 5,
      featured: true,
    },
    {
      name: "Mbasa Makengana",
      position: "Chef De Partie",
      cruiseLine: "Royal Caribbean",
      shipName: "Allure of the Seas",
      content:
        "I was skeptical at first because I'd heard of recruitment scams, but Crew Life at Sea was completely legitimate and professional. They never asked for any fees and supported me throughout the entire process. Now I'm living my best life aboard one of the world's largest cruise ships working in the culinary department!",
      rating: 5,
      featured: true,
    },
    {
      name: "Demi",
      position: "Chef De Partie",
      cruiseLine: "TUI Cruises",
      shipName: "Mein Schiff Relax",
      content:
        "Working with Crew Life at Sea was the best decision I made for my career. The Cape Town team understood exactly what I was looking for and matched me with the perfect position. From documentation to my first day onboard, their support was exceptional. I'm now exploring Northern Europe while doing what I love!",
      rating: 5,
      featured: true,
    },
  ];

  for (const testimonial of testimonials) {
    await prisma.testimonial.create({
      data: testimonial,
    });
  }
  console.log(`${testimonials.length} testimonials created`);

  console.log("Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
