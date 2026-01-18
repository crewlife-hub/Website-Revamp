"use client";

import { motion } from "framer-motion";
import { Users, Globe, Building, Ship } from "lucide-react";
import { AnimatedCounter } from "@/components/animated-counter";
import { COMPANY_INFO } from "@/lib/constants";

const stats = [
  {
    icon: Users,
    value: COMPANY_INFO.socialFollowers,
    suffix: "+",
    label: "Social Media Followers",
  },
  {
    icon: Globe,
    value: COMPANY_INFO.countriesRepresented,
    suffix: "+",
    label: "Countries Represented",
  },
  {
    icon: Building,
    value: COMPANY_INFO.hiringDepartments,
    suffix: "",
    label: "Hiring Departments",
  },
  {
    icon: Ship,
    value: COMPANY_INFO.crewPlaced,
    suffix: "+",
    label: "Crew Members Placed",
  },
];

export function StatsSection() {
  return (
    <section className="py-20 bg-gradient-to-r from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 bg-teal-500/20 rounded-2xl mb-4">
                <stat.icon className="w-7 h-7 text-teal-400" />
              </div>
              <p className="text-4xl md:text-5xl font-bold text-white mb-2">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-slate-400 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
