import Image from "next/image";
import Link from "next/link";
import {
  Ship,
  Home,
  Utensils,
  Users,
  Plane,
  DollarSign,
  Clock,
  Heart,
  Globe,
  Calendar,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import { IMAGES } from "@/lib/constants";

export const metadata = {
  title: "Life & Work Onboard",
  description:
    "Discover what it's like to work on a cruise ship. Learn about accommodation, schedules, benefits, career progression, and daily life at sea.",
};

const benefits = [
  {
    icon: Plane,
    title: "Travel the World",
    description:
      "Visit stunning destinations across the globe while getting paid. Experience new cultures, cuisines, and adventures.",
  },
  {
    icon: Home,
    title: "Free Accommodation",
    description:
      "Your cabin is provided at no cost. Shared or single cabins depending on position and seniority.",
  },
  {
    icon: Utensils,
    title: "Free Meals",
    description:
      "All meals are provided in the crew mess, with diverse international cuisine available daily.",
  },
  {
    icon: DollarSign,
    title: "Save More Money",
    description:
      "With accommodation and meals covered, most of your salary goes directly to savings.",
  },
  {
    icon: Users,
    title: "Global Community",
    description:
      "Work alongside colleagues from 50+ countries. Build lifelong friendships and professional networks.",
  },
  {
    icon: Heart,
    title: "Crew Benefits",
    description:
      "Access to crew facilities, discounted shore excursions, and special crew-only events and parties.",
  },
];

const contractInfo = [
  {
    title: "Contract Length",
    description:
      "Typical contracts range from 4-8 months, depending on the cruise line and position.",
  },
  {
    title: "Time Off",
    description:
      "After each contract, you'll have 2-4 months of vacation time before your next assignment.",
  },
  {
    title: "Work Hours",
    description:
      "Expect to work 7 days a week while onboard. Hours vary by department and position.",
  },
  {
    title: "Career Growth",
    description:
      "Clear promotion paths within your department. Many start entry-level and advance to management.",
  },
];

const dailyLife = [
  {
    time: "6:00 AM",
    activity: "Wake up and prepare for the day",
  },
  {
    time: "7:00 AM",
    activity: "Breakfast in crew mess",
  },
  {
    time: "8:00 AM",
    activity: "Start of shift / Morning service",
  },
  {
    time: "12:00 PM",
    activity: "Lunch break",
  },
  {
    time: "1:00 PM",
    activity: "Afternoon shift or rest period",
  },
  {
    time: "5:00 PM",
    activity: "Evening shift begins",
  },
  {
    time: "10:00 PM",
    activity: "End of shift / Free time",
  },
  {
    time: "11:00 PM",
    activity: "Crew bar / Social time",
  },
];

export default function LifeOnboardPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={IMAGES.hero}
            alt="Cruise ship at sea"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-slate-900/50" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-teal-500/20 text-teal-300 text-sm font-medium rounded-full mb-4">
              Discover Life at Sea
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Life & Work <span className="text-teal-400">Onboard</span>
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Discover what it&apos;s really like to live and work on a cruise
              ship—the adventure, the challenges, and the rewards.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 bg-teal-100 text-teal-700 text-sm font-medium rounded-full mb-4">
              Why Work at Sea
            </span>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              The <span className="text-teal-600">Benefits</span> of Cruise Ship Life
            </h2>
            <p className="text-slate-600 text-lg">
              Working on a cruise ship offers unique advantages you won&apos;t find
              in any other career.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="bg-slate-50 rounded-2xl p-8 hover:bg-teal-50 transition-colors"
              >
                <div className="w-14 h-14 flex items-center justify-center bg-teal-500/10 rounded-2xl mb-6">
                  <benefit.icon className="w-7 h-7 text-teal-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contract Information */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 bg-cyan-100 text-cyan-700 text-sm font-medium rounded-full mb-4">
                What to Expect
              </span>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">
                Contracts & <span className="text-cyan-600">Career</span>
              </h2>
              <div className="space-y-6">
                {contractInfo.map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2 shrink-0" />
                    <div>
                      <h3 className="font-semibold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="text-slate-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-10 shadow-lg">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">
                Typical Salary Ranges
              </h3>
              <div className="space-y-4">
                {[
                  { position: "Entry Level", range: "$1,200 - $2,000/month" },
                  { position: "Experienced Staff", range: "$2,000 - $3,500/month" },
                  { position: "Supervisory", range: "$3,500 - $5,000/month" },
                  { position: "Management", range: "$5,000 - $8,000+/month" },
                ].map((item) => (
                  <div
                    key={item.position}
                    className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0"
                  >
                    <span className="text-slate-700">{item.position}</span>
                    <span className="font-semibold text-teal-600">
                      {item.range}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm text-slate-500">
                * Salaries vary by cruise line, position, and experience. Tips may
                significantly increase earnings in guest-facing roles.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Schedule */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 bg-teal-100 text-teal-700 text-sm font-medium rounded-full mb-4">
              A Day in the Life
            </span>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Typical <span className="text-teal-600">Daily Schedule</span>
            </h2>
            <p className="text-slate-600 text-lg">
              While schedules vary by department, here&apos;s what a typical day
              might look like for crew members.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-teal-200" />
              <div className="space-y-6">
                {dailyLife.map((item, index) => (
                  <div key={index} className="flex items-start gap-6 relative">
                    <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center shrink-0 z-10">
                      <Clock className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1 bg-slate-50 rounded-xl p-4">
                      <p className="text-sm font-semibold text-teal-600">
                        {item.time}
                      </p>
                      <p className="text-slate-700">{item.activity}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accommodation */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 bg-teal-500/20 text-teal-300 text-sm font-medium rounded-full mb-4">
              Living Quarters
            </span>
            <h2 className="text-4xl font-bold mb-4">
              Crew <span className="text-teal-400">Accommodation</span>
            </h2>
            <p className="text-slate-400 text-lg">
              Your home away from home while at sea.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Shared Cabin",
                description:
                  "Most entry-level positions share a cabin with 1-3 other crew members. Cabins include beds, storage, and ensuite bathroom.",
                features: ["Bunk beds", "Personal storage", "Shared bathroom", "Air conditioning"],
              },
              {
                title: "Single Cabin",
                description:
                  "Senior staff and officers typically get private cabins with more space and amenities.",
                features: ["Private room", "Larger space", "Private bathroom", "Desk/work area"],
              },
              {
                title: "Crew Facilities",
                description:
                  "All ships provide dedicated crew areas including mess halls, recreation rooms, and sometimes gyms.",
                features: ["Crew mess", "Recreation room", "Crew bar", "Internet access"],
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-slate-800 rounded-2xl p-8 hover:bg-slate-700 transition-colors"
              >
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-slate-400 mb-6">{item.description}</p>
                <ul className="space-y-2">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-slate-300">
                      <CheckCircle className="w-4 h-4 text-teal-400" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-teal-600 to-cyan-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Experience Life at Sea?
          </h2>
          <p className="text-teal-100 text-lg mb-10">
            Start your journey today and discover a career that takes you around
            the world.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/apply"
              className="px-10 py-4 bg-white text-teal-600 rounded-full font-semibold hover:bg-teal-50 transition-colors"
            >
              Apply Now
            </Link>
            <Link
              href="/jobs"
              className="px-10 py-4 border-2 border-white/30 text-white rounded-full font-semibold hover:bg-white/10 transition-colors"
            >
              Browse Jobs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
