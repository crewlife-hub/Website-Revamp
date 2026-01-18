"use client";

import { useState, useEffect, useCallback } from "react";
import { signIn, signOut } from "next-auth/react";
import Link from "next/link";
import {
  User,
  Mail,
  Lock,
  LogIn,
  LogOut,
  FileText,
  GraduationCap,
  Plane,
  CheckCircle,
  AlertCircle,
  Loader2,
  UserPlus,
} from "lucide-react";

interface SessionUser {
  name?: string | null;
  email?: string | null;
  isApproved?: boolean;
  controlNumber?: string;
}

export function CrewPassClient() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [mounted, setMounted] = useState(false);
  const [sessionLoading, setSessionLoading] = useState(true);
  const [sessionUser, setSessionUser] = useState<SessionUser | null>(null);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    firstName: "",
    lastName: "",
    phone: "",
    confirmPassword: "",
  });

  const fetchSession = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/session");
      const data = await res.json();
      if (data?.user) {
        setSessionUser(data.user);
      } else {
        setSessionUser(null);
      }
    } catch {
      setSessionUser(null);
    } finally {
      setSessionLoading(false);
    }
  }, []);

  useEffect(() => {
    setMounted(true);
    fetchSession();
  }, [fetchSession]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await signIn?.("credentials", {
        email: formData.email,
        password: formData.password,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid email or password");
      } else {
        // Refetch session after successful login
        await fetchSession();
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOut?.({ redirect: false });
    setSessionUser(null);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          firstName: formData.firstName,
          lastName: formData.lastName,
          phone: formData.phone,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message ?? "Registration failed");
      }

      setSuccess("Account created! You can now sign in.");
      setMode("login");
      setFormData((prev) => ({
        ...prev,
        password: "",
        confirmPassword: "",
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  // Loading state
  if (!mounted || sessionLoading) {
    return (
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 text-center">
        <Loader2 className="w-8 h-8 text-teal-400 animate-spin mx-auto" />
      </div>
    );
  }

  // Logged in view
  if (sessionUser) {
    const isApproved = sessionUser?.isApproved ?? false;

    return (
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto bg-teal-500/20 rounded-full flex items-center justify-center mb-4">
            <User className="w-8 h-8 text-teal-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-1">
            Welcome, {sessionUser?.name ?? 'Crew Member'}
          </h2>
          <p className="text-teal-300 text-sm">{sessionUser?.email ?? ''}</p>
          {sessionUser?.controlNumber && (
            <p className="text-slate-400 text-xs mt-1">
              Control #: {sessionUser.controlNumber}
            </p>
          )}
        </div>

        {isApproved ? (
          <div className="space-y-4">
            <div className="bg-green-500/20 rounded-xl p-4 flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span className="text-green-300 text-sm">Your account is approved</span>
            </div>

            <div className="grid gap-3">
              {[
                { icon: FileText, title: "My Documents", href: "#documents" },
                { icon: GraduationCap, title: "Training Materials", href: "#training" },
                { icon: Plane, title: "Travel Information", href: "#travel" },
              ].map((item) => (
                <button
                  key={item.title}
                  className="flex items-center gap-3 bg-white/5 hover:bg-white/10 rounded-xl p-4 transition-colors w-full text-left"
                >
                  <item.icon className="w-5 h-5 text-teal-400" />
                  <span className="text-white">{item.title}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-amber-500/20 rounded-xl p-6 text-center">
            <AlertCircle className="w-8 h-8 text-amber-400 mx-auto mb-3" />
            <h3 className="text-white font-semibold mb-2">Pending Approval</h3>
            <p className="text-amber-200 text-sm">
              Your account is awaiting approval from our recruitment team. We&apos;ll
              notify you once your access is granted.
            </p>
          </div>
        )}

        <button
          onClick={handleLogout}
          className="w-full mt-6 flex items-center justify-center gap-2 px-6 py-3 bg-red-500/20 text-red-300 rounded-xl font-medium hover:bg-red-500/30 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    );
  }

  // Login/Register forms
  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8">
      {/* Tabs */}
      <div className="flex gap-2 mb-8">
        <button
          onClick={() => {
            setMode("login");
            setError("");
          }}
          className={`flex-1 py-3 rounded-xl font-medium transition-colors ${
            mode === "login"
              ? "bg-teal-500 text-white"
              : "bg-white/5 text-white/70 hover:bg-white/10"
          }`}
        >
          Sign In
        </button>
        <button
          onClick={() => {
            setMode("register");
            setError("");
          }}
          className={`flex-1 py-3 rounded-xl font-medium transition-colors ${
            mode === "register"
              ? "bg-teal-500 text-white"
              : "bg-white/5 text-white/70 hover:bg-white/10"
          }`}
        >
          Register
        </button>
      </div>

      {/* Success Message */}
      {success && (
        <div className="flex items-center gap-2 p-4 bg-green-500/20 text-green-300 rounded-xl mb-6">
          <CheckCircle className="w-5 h-5 shrink-0" />
          <p className="text-sm">{success}</p>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-2 p-4 bg-red-500/20 text-red-300 rounded-xl mb-6">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <p className="text-sm">{error}</p>
        </div>
      )}

      {mode === "login" ? (
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-white/70 mb-2">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-white/40 focus:border-teal-500 focus:outline-none"
                placeholder="your@email.com"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-white/70 mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <input
                type="password"
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-white/40 focus:border-teal-500 focus:outline-none"
                placeholder="••••••••"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-teal-500 to-cyan-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <LogIn className="w-5 h-5" />
                Sign In
              </>
            )}
          </button>
        </form>
      ) : (
        <form onSubmit={handleRegister} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">
                First Name
              </label>
              <input
                type="text"
                name="firstName"
                required
                value={formData.firstName}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-white/40 focus:border-teal-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white/70 mb-2">
                Last Name
              </label>
              <input
                type="text"
                name="lastName"
                required
                value={formData.lastName}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-white/40 focus:border-teal-500 focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-white/70 mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-white/40 focus:border-teal-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-white/70 mb-2">
              Phone
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-white/40 focus:border-teal-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-white/70 mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              required
              minLength={6}
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-white/40 focus:border-teal-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-white/70 mb-2">
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-white/40 focus:border-teal-500 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-teal-500 to-cyan-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <UserPlus className="w-5 h-5" />
                Create Account
              </>
            )}
          </button>
        </form>
      )}

      <p className="text-center text-white/50 text-xs mt-6">
        By signing in, you agree to our terms of service.
      </p>
    </div>
  );
}
