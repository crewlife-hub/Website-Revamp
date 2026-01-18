import Image from "next/image";
import Link from "next/link";
import {
  Anchor,
  Users,
  Target,
  Heart,
  Award,
  Globe,
  CheckCircle,
  Building,
  Calendar,
} from "lucide-react";
import { IMAGES, COMPANY_INFO } from "@/lib/constants";

export const metadata = {
  title: "About Us",
  description:
    "Learn about Crew Life at Sea - Cape Town's premier cruise ship recruitment agency. Founded in 2017, we're official hiring partners for Royal Caribbean, Costa Cruises, and Mein Schiff.",
};

const values = [
  {
    icon: Heart,
    title: "Transparency",
    description:
      "We believe in complete honesty throughout the recruitment process. No hidden fees, no false promises.",
  },
  {
    icon: Users,
    title: "Support",
    description:
      "From your first application to your first day at sea, we're with you every step of the way.",
  },
  {
    icon: Target,
    title: "Excellence",
    description:
      "We're committed to matching the right candidates with the right opportunities for lasting success.",
  },
  {
    icon: Globe,
    title: "Diversity",
    description:
      "We celebrate the rich diversity of talent from Africa and around the world, placing crew from 125+ countries.",
  },
];

const milestones = [
  { year: 2017, title: "Founded in Cape Town", description: "Crew Life at Sea begins operations" },
  { year: 2018, title: "Royal Caribbean Partnership", description: "Became official hiring partner" },
  { year: 2019, title: "Costa Cruises Partnership", description: "Expanded partnership network" },
  { year: 2020, title: "Digital Transformation", description: "Launched online recruitment platform" },
  { year: 2022, title: "Mein Schiff Partnership", description: "Added TUI Cruises to partners" },
  { year: 2024, title: "2,900+ Placements", description: "Milestone achievement reached" },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={IMAGES.about}
            alt="Cruise ship in harbor"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-slate-900/50" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-teal-500/20 text-teal-300 text-sm font-medium rounded-full mb-4">
              Our Story
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              About <span className="text-teal-400">Crew Life at Sea</span>
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Cape Town&apos;s leading cruise ship recruitment agency, connecting
              talented professionals with life-changing careers at sea since 2017.
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">
                Connecting Dreams to <span className="text-teal-600">Opportunities</span>
              </h2>
              <div className="space-y-6 text-slate-600 leading-relaxed">
                <p>
                  Founded in {COMPANY_INFO.founded}, Crew Life at Sea was born from a
                  simple vision: to help talented South Africans and Africans access
                  world-class career opportunities on cruise ships.
                </p>
                <p>
                  Based in Cape Town, we&apos;ve grown to become one of Africa&apos;s
                  most trusted cruise ship recruitment agencies. As official hiring
                  partners for Royal Caribbean Group, Costa Cruises, and Mein Schiff,
                  we provide direct access to positions on the world&apos;s most
                  prestigious vessels.
                </p>
                <p>
                  What sets us apart is our commitment to our candidates. Our service
                  is completely free—we never charge recruitment fees. We believe that
                  talent should be the only barrier to entry, not financial resources.
                </p>
              </div>
              <div className="mt-10 grid grid-cols-2 gap-6">
                <div className="bg-slate-50 rounded-xl p-6">
                  <Calendar className="w-8 h-8 text-teal-600 mb-3" />
                  <p className="text-3xl font-bold text-slate-900">
                    Since {COMPANY_INFO.founded}
                  </p>
                  <p className="text-slate-600 text-sm">Years of Experience</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-6">
                  <Building className="w-8 h-8 text-teal-600 mb-3" />
                  <p className="text-3xl font-bold text-slate-900">Cape Town</p>
                  <p className="text-slate-600 text-sm">Headquarters</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <Image
                  src={IMAGES.services}
                  alt="Our team at work"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-gradient-to-r from-teal-500 to-cyan-600 rounded-2xl p-8 text-white">
                <p className="text-4xl font-bold">2,900+</p>
                <p className="text-teal-100">Crew Members Placed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-10 shadow-sm">
              <div className="w-14 h-14 flex items-center justify-center bg-teal-100 rounded-2xl mb-6">
                <Target className="w-7 h-7 text-teal-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h3>
              <p className="text-slate-600 leading-relaxed">
                To connect talented professionals from South Africa and beyond with
                exceptional career opportunities in the global cruise industry,
                providing comprehensive support and guidance throughout their journey
                to success at sea.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-10 shadow-sm">
              <div className="w-14 h-14 flex items-center justify-center bg-cyan-100 rounded-2xl mb-6">
                <Globe className="w-7 h-7 text-cyan-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h3>
              <p className="text-slate-600 leading-relaxed">
                To be Africa&apos;s leading cruise ship recruitment agency, recognized
                globally for our ethical practices, exceptional candidate support,
                and our role in creating pathways to rewarding maritime careers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 bg-teal-100 text-teal-700 text-sm font-medium rounded-full mb-4">
              What Drives Us
            </span>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Our Core <span className="text-teal-600">Values</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="bg-slate-50 rounded-2xl p-8 hover:bg-teal-50 transition-colors"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-teal-500/10 rounded-xl mb-4">
                  <value.icon className="w-6 h-6 text-teal-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 bg-teal-100 text-teal-700 text-sm font-medium rounded-full mb-4">
              Our Journey
            </span>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Key <span className="text-teal-600">Milestones</span>
            </h2>
          </div>
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-teal-200" />
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={milestone.year}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : ""}`}>
                    <div
                      className={`bg-white rounded-xl p-6 shadow-sm inline-block ${
                        index % 2 === 0 ? "md:ml-auto" : ""
                      }`}
                    >
                      <p className="text-teal-600 font-bold text-lg">
                        {milestone.year}
                      </p>
                      <h3 className="text-xl font-semibold text-slate-900">
                        {milestone.title}
                      </h3>
                      <p className="text-slate-600 text-sm">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                  <div className="hidden md:flex items-center justify-center w-4 h-4 bg-teal-500 rounded-full relative z-10" />
                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-teal-600 to-cyan-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Join Our Success Story?
          </h2>
          <p className="text-teal-100 text-lg mb-10">
            Take the first step towards your dream career at sea. Our team is ready
            to guide you every step of the way.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/apply"
              className="px-10 py-4 bg-white text-teal-600 rounded-full font-semibold hover:bg-teal-50 transition-colors"
            >
              Start Your Application
            </Link>
            <Link
              href="/contact"
              className="px-10 py-4 border-2 border-white/30 text-white rounded-full font-semibold hover:bg-white/10 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
