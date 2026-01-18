import Image from "next/image";
import Link from "next/link";
import {
  Anchor,
  Ship,
  Users,
  Globe,
  Building,
  ChevronRight,
  CheckCircle,
  ArrowRight,
  Star,
} from "lucide-react";
import { prisma } from "@/lib/db";
import { DEPARTMENTS, IMAGES, COMPANY_INFO } from "@/lib/constants";
import { DepartmentCard } from "@/components/department-card";
import { JobCard } from "@/components/job-card";
import { TestimonialCard } from "@/components/testimonial-card";
import { HeroSection } from "./_components/hero-section";
import { StatsSection } from "./_components/stats-section";
import { ProcessSection } from "./_components/process-section";

export const dynamic = "force-dynamic";

async function getFeaturedJobs() {
  try {
    const jobs = await prisma.job.findMany({
      where: { isActive: true, featured: true },
      take: 4,
      orderBy: { createdAt: "desc" },
    });
    return jobs;
  } catch {
    return [];
  }
}

async function getTestimonials() {
  try {
    const testimonials = await prisma.testimonial.findMany({
      where: { featured: true },
      take: 3,
      orderBy: { createdAt: "desc" },
    });
    return testimonials;
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const [featuredJobs, testimonials] = await Promise.all([
    getFeaturedJobs(),
    getTestimonials(),
  ]);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <HeroSection />

      {/* Partners Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-slate-600 mb-8 text-sm font-medium uppercase tracking-wider">
            Trusted by the World&apos;s Leading Cruise Lines
          </p>
          <div className="flex justify-center">
            <div className="relative h-16 w-full max-w-3xl">
              <Image
                src={IMAGES.logos}
                alt="Our cruise line partners - Royal Caribbean, Costa Cruises, Mein Schiff"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <StatsSection />

      {/* Departments Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 bg-teal-100 text-teal-700 text-sm font-medium rounded-full mb-4">
              Explore Opportunities
            </span>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Departments We <span className="text-teal-600">Recruit</span> For
            </h2>
            <p className="text-slate-600 text-lg">
              From hospitality to entertainment, we place talented professionals
              across all cruise ship departments.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {DEPARTMENTS.map((dept, index) => (
              <DepartmentCard key={dept.id} department={dept} index={index} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/jobs"
              className="inline-flex items-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-full font-semibold hover:bg-slate-800 transition-colors"
            >
              View All Positions
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      {(featuredJobs?.length ?? 0) > 0 && (
        <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
              <div>
                <span className="inline-block px-4 py-1.5 bg-teal-100 text-teal-700 text-sm font-medium rounded-full mb-4">
                  Hot Opportunities
                </span>
                <h2 className="text-4xl font-bold text-slate-900">
                  Featured <span className="text-teal-600">Positions</span>
                </h2>
              </div>
              <Link
                href="/jobs"
                className="text-teal-600 font-medium flex items-center gap-1 hover:gap-2 transition-all mt-4 md:mt-0"
              >
                View all jobs
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {featuredJobs?.map?.((job, index) => (
                <JobCard key={job?.id ?? index} job={job} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Process Section */}
      <ProcessSection />

      {/* Why Choose Us Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 bg-teal-100 text-teal-700 text-sm font-medium rounded-full mb-4">
                Why Choose Us
              </span>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">
                Your Trusted Partner for{" "}
                <span className="text-teal-600">Cruise Careers</span>
              </h2>
              <p className="text-slate-600 text-lg mb-8">
                Since {COMPANY_INFO.founded}, we&apos;ve been connecting talented
                professionals with life-changing opportunities at sea. Our commitment
                to transparency, honesty, and career growth sets us apart.
              </p>
              <div className="space-y-4">
                {[
                  "No agency fees - ever. Our service is 100% free for applicants",
                  "Official hiring partner with major cruise lines",
                  "Full support from application to embarkation",
                  "Visa, medical & document assistance included",
                  "Local Cape Town office with global online support",
                  "We help you build a long-term career, not just find a job",
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-teal-500 shrink-0 mt-0.5" />
                    <span className="text-slate-700">{benefit}</span>
                  </div>
                ))}
              </div>
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/apply"
                  className="px-8 py-4 bg-gradient-to-r from-teal-500 to-cyan-600 text-white rounded-full font-semibold text-center hover:shadow-lg hover:shadow-teal-500/30 transition-all"
                >
                  Start Your Application
                </Link>
                <Link
                  href="/about"
                  className="px-8 py-4 border-2 border-slate-200 text-slate-700 rounded-full font-semibold text-center hover:border-teal-500 hover:text-teal-600 transition-colors"
                >
                  Learn More About Us
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src={IMAGES.services}
                  alt="Professional cruise ship crew members"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-amber-100 rounded-full">
                    <Star className="w-6 h-6 text-amber-500 fill-amber-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-900">4.6/5</p>
                    <p className="text-sm text-slate-600">Trustpilot Rating</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      {(testimonials?.length ?? 0) > 0 && (
        <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-block px-4 py-1.5 bg-teal-100 text-teal-700 text-sm font-medium rounded-full mb-4">
                Success Stories
              </span>
              <h2 className="text-4xl font-bold text-slate-900 mb-4">
                Real <span className="text-teal-600">Crew Stories</span>
              </h2>
              <p className="text-slate-600 text-lg">
                Hear from crew members who launched their maritime careers with us.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials?.map?.((testimonial, index) => (
                <TestimonialCard
                  key={testimonial?.id ?? index}
                  testimonial={testimonial}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-teal-600 to-cyan-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Start Your Adventure?
          </h2>
          <p className="text-teal-100 text-lg mb-10 max-w-2xl mx-auto">
            Join thousands of successful crew members who launched their maritime
            careers with Crew Life at Sea. Your dream job at sea is just one
            application away.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/apply"
              className="px-10 py-4 bg-white text-teal-600 rounded-full font-semibold hover:bg-teal-50 transition-colors"
            >
              Apply Now - It&apos;s Free
            </Link>
            <Link
              href="/contact"
              className="px-10 py-4 border-2 border-white/30 text-white rounded-full font-semibold hover:bg-white/10 transition-colors"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
