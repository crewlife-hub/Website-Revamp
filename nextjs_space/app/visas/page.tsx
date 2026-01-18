import Image from "next/image";
import Link from "next/link";
import {
  FileText,
  Globe,
  Clock,
  CheckCircle,
  AlertCircle,
  Shield,
  Plane,
  Stethoscope,
  ArrowRight,
} from "lucide-react";

export const metadata = {
  title: "Visas & Documents",
  description:
    "Complete guide to visa requirements and documentation for cruise ship employment including C1/D visa, Schengen visa, STCW certification, and medical requirements.",
};

const visaTypes = [
  {
    title: "C1/D Visa (USA)",
    description:
      "Combined transit and crewmember visa required for crew joining or leaving ships in US ports.",
    requirements: [
      "Valid passport (6+ months validity)",
      "DS-160 application form",
      "Employment confirmation letter",
      "Interview at US Embassy",
      "Biometric data collection",
    ],
    processingTime: "3-8 weeks",
    validity: "Up to 10 years",
  },
  {
    title: "Schengen Visa",
    description:
      "Required for non-EU nationals joining ships in European ports.",
    requirements: [
      "Valid passport (3+ months after trip)",
      "Visa application form",
      "Seafarer's employment contract",
      "Travel itinerary",
      "Proof of accommodation",
    ],
    processingTime: "15-30 days",
    validity: "Up to 5 years (multiple entry)",
  },
];

const documents = [
  {
    icon: FileText,
    title: "Valid Passport",
    description:
      "Must be valid for at least 6 months beyond your contract end date with 2+ blank pages.",
    tip: "Apply for renewal early if your passport expires within 18 months.",
  },
  {
    icon: Shield,
    title: "STCW Certificate",
    description:
      "Basic safety training certificate required by international maritime law.",
    tip: "Complete training before your interview for the best chances.",
  },
  {
    icon: Stethoscope,
    title: "Medical Certificate",
    description:
      "Seafarer's medical exam (ENG1 or equivalent) proving fitness for duty at sea.",
    tip: "Schedule your medical early - some conditions require additional clearance.",
  },
  {
    icon: FileText,
    title: "Police Clearance",
    description:
      "Criminal background check from your country of residence (and countries lived in 5+ years).",
    tip: "Apply early as processing can take 2-6 weeks depending on country.",
  },
  {
    icon: Globe,
    title: "Seaman's Book",
    description:
      "Maritime identity document and record of sea service (required by some cruise lines).",
    tip: "Not all cruise lines require this - we'll advise based on your position.",
  },
  {
    icon: FileText,
    title: "Qualifications",
    description:
      "Certified copies of relevant qualifications, certificates, and training records.",
    tip: "Have documents professionally translated if not in English.",
  },
];

const timeline = [
  {
    step: 1,
    title: "Document Preparation",
    duration: "1-2 weeks",
    tasks: ["Gather existing documents", "Identify missing certificates", "Order police clearance"],
  },
  {
    step: 2,
    title: "STCW Training",
    duration: "1-2 weeks",
    tasks: ["Complete basic safety training", "Obtain STCW certificate", "Additional role-specific training"],
  },
  {
    step: 3,
    title: "Medical Examination",
    duration: "1 week",
    tasks: ["Schedule ENG1 medical", "Complete examination", "Receive medical certificate"],
  },
  {
    step: 4,
    title: "Visa Application",
    duration: "3-8 weeks",
    tasks: ["Complete application forms", "Attend embassy interview", "Await visa processing"],
  },
  {
    step: 5,
    title: "Final Preparation",
    duration: "1 week",
    tasks: ["Receive joining instructions", "Book travel arrangements", "Pack and prepare"],
  },
];

export default function VisasPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-4 py-1.5 bg-teal-500/20 text-teal-300 text-sm font-medium rounded-full mb-4">
              Documentation Guide
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Visas & <span className="text-teal-400">Documents</span>
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Everything you need to know about the documentation required for
              your cruise ship career.
            </p>
          </div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="py-8 bg-amber-50 border-b border-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-amber-800">Important Notice</p>
              <p className="text-amber-700 text-sm">
                Visa requirements can change. We provide guidance throughout the
                process and will advise on the specific requirements for your
                situation. Never pay for "guaranteed" visa approval from third parties.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visa Types */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 bg-teal-100 text-teal-700 text-sm font-medium rounded-full mb-4">
              Visa Requirements
            </span>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Common <span className="text-teal-600">Visa Types</span>
            </h2>
            <p className="text-slate-600 text-lg">
              The visas you need depend on where your ship operates and your
              nationality.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {visaTypes.map((visa) => (
              <div
                key={visa.title}
                className="bg-slate-50 rounded-2xl p-8 hover:shadow-lg transition-shadow"
              >
                <h3 className="text-2xl font-semibold text-slate-900 mb-3">
                  {visa.title}
                </h3>
                <p className="text-slate-600 mb-6">{visa.description}</p>
                <h4 className="font-semibold text-slate-900 mb-3">
                  Requirements:
                </h4>
                <ul className="space-y-2 mb-6">
                  {visa.requirements.map((req) => (
                    <li key={req} className="flex items-start gap-2 text-slate-600">
                      <CheckCircle className="w-4 h-4 text-teal-500 shrink-0 mt-1" />
                      {req}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center gap-6 pt-4 border-t border-slate-200">
                  <div>
                    <p className="text-xs text-slate-500">Processing Time</p>
                    <p className="font-semibold text-slate-900">
                      {visa.processingTime}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Validity</p>
                    <p className="font-semibold text-slate-900">{visa.validity}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 bg-cyan-100 text-cyan-700 text-sm font-medium rounded-full mb-4">
              Checklist
            </span>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Required <span className="text-cyan-600">Documents</span>
            </h2>
            <p className="text-slate-600 text-lg">
              These are the standard documents you&apos;ll need for cruise ship
              employment.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {documents.map((doc) => (
              <div
                key={doc.title}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-cyan-100 rounded-xl mb-4">
                  <doc.icon className="w-6 h-6 text-cyan-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {doc.title}
                </h3>
                <p className="text-slate-600 text-sm mb-4">{doc.description}</p>
                <div className="bg-cyan-50 rounded-lg p-3">
                  <p className="text-xs text-cyan-700">
                    <span className="font-semibold">Pro tip:</span> {doc.tip}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 bg-teal-100 text-teal-700 text-sm font-medium rounded-full mb-4">
              Planning Ahead
            </span>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Typical <span className="text-teal-600">Timeline</span>
            </h2>
            <p className="text-slate-600 text-lg">
              Plan for 8-12 weeks from starting your application to joining your
              first ship.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-6">
              {timeline.map((item, index) => (
                <div
                  key={item.step}
                  className="flex items-start gap-6 bg-slate-50 rounded-2xl p-6"
                >
                  <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center text-white font-bold shrink-0">
                    {item.step}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-slate-900">
                        {item.title}
                      </h3>
                      <span className="text-sm text-teal-600 font-medium">
                        {item.duration}
                      </span>
                    </div>
                    <ul className="space-y-1">
                      {item.tasks.map((task) => (
                        <li key={task} className="flex items-center gap-2 text-sm text-slate-600">
                          <div className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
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
            Need Help With Documentation?
          </h2>
          <p className="text-teal-100 text-lg mb-10">
            Our team guides you through every step of the documentation process.
            We&apos;ll help ensure you have everything in order.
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
              Get Expert Advice
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
