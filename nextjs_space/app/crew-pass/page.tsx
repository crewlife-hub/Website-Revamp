import { Suspense } from "react";
import { Anchor, Shield } from "lucide-react";
import { CrewPassClient } from "./_components/crew-pass-client";

export const metadata = {
  title: "Crew Pass Portal",
  description:
    "Secure onboarding portal for approved crew members. Access your documents, training materials, and travel information.",
};

export default function CrewPassPage() {
  return (
    <div className="min-h-screen pt-28 pb-24 bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900">
      <div className="max-w-lg mx-auto px-4">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-teal-500 to-cyan-600 rounded-2xl flex items-center justify-center mb-6">
            <Anchor className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">Crew Pass</h1>
          <p className="text-teal-300">Your Onboarding Portal</p>
          <div className="mt-4 flex items-center justify-center gap-2 text-slate-400 text-sm">
            <Shield className="w-4 h-4" />
            Only approved crew members can access this portal
          </div>
        </div>

        {/* Login/Dashboard */}
        <Suspense fallback={<div className="text-white">Loading...</div>}>
          <CrewPassClient />
        </Suspense>
      </div>
    </div>
  );
}
