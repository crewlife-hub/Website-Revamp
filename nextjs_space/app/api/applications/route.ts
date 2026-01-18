export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      firstName,
      lastName,
      email,
      phone,
      nationality,
      dateOfBirth,
      address,
      city,
      country,
      highestEducation,
      yearsExperience,
      previousCruiseExp,
      certifications,
      languages,
      preferredDepartments,
      preferredCruiseLines,
      availableFrom,
      cvUrl,
      coverLetter,
      jobId,
    } = body ?? {};

    if (!firstName || !lastName || !email || !phone || !nationality || !country) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    // Create application
    const application = await prisma.application.create({
      data: {
        firstName,
        lastName,
        email,
        phone,
        nationality,
        dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
        address: address ?? null,
        city: city ?? null,
        country,
        highestEducation: highestEducation ?? null,
        yearsExperience: yearsExperience ?? null,
        previousCruiseExp: previousCruiseExp ?? false,
        certifications: certifications ?? [],
        languages: languages ?? [],
        preferredDepartments: preferredDepartments ?? [],
        preferredCruiseLines: preferredCruiseLines ?? [],
        availableFrom: availableFrom ? new Date(availableFrom) : null,
        cvUrl: cvUrl ?? null,
        coverLetter: coverLetter ?? null,
        jobId: jobId ?? null,
      },
    });

    // Send notification email
    try {
      const appUrl = process.env.NEXTAUTH_URL ?? "";
      const appName = appUrl ? new URL(appUrl)?.hostname?.split?.(".")?.[0] ?? "CrewLife" : "CrewLife";

      const htmlBody = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #0d9488; border-bottom: 2px solid #0d9488; padding-bottom: 10px;">
            New Job Application Received
          </h2>
          <div style="background: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 10px 0;"><strong>Name:</strong> ${firstName} ${lastName}</p>
            <p style="margin: 10px 0;"><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p style="margin: 10px 0;"><strong>Phone:</strong> ${phone}</p>
            <p style="margin: 10px 0;"><strong>Nationality:</strong> ${nationality}</p>
            <p style="margin: 10px 0;"><strong>Country:</strong> ${country}</p>
            <p style="margin: 10px 0;"><strong>Experience:</strong> ${yearsExperience ?? 0} years</p>
            <p style="margin: 10px 0;"><strong>Previous Cruise Exp:</strong> ${previousCruiseExp ? "Yes" : "No"}</p>
            <p style="margin: 10px 0;"><strong>Preferred Departments:</strong> ${preferredDepartments?.join?.(', ') ?? 'Not specified'}</p>
          </div>
          <p style="color: #666; font-size: 12px;">
            Submitted at: ${new Date().toLocaleString()}
          </p>
        </div>
      `;

      await fetch("https://apps.abacus.ai/api/sendNotificationEmail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          deployment_token: process.env.ABACUSAI_API_KEY,
          subject: `New Application: ${firstName} ${lastName}`,
          body: htmlBody,
          is_html: true,
          recipient_email: "crewlife@seainfogroup.com",
          sender_email: appUrl ? `noreply@${new URL(appUrl)?.hostname ?? 'crewlifeatsea.com'}` : "noreply@crewlifeatsea.com",
          sender_alias: appName,
        }),
      });
    } catch (emailError) {
      console.error("Email notification failed:", emailError);
    }

    return NextResponse.json(
      { message: "Application submitted successfully", id: application.id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Application error:", error);
    return NextResponse.json(
      { message: "Failed to submit application" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const applications = await prisma.application.findMany({
      orderBy: { createdAt: "desc" },
      take: 100,
    });

    return NextResponse.json(applications);
  } catch (error) {
    console.error("Error fetching applications:", error);
    return NextResponse.json(
      { message: "Failed to fetch applications" },
      { status: 500 }
    );
  }
}
