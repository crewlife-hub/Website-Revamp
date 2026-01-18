import Image from "next/image";
import Link from "next/link";
import {
  FileText,
  Users,
  FolderCheck,
  GraduationCap,
  Plane,
  HeartHandshake,
  Shield,
  Globe,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import { IMAGES } from "@/lib/constants";

export const metadata = {
  title: "Our Services",
  description:
    "Comprehensive cruise ship recruitment services - 100% free for applicants. From application to embarkation, we handle everything including visas, documentation, and training coordination.",
};

const services = [
  {
    icon: FileText,
    title: "Recruitment & Placement",
    description:
      "We match qualified candidates with suitable positions across 30+ departments on the world's leading cruise lines.",
    features: [
      "Professional CV review and optimization",
      "Position matching based on skills and experience",
      "Direct connections with cruise line HR teams",
      "Ongoing job alerts for new opportunities",
    ],
  },
  {
    icon: Users,
    title: "Interview Preparation",
    description:
      "Our experienced team prepares you for success with comprehensive interview coaching and guidance.",
    features: [
      "Mock interviews with industry experts",
      "Company-specific preparation",
      "Presentation skills coaching",
      "Cultural awareness training",
    ],
  },
  {
    icon: FolderCheck,
    title: "Document Processing",
    description:
      "We guide you through all required documentation, ensuring everything is complete and compliant.",
    features: [
      "Document checklist and guidance",
      "Application form assistance",
      "Document verification support",
      "Police clearance coordination",
    ],
  },
  {
    icon: Shield,
    title: "Visa Assistance",
    description:
      "Navigate complex visa requirements with our expert guidance for C1/D, Schengen, and other visas.",
    features: [
      "C1/D visa application support",
      "Schengen visa guidance",
      "Seaman's book processing",
      "Embassy appointment coordination",
    ],
  },
  {
    icon: GraduationCap,
    title: "Training Coordination",
    description:
      "We connect you with accredited training providers for all required maritime certifications.",
    features: [
      "STCW Basic Safety Training",
      "Department-specific certifications",
      "Medical examination scheduling",
      "Training provider partnerships",
    ],
  },
  {
    icon: Plane,
    title: "Travel & Onboarding",
    description:
      "From travel arrangements to your first day at sea, we ensure a smooth transition to your new role.",
    features: [
      "Travel coordination to port",
      "Pre-embarkation briefings",
      "Crew Pass portal access",
      "24/7 support during transition",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={IMAGES.services}
            alt="Cruise ship crew at work"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-slate-900/50" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-teal-500/20 text-teal-300 text-sm font-medium rounded-full mb-4">
              What We Offer
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Our <span className="text-teal-400">Services</span>
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Comprehensive recruitment support from application to embarkation.
              100% free for all candidates—no hidden fees, ever.
            </p>
          </div>
        </div>
      </section>

      {/* Key Benefits Banner */}
      <section className="py-12 bg-gradient-to-r from-teal-600 to-cyan-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-8 text-center">
            <div className="text-white">
              <p className="text-3xl font-bold">100%</p>
              <p className="text-teal-100">Free Service</p>
            </div>
            <div className="text-white">
              <p className="text-3xl font-bold">Official</p>
              <p className="text-teal-100">Hiring Partner</p>
            </div>
            <div className="text-white">
              <p className="text-3xl font-bold">End-to-End</p>
              <p className="text-teal-100">Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 bg-teal-100 text-teal-700 text-sm font-medium rounded-full mb-4">
              Comprehensive Support
            </span>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              How We <span className="text-teal-600">Help You</span>
            </h2>
            <p className="text-slate-600 text-lg">
              From your first enquiry to your first day at sea, our team provides
              expert guidance at every step.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="bg-slate-50 rounded-2xl p-8 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-teal-100"
              >
                <div className="w-14 h-14 flex items-center justify-center bg-teal-500/10 rounded-2xl mb-6">
                  <service.icon className="w-7 h-7 text-teal-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-slate-600 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-slate-600"
                    >
                      <CheckCircle className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Free Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 bg-teal-100 text-teal-700 text-sm font-medium rounded-full mb-4">
                No Hidden Costs
              </span>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">
                Why Our Service is{" "}
                <span className="text-teal-600">100% Free</span>
              </h2>
              <div className="space-y-6 text-slate-600 leading-relaxed">
                <p>
                  We believe that talent should be the only barrier to entry for a
                  cruise ship career—not financial resources. That&apos;s why we
                  never charge candidates a single rand for our recruitment services.
                </p>
                <p>
                  As official hiring partners with major cruise lines, we receive
                  compensation directly from our cruise line clients when we
                  successfully place candidates. This means you get professional,
                  comprehensive recruitment support at absolutely no cost to you.
                </p>
                <p>
                  Beware of agencies that charge upfront fees or "application
                  processing fees"—legitimate cruise ship recruitment should never
                  cost candidates money.
                </p>
              </div>
              <Link
                href="/apply"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-teal-500 to-cyan-600 text-white rounded-full font-semibold mt-8 hover:shadow-lg transition-shadow"
              >
                Start Your Free Application
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="bg-white rounded-2xl p-10 shadow-lg">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">
                What You&apos;ll Never Pay For:
              </h3>
              <ul className="space-y-4">
                {[
                  "Application submission and processing",
                  "CV review and optimization",
                  "Interview preparation and coaching",
                  "Position matching and referrals",
                  "Documentation guidance",
                  "Visa application support",
                  "Training coordination",
                  "Travel arrangement assistance",
                  "Ongoing career support",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-6 h-6 flex items-center justify-center bg-green-100 rounded-full">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-teal-600 to-cyan-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-teal-100 text-lg mb-10">
            Join thousands of successful crew members who launched their careers
            with our support. Your dream job at sea awaits.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/apply"
              className="px-10 py-4 bg-white text-teal-600 rounded-full font-semibold hover:bg-teal-50 transition-colors"
            >
              Apply Now - It&apos;s Free
            </Link>
            <Link
              href="/jobs"
              className="px-10 py-4 border-2 border-white/30 text-white rounded-full font-semibold hover:bg-white/10 transition-colors"
            >
              Browse Open Positions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
