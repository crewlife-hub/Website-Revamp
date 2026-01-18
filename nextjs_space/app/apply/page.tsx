import { Suspense } from "react";
import { CheckCircle, Shield, Clock, Users } from "lucide-react";
import { ApplicationForm } from "./_components/application-form";

export const metadata = {
  title: "Apply Now",
  description:
    "Apply for cruise ship jobs with Crew Life at Sea. 100% free application process with full support from start to embarkation.",
};

const benefits = [
  {
    icon: Shield,
    title: "100% Free",
    description: "No fees at any stage of the process",
  },
  {
    icon: Clock,
    title: "Quick Response",
    description: "We review applications within 48 hours",
  },
  {
    icon: Users,
    title: "Full Support",
    description: "Guidance from application to embarkation",
  },
];

export default function ApplyPage() {
  return (
    <div className="pt-28 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 bg-teal-100 text-teal-700 text-sm font-medium rounded-full mb-4">
            Start Your Journey
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Apply for <span className="text-teal-600">Cruise Ship Jobs</span>
          </h1>
          <p className="text-slate-600 text-lg">
            Complete the form below to start your application. Our recruitment team
            will review your details and contact you within 48 hours.
          </p>
        </div>

        {/* Benefits */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="bg-white rounded-xl p-6 flex items-center gap-4 shadow-sm"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-teal-100 rounded-xl">
                <benefit.icon className="w-6 h-6 text-teal-600" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">{benefit.title}</h3>
                <p className="text-sm text-slate-600">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Application Form */}
        <div className="bg-white rounded-2xl shadow-sm p-8 lg:p-12">
          <Suspense fallback={<div>Loading form...</div>}>
            <ApplicationForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
