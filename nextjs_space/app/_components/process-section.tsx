"use client";

import { motion } from "framer-motion";
import {
  FileText,
  Users,
  FolderCheck,
  Video,
  Plane,
} from "lucide-react";

const steps = [
  {
    icon: FileText,
    title: "Apply Online",
    description:
      "Submit your application through our simple online form with your CV and details.",
  },
  {
    icon: Users,
    title: "Interview with Us",
    description:
      "Our recruitment team will conduct an initial interview to assess your skills.",
  },
  {
    icon: FolderCheck,
    title: "Documents & Visas",
    description:
      "We guide you through all documentation, visa applications, and medical requirements.",
  },
  {
    icon: Video,
    title: "Client Interview",
    description:
      "Interview with the cruise line directly. We prepare you for success.",
  },
  {
    icon: Plane,
    title: "Travel & Embark",
    description:
      "We coordinate your travel and prepare you for your first day at sea.",
  },
];

export function ProcessSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-teal-100 text-teal-700 text-sm font-medium rounded-full mb-4">
            Our Process
          </span>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            How It <span className="text-teal-600">Works</span>
          </h2>
          <p className="text-slate-600 text-lg">
            From application to embarkation, we support you every step of the way.
          </p>
        </div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-teal-200 to-transparent" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative text-center"
              >
                {/* Step Number */}
                <div className="relative z-10 mx-auto">
                  <div className="w-16 h-16 mx-auto bg-white rounded-2xl shadow-lg flex items-center justify-center mb-6 border border-slate-100">
                    <step.icon className="w-8 h-8 text-teal-600" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
