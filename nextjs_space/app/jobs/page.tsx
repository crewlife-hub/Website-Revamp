import { Suspense } from "react";
import { Search } from "lucide-react";
import { prisma } from "@/lib/db";
import { DEPARTMENTS, CRUISE_LINES, EXPERIENCE_LEVELS } from "@/lib/constants";
import { JobCard } from "@/components/job-card";
import { JobFilters } from "./_components/job-filters";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Cruise Ship Jobs",
  description:
    "Browse current cruise ship job openings across Hospitality, Culinary, Entertainment, Technical, and more. Official positions with Royal Caribbean, Costa Cruises, and Mein Schiff.",
};

interface PageProps {
  searchParams: {
    department?: string;
    cruiseLine?: string;
    experience?: string;
    search?: string;
  };
}

async function getJobs(searchParams: PageProps["searchParams"]) {
  try {
    const where: any = { isActive: true };

    if (searchParams?.department) {
      where.department = searchParams.department;
    }
    if (searchParams?.cruiseLine) {
      where.cruiseLine = { contains: searchParams.cruiseLine, mode: "insensitive" };
    }
    if (searchParams?.experience) {
      where.experienceLevel = searchParams.experience;
    }
    if (searchParams?.search) {
      where.OR = [
        { title: { contains: searchParams.search, mode: "insensitive" } },
        { description: { contains: searchParams.search, mode: "insensitive" } },
      ];
    }

    const jobs = await prisma.job.findMany({
      where,
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    });

    return jobs;
  } catch {
    return [];
  }
}

export default async function JobsPage({ searchParams }: PageProps) {
  const jobs = await getJobs(searchParams ?? {});

  return (
    <div>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-4 py-1.5 bg-teal-500/20 text-teal-300 text-sm font-medium rounded-full mb-4">
              Explore Opportunities
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Cruise Ship <span className="text-teal-400">Jobs</span>
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Discover exciting career opportunities with the world&apos;s leading
              cruise lines. Your adventure at sea starts here.
            </p>
          </div>
        </div>
      </section>

      {/* Filters & Jobs Section */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<div>Loading filters...</div>}>
            <JobFilters
              departments={DEPARTMENTS}
              cruiseLines={CRUISE_LINES as unknown as string[]}
              experienceLevels={EXPERIENCE_LEVELS}
              initialFilters={searchParams ?? {}}
            />
          </Suspense>
        </div>
      </section>

      {/* Jobs Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <p className="text-slate-600">
              <span className="font-semibold text-slate-900">{jobs?.length ?? 0}</span>{" "}
              positions found
            </p>
          </div>

          {(jobs?.length ?? 0) > 0 ? (
            <div className="grid md:grid-cols-2 gap-6">
              {jobs?.map?.((job, index) => (
                <JobCard key={job?.id ?? index} job={job} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                No positions found
              </h3>
              <p className="text-slate-600 mb-6">
                Try adjusting your filters or check back later for new opportunities.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
