import Image from "next/image";
import Link from "next/link";
import {
  GraduationCap,
  Shield,
  Award,
  BookOpen,
  Clock,
  CheckCircle,
  ArrowRight,
  AlertCircle,
} from "lucide-react";
import { IMAGES } from "@/lib/constants";

export const metadata = {
  title: "Training & Programs",
  description:
    "Learn about required training and certifications for cruise ship careers including STCW Basic Safety Training, maritime certifications, and department-specific programs.",
};

const certifications = [
  {
    title: "STCW Basic Safety Training",
    icon: Shield,
    description:
      "The internationally mandated safety certification required for all cruise ship employees.",
    modules: [
      "Personal Survival Techniques",
      "Fire Prevention & Fire Fighting",
      "Elementary First Aid",
      "Personal Safety & Social Responsibilities",
    ],
    duration: "5-7 days",
    validity: "5 years",
    required: true,
  },
  {
    title: "Crowd Management",
    icon: Award,
    description:
      "Training for managing passengers during emergencies and evacuations.",
    modules: [
      "Emergency procedures",
      "Passenger control techniques",
      "Communication protocols",
      "Evacuation management",
    ],
    duration: "1 day",
    validity: "5 years",
    required: true,
  },
  {
    title: "Crisis Management",
    icon: AlertCircle,
    description:
      "Advanced training for handling crisis situations onboard vessels.",
    modules: [
      "Crisis response protocols",
      "Decision-making under pressure",
      "Resource management",
      "Leadership in emergencies",
    ],
    duration: "1 day",
    validity: "5 years",
    required: false,
  },
  {
    title: "Security Awareness",
    icon: Shield,
    description:
      "Understanding maritime security regulations and protocols.",
    modules: [
      "ISPS Code awareness",
      "Security threats recognition",
      "Reporting procedures",
      "Access control basics",
    ],
    duration: "1 day",
    validity: "5 years",
    required: true,
  },
];

const departmentTraining = [
  {
    department: "Food & Beverage",
    programs: [
      "Food Safety & Hygiene (HACCP)",
      "Responsible Service of Alcohol",
      "Wine & Beverage Knowledge",
      "Customer Service Excellence",
    ],
  },
  {
    department: "Culinary",
    programs: [
      "Galley Safety Training",
      "Food Allergen Awareness",
      "Menu Planning & Costing",
      "International Cuisine",
    ],
  },
  {
    department: "Spa & Wellness",
    programs: [
      "International Therapy Certifications",
      "Product Knowledge Training",
      "Sales & Retail Training",
      "Health & Safety Protocols",
    ],
  },
  {
    department: "Entertainment",
    programs: [
      "Stage Safety Certification",
      "Audio/Visual Equipment Training",
      "Guest Engagement Techniques",
      "Youth Program Certifications",
    ],
  },
];

export default function TrainingPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-4 py-1.5 bg-teal-500/20 text-teal-300 text-sm font-medium rounded-full mb-4">
              Prepare for Success
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Training & <span className="text-teal-400">Programs</span>
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Get equipped with the certifications and skills you need for a
              successful cruise ship career.
            </p>
          </div>
        </div>
      </section>

      {/* STCW Overview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 bg-teal-100 text-teal-700 text-sm font-medium rounded-full mb-4">
                Essential Training
              </span>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">
                What is <span className="text-teal-600">STCW</span>?
              </h2>
              <div className="space-y-6 text-slate-600 leading-relaxed">
                <p>
                  STCW (Standards of Training, Certification and Watchkeeping for
                  Seafarers) is an international maritime convention that sets
                  minimum qualification standards for seafarers.
                </p>
                <p>
                  Every cruise ship employee, regardless of their position, must
                  complete STCW Basic Safety Training before joining a vessel. This
                  ensures all crew members can respond appropriately to emergencies
                  at sea.
                </p>
                <p>
                  We partner with accredited maritime training centers across South
                  Africa to help you obtain your STCW certification efficiently and
                  affordably.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/apply"
                  className="px-8 py-4 bg-gradient-to-r from-teal-500 to-cyan-600 text-white rounded-full font-semibold hover:shadow-lg transition-shadow"
                >
                  Start Application
                </Link>
                <Link
                  href="/contact"
                  className="px-8 py-4 border-2 border-slate-200 text-slate-700 rounded-full font-semibold hover:border-teal-500 hover:text-teal-600 transition-colors"
                >
                  Get Training Info
                </Link>
              </div>
            </div>
            <div className="bg-teal-50 rounded-2xl p-10">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">
                STCW Basic Safety Training Includes:
              </h3>
              <ul className="space-y-4">
                {[
                  "Personal Survival Techniques - 1 day",
                  "Fire Prevention & Fire Fighting - 1.5 days",
                  "Elementary First Aid - 1 day",
                  "Personal Safety & Social Responsibilities - 1 day",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 flex items-center justify-center bg-teal-500 text-white rounded-full text-sm font-bold shrink-0">
                      {index + 1}
                    </div>
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-6 border-t border-teal-200">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-slate-600">Total Duration</p>
                    <p className="text-lg font-semibold text-slate-900">5-7 Days</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Certificate Validity</p>
                    <p className="text-lg font-semibold text-slate-900">5 Years</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Required Certifications */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 bg-teal-100 text-teal-700 text-sm font-medium rounded-full mb-4">
              Certifications
            </span>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Required <span className="text-teal-600">Training Programs</span>
            </h2>
            <p className="text-slate-600 text-lg">
              These certifications are typically required before joining a cruise
              ship.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {certifications.map((cert, index) => (
              <div
                key={cert.title}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-14 h-14 flex items-center justify-center bg-teal-100 rounded-2xl">
                    <cert.icon className="w-7 h-7 text-teal-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-xl font-semibold text-slate-900">
                        {cert.title}
                      </h3>
                      {cert.required && (
                        <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-medium rounded">
                          Required
                        </span>
                      )}
                    </div>
                    <p className="text-slate-600 text-sm">{cert.description}</p>
                  </div>
                </div>
                <ul className="space-y-2 mb-6">
                  {cert.modules.map((module) => (
                    <li key={module} className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle className="w-4 h-4 text-teal-500" />
                      {module}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center gap-6 pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Clock className="w-4 h-4" />
                    {cert.duration}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Award className="w-4 h-4" />
                    Valid {cert.validity}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Department Training */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 bg-cyan-100 text-cyan-700 text-sm font-medium rounded-full mb-4">
              Specialized Skills
            </span>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Department-Specific <span className="text-cyan-600">Training</span>
            </h2>
            <p className="text-slate-600 text-lg">
              Additional training may be required or beneficial depending on your
              chosen department.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {departmentTraining.map((dept) => (
              <div key={dept.department} className="bg-slate-50 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">
                  {dept.department}
                </h3>
                <ul className="space-y-2">
                  {dept.programs.map((program) => (
                    <li key={program} className="flex items-start gap-2 text-sm text-slate-600">
                      <BookOpen className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                      {program}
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
            Need Help With Training?
          </h2>
          <p className="text-teal-100 text-lg mb-10">
            We can connect you with accredited training centers and guide you
            through the certification process.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="px-10 py-4 bg-white text-teal-600 rounded-full font-semibold hover:bg-teal-50 transition-colors"
            >
              Get Training Guidance
            </Link>
            <Link
              href="/apply"
              className="px-10 py-4 border-2 border-white/30 text-white rounded-full font-semibold hover:bg-white/10 transition-colors"
            >
              Start Your Application
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
