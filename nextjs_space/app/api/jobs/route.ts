export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const department = searchParams.get("department");
    const cruiseLine = searchParams.get("cruiseLine");
    const experience = searchParams.get("experience");

    const where: any = { isActive: true };

    if (department) {
      where.department = department;
    }
    if (cruiseLine) {
      where.cruiseLine = { contains: cruiseLine, mode: "insensitive" };
    }
    if (experience) {
      where.experienceLevel = experience;
    }

    const jobs = await prisma.job.findMany({
      where,
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    });

    return NextResponse.json(jobs);
  } catch (error) {
    console.error("Error fetching jobs:", error);
    return NextResponse.json(
      { message: "Failed to fetch jobs" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const job = await prisma.job.create({
      data: {
        title: body?.title ?? "",
        department: body?.department ?? "HOSPITALITY",
        cruiseLine: body?.cruiseLine ?? "",
        location: body?.location ?? null,
        contractLength: body?.contractLength ?? null,
        description: body?.description ?? "",
        responsibilities: body?.responsibilities ?? [],
        requirements: body?.requirements ?? [],
        benefits: body?.benefits ?? [],
        salaryRange: body?.salaryRange ?? null,
        experienceLevel: body?.experienceLevel ?? "ENTRY",
        languageRequired: body?.languageRequired ?? [],
        featured: body?.featured ?? false,
      },
    });

    return NextResponse.json(job, { status: 201 });
  } catch (error) {
    console.error("Error creating job:", error);
    return NextResponse.json(
      { message: "Failed to create job" },
      { status: 500 }
    );
  }
}
