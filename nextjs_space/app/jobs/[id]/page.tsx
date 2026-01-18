import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Ship,
  MapPin,
  Clock,
  Briefcase,
  Languages,
  DollarSign,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

interface PageProps {
  params: { id: string };
}

export async function generateMetadata({ params }: PageProps) {
  const job = await prisma.job.findUnique({
    where: { id: params?.id ?? '' },
  }).catch(() => null);

  if (!job) {
    return {
      title: "Job Not Found",
    };
  }

  return {
    title: job?.title ?? 'Job Position',
    description: job?.description?.slice?.(0, 160) ?? '',
  };
}

export default async function JobDetailPage({ params }: PageProps) {
  const job = await prisma.job.findUnique({
    where: { id: params?.id ?? '' },
  }).catch(() => null);

  if (!job) {
    notFound();
  }

  const departmentDisplay = job?.department?.replace?.("_", " ")?.toLowerCase?.() ?? '';
  const experienceDisplay = job?.experienceLevel?.toLowerCase?.()?.replace?.("_", " ") ?? '';

  return (
    <div className="pt-28 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          href="/jobs"
          className="inline-flex items-center gap-2 text-slate-600 hover:text-teal-600 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Jobs
        </Link>

        {/* Job Header */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="px-3 py-1 bg-teal-50 text-teal-700 text-sm font-medium rounded-full capitalize">
              {departmentDisplay}
            </span>
            <span className="px-3 py-1 bg-slate-100 text-slate-600 text-sm font-medium rounded-full capitalize">
              {experienceDisplay} level
            </span>
            {job?.featured && (
              <span className="px-3 py-1 bg-amber-50 text-amber-700 text-sm font-medium rounded-full">
                Featured
              </span>
            )}
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            {job?.title ?? 'Position'}
          </h1>

          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            <div className="flex items-center gap-3 text-slate-600">
              <Ship className="w-5 h-5 text-teal-500" />
              <span>{job?.cruiseLine ?? 'Cruise Line'}</span>
            </div>
            {job?.location && (
              <div className="flex items-center gap-3 text-slate-600">
                <MapPin className="w-5 h-5 text-teal-500" />
                <span>{job.location}</span>
              </div>
            )}
            {job?.contractLength && (
              <div className="flex items-center gap-3 text-slate-600">
                <Clock className="w-5 h-5 text-teal-500" />
                <span>{job.contractLength} contract</span>
              </div>
            )}
            {job?.salaryRange && (
              <div className="flex items-center gap-3 text-slate-600">
                <DollarSign className="w-5 h-5 text-teal-500" />
                <span>{job.salaryRange}</span>
              </div>
            )}
            {(job?.languageRequired?.length ?? 0) > 0 && (
              <div className="flex items-center gap-3 text-slate-600">
                <Languages className="w-5 h-5 text-teal-500" />
                <span>{job?.languageRequired?.join?.(', ') ?? ''}</span>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href={`/apply?job=${job?.id ?? ''}`}
              className="flex-1 flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-teal-500 to-cyan-600 text-white rounded-xl font-semibold hover:shadow-lg transition-shadow"
            >
              Apply for This Position
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Job Description */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-8">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Description</h2>
          <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">
            {job?.description ?? ''}
          </p>
        </div>

        {/* Responsibilities */}
        {(job?.responsibilities?.length ?? 0) > 0 && (
          <div className="bg-white rounded-2xl p-8 shadow-sm mb-8">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">
              Responsibilities
            </h2>
            <ul className="space-y-3">
              {job?.responsibilities?.map?.((item, index) => (
                <li key={index} className="flex items-start gap-3 text-slate-600">
                  <CheckCircle className="w-5 h-5 text-teal-500 shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Requirements */}
        {(job?.requirements?.length ?? 0) > 0 && (
          <div className="bg-white rounded-2xl p-8 shadow-sm mb-8">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">Requirements</h2>
            <ul className="space-y-3">
              {job?.requirements?.map?.((item, index) => (
                <li key={index} className="flex items-start gap-3 text-slate-600">
                  <CheckCircle className="w-5 h-5 text-cyan-500 shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Benefits */}
        {(job?.benefits?.length ?? 0) > 0 && (
          <div className="bg-white rounded-2xl p-8 shadow-sm mb-8">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">Benefits</h2>
            <ul className="space-y-3">
              {job?.benefits?.map?.((item, index) => (
                <li key={index} className="flex items-start gap-3 text-slate-600">
                  <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Apply CTA */}
        <div className="bg-gradient-to-r from-teal-500 to-cyan-600 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">
            Ready to Apply?
          </h2>
          <p className="text-teal-100 mb-6">
            Take the first step towards your dream career at sea.
          </p>
          <Link
            href={`/apply?job=${job?.id ?? ''}`}
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-teal-600 rounded-xl font-semibold hover:bg-teal-50 transition-colors"
          >
            Apply Now - It&apos;s Free
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
