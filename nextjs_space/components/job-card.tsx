"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  Clock,
  Briefcase,
  Ship,
  ChevronRight,
  Languages,
} from "lucide-react";

interface JobCardProps {
  job: {
    id: string;
    title: string;
    department: string;
    cruiseLine: string;
    location?: string | null;
    contractLength?: string | null;
    experienceLevel: string;
    languageRequired: string[];
    salaryRange?: string | null;
  };
  index?: number;
}

export function JobCard({ job, index = 0 }: JobCardProps) {
  const departmentDisplay =
    job?.department?.replace?.("_", " ")?.toLowerCase?.() ?? "";
  const experienceDisplay =
    job?.experienceLevel?.toLowerCase?.()?.replace?.("_", " ") ?? "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-teal-200"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 bg-teal-50 text-teal-700 text-xs font-medium rounded-full capitalize">
              {departmentDisplay}
            </span>
            <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-full capitalize">
              {experienceDisplay}
            </span>
          </div>
          <h3 className="text-lg font-semibold text-slate-900 group-hover:text-teal-600 transition-colors">
            {job?.title ?? "Position Title"}
          </h3>
          <div className="mt-3 space-y-2">
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Ship className="w-4 h-4 text-teal-500" />
              <span>{job?.cruiseLine ?? "Cruise Line"}</span>
            </div>
            {job?.location && (
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <MapPin className="w-4 h-4 text-teal-500" />
                <span>{job.location}</span>
              </div>
            )}
            {job?.contractLength && (
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Clock className="w-4 h-4 text-teal-500" />
                <span>{job.contractLength} contract</span>
              </div>
            )}
            {(job?.languageRequired?.length ?? 0) > 0 && (
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Languages className="w-4 h-4 text-teal-500" />
                <span>{job?.languageRequired?.join?.(', ') ?? ''}</span>
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-col items-end gap-3">
          {job?.salaryRange && (
            <span className="text-sm font-semibold text-teal-600">
              {job.salaryRange}
            </span>
          )}
          <Link
            href={`/jobs/${job?.id ?? ''}`}
            className="flex items-center gap-1 px-4 py-2 bg-teal-50 text-teal-600 rounded-full text-sm font-medium group-hover:bg-teal-600 group-hover:text-white transition-all"
          >
            View Details
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
