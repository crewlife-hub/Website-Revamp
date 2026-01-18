"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  Upload,
  CheckCircle,
  AlertCircle,
  Loader2,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import { DEPARTMENTS, CRUISE_LINES } from "@/lib/constants";

const steps = [
  { id: 1, title: "Personal Info" },
  { id: 2, title: "Experience" },
  { id: 3, title: "Preferences" },
  { id: 4, title: "Documents" },
];

export function ApplicationForm() {
  const searchParams = useSearchParams();
  const jobId = searchParams?.get?.("job") ?? "";

  const [currentStep, setCurrentStep] = useState(1);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [cvFile, setCvFile] = useState<File | null>(null);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    nationality: "",
    dateOfBirth: "",
    address: "",
    city: "",
    country: "",
    highestEducation: "",
    yearsExperience: "",
    previousCruiseExp: false,
    certifications: [] as string[],
    languages: [] as string[],
    preferredDepartments: [] as string[],
    preferredCruiseLines: [] as string[],
    availableFrom: "",
    coverLetter: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleMultiSelect = (name: string, value: string) => {
    setFormData((prev) => {
      const current = prev[name as keyof typeof prev] as string[];
      if (current?.includes?.(value)) {
        return { ...prev, [name]: current?.filter?.((v) => v !== value) ?? [] };
      }
      return { ...prev, [name]: [...(current ?? []), value] };
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCvFile(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      let cvUrl = "";

      // Upload CV if provided
      if (cvFile) {
        const presignedResponse = await fetch("/api/upload/presigned", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fileName: cvFile.name,
            contentType: cvFile.type,
            isPublic: false,
          }),
        });

        if (!presignedResponse.ok) {
          throw new Error("Failed to get upload URL");
        }

        const { uploadUrl, cloud_storage_path } = await presignedResponse.json();

        // Check if Content-Disposition is in signed headers
        const signedHeaders = new URL(uploadUrl).searchParams.get("X-Amz-SignedHeaders") ?? "";
        const headers: HeadersInit = { "Content-Type": cvFile.type };
        if (signedHeaders?.includes?.("content-disposition")) {
          headers["Content-Disposition"] = "attachment";
        }

        const uploadResponse = await fetch(uploadUrl, {
          method: "PUT",
          headers,
          body: cvFile,
        });

        if (!uploadResponse.ok) {
          throw new Error("Failed to upload CV");
        }

        cvUrl = cloud_storage_path;
      }

      // Submit application
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          jobId: jobId || null,
          cvUrl,
          yearsExperience: parseInt(formData.yearsExperience) || 0,
          dateOfBirth: formData.dateOfBirth || null,
          availableFrom: formData.availableFrom || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message ?? "Failed to submit application");
      }

      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong. Please try again."
      );
    }
  };

  if (status === "success") {
    return (
      <div className="text-center py-16">
        <div className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-6">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-4">
          Application Submitted!
        </h2>
        <p className="text-slate-600 text-lg mb-8 max-w-md mx-auto">
          Thank you for applying. Our recruitment team will review your application
          and contact you within 48 hours.
        </p>
        <p className="text-sm text-slate-500">
          Check your email for a confirmation message.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Progress Steps */}
      <div className="flex items-center justify-center mb-12">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <div
              className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold text-sm ${
                currentStep >= step.id
                  ? "bg-teal-500 text-white"
                  : "bg-slate-200 text-slate-500"
              }`}
            >
              {currentStep > step.id ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                step.id
              )}
            </div>
            <span
              className={`ml-2 text-sm font-medium hidden sm:block ${
                currentStep >= step.id ? "text-slate-900" : "text-slate-500"
              }`}
            >
              {step.title}
            </span>
            {index < steps.length - 1 && (
              <div
                className={`w-12 sm:w-24 h-0.5 mx-3 ${
                  currentStep > step.id ? "bg-teal-500" : "bg-slate-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        {/* Step 1: Personal Info */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Personal Information
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  name="firstName"
                  required
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  name="lastName"
                  required
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none"
                />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Phone *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none"
                />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Nationality *
                </label>
                <input
                  type="text"
                  name="nationality"
                  required
                  value={formData.nationality}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Date of Birth
                </label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Address
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Country *
                </label>
                <input
                  type="text"
                  name="country"
                  required
                  value={formData.country}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Experience */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Experience & Qualifications
            </h2>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Highest Education
              </label>
              <select
                name="highestEducation"
                value={formData.highestEducation}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none bg-white"
              >
                <option value="">Select education level</option>
                <option value="High School">High School</option>
                <option value="Diploma">Diploma / Certificate</option>
                <option value="Bachelor's Degree">Bachelor&apos;s Degree</option>
                <option value="Master's Degree">Master&apos;s Degree</option>
                <option value="Doctorate">Doctorate</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Years of Experience in Hospitality/Service Industry
              </label>
              <select
                name="yearsExperience"
                value={formData.yearsExperience}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none bg-white"
              >
                <option value="">Select experience</option>
                <option value="0">No experience</option>
                <option value="1">1 year</option>
                <option value="2">2 years</option>
                <option value="3">3-4 years</option>
                <option value="5">5+ years</option>
                <option value="10">10+ years</option>
              </select>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="previousCruiseExp"
                name="previousCruiseExp"
                checked={formData.previousCruiseExp}
                onChange={handleChange}
                className="w-5 h-5 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
              />
              <label
                htmlFor="previousCruiseExp"
                className="text-slate-700"
              >
                I have previous cruise ship experience
              </label>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Languages Spoken
              </label>
              <div className="flex flex-wrap gap-2">
                {["English", "German", "French", "Spanish", "Italian", "Portuguese", "Mandarin", "Other"].map(
                  (lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => handleMultiSelect("languages", lang)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                        formData.languages?.includes?.(lang)
                          ? "bg-teal-500 text-white"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {lang}
                    </button>
                  )
                )}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Certifications (select all that apply)
              </label>
              <div className="flex flex-wrap gap-2">
                {["STCW", "Food Safety", "First Aid", "Hospitality Diploma", "Culinary Degree", "None"].map(
                  (cert) => (
                    <button
                      key={cert}
                      type="button"
                      onClick={() => handleMultiSelect("certifications", cert)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                        formData.certifications?.includes?.(cert)
                          ? "bg-cyan-500 text-white"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {cert}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Preferences */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Job Preferences
            </h2>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-3">
                Preferred Departments (select up to 3)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {DEPARTMENTS.map((dept) => (
                  <button
                    key={dept.id}
                    type="button"
                    disabled={
                      !formData.preferredDepartments?.includes?.(dept.id) &&
                      (formData.preferredDepartments?.length ?? 0) >= 3
                    }
                    onClick={() => handleMultiSelect("preferredDepartments", dept.id)}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      formData.preferredDepartments?.includes?.(dept.id)
                        ? "bg-teal-500 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    }`}
                  >
                    {dept.name}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-3">
                Preferred Cruise Lines (optional)
              </label>
              <div className="flex flex-wrap gap-2">
                {CRUISE_LINES.map((line) => (
                  <button
                    key={line}
                    type="button"
                    onClick={() => handleMultiSelect("preferredCruiseLines", line)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      formData.preferredCruiseLines?.includes?.(line)
                        ? "bg-cyan-500 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {line}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Available From
              </label>
              <input
                type="date"
                name="availableFrom"
                value={formData.availableFrom}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none"
              />
            </div>
          </div>
        )}

        {/* Step 4: Documents */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Documents & Cover Letter
            </h2>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Upload CV/Resume *
              </label>
              <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center hover:border-teal-500 transition-colors">
                <input
                  type="file"
                  id="cv"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <label
                  htmlFor="cv"
                  className="cursor-pointer flex flex-col items-center gap-2"
                >
                  <Upload className="w-10 h-10 text-slate-400" />
                  {cvFile ? (
                    <span className="text-teal-600 font-medium">{cvFile.name}</span>
                  ) : (
                    <>
                      <span className="text-slate-600">Click to upload your CV</span>
                      <span className="text-sm text-slate-400">
                        PDF, DOC, or DOCX (max 5MB)
                      </span>
                    </>
                  )}
                </label>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Cover Letter (Optional)
              </label>
              <textarea
                name="coverLetter"
                rows={6}
                value={formData.coverLetter}
                onChange={handleChange}
                placeholder="Tell us why you want to work on cruise ships and what makes you a great candidate..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none resize-none"
              />
            </div>
          </div>
        )}

        {/* Error Message */}
        {status === "error" && (
          <div className="flex items-center gap-2 p-4 bg-red-50 text-red-700 rounded-xl mt-6">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <p className="text-sm">{errorMessage}</p>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between mt-10 pt-6 border-t border-slate-200">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={() => setCurrentStep((prev) => prev - 1)}
              className="flex items-center gap-2 px-6 py-3 text-slate-700 font-medium hover:text-teal-600 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              Previous
            </button>
          ) : (
            <div />
          )}

          {currentStep < 4 ? (
            <button
              type="button"
              onClick={() => setCurrentStep((prev) => prev + 1)}
              className="flex items-center gap-2 px-8 py-3 bg-teal-500 text-white rounded-xl font-semibold hover:bg-teal-600 transition-colors"
            >
              Next
              <ChevronRight className="w-5 h-5" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={status === "loading"}
              className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-teal-500 to-cyan-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  Submit Application
                  <CheckCircle className="w-5 h-5" />
                </>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
