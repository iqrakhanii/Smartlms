"use client";

import Link from "next/link";
import { useState } from "react";

import {
  BookOpen,
  User,
  Mail,
  Lock,
  ArrowRight,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    if (!fullName.trim()) {
      setError("Please enter your full name.");
      setLoading(false);
      return;
    }

    if (!studentId.trim()) {
      setError("Please enter your student ID.");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      setLoading(false);
      return;
    }

    try {
      const supabase = createClient();

      const { data, error: signUpError } =
        await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: fullName.trim(),
              student_id: studentId.trim(),
            },
          },
        });

      if (signUpError) {
        setError(signUpError.message);
        setLoading(false);
        return;
      }

      if (!data.user) {
        setError("Account could not be created.");
        setLoading(false);
        return;
      }

      localStorage.setItem(
        "smartlms_registered",
        "true"
      );

      window.location.href = "/login";

    } catch (err) {
      console.error("Registration error:", err);

      setError(
        "Something went wrong. Please try again."
      );

      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f8f7fc]">

      <div className="grid min-h-screen lg:grid-cols-2">

        {/* LEFT */}

        <div className="relative hidden overflow-hidden bg-[#0b0b0f] p-12 text-white lg:flex lg:flex-col lg:justify-between">

          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-purple-600/30 blur-3xl" />

          <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl" />

          <div className="relative">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-600">
                <BookOpen size={23} />
              </div>

              <div>
                <h2 className="font-bold">
                  SmartLMS
                </h2>

                <p className="text-xs text-slate-400">
                  Learning Platform
                </p>
              </div>

            </div>

            <div className="mt-20">

              <p className="font-semibold text-purple-300">
                Start Learning 🚀
              </p>

              <h1 className="mt-3 text-4xl font-bold leading-tight">
                Build your skills. Achieve your goals.
              </h1>

              <p className="mt-5 max-w-md leading-7 text-slate-400">
                Create your SmartLMS account and start
                learning professional skills through
                interactive courses and projects.
              </p>

              <div className="mt-8 space-y-4">

                {[
                  "Track your learning progress",
                  "Complete professional courses",
                  "Earn certificates",
                ].map((item) => (

                  <div
                    key={item}
                    className="flex items-center gap-3"
                  >

                    <CheckCircle
                      size={19}
                      className="text-purple-400"
                    />

                    <span className="text-sm text-slate-300">
                      {item}
                    </span>

                  </div>

                ))}

              </div>

            </div>

          </div>

          <p className="relative text-sm text-slate-500">
            © 2026 SmartLMS. All rights reserved.
          </p>

        </div>

        {/* RIGHT */}

        <div className="bg-white p-7 sm:p-10 lg:p-12">

          <div className="mx-auto max-w-md">

            {/* MOBILE LOGO */}

            <div className="lg:hidden">

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-600 text-white">
                  <BookOpen size={23} />
                </div>

                <div>
                  <h2 className="font-bold text-slate-900">
                    SmartLMS
                  </h2>

                  <p className="text-xs text-slate-500">
                    Learning Platform
                  </p>
                </div>

              </div>

            </div>

            {/* HEADING */}

            <div className="mt-8 lg:mt-4">

              <p className="text-sm font-semibold text-purple-600">
                Student Registration
              </p>

              <h1 className="mt-2 text-3xl font-bold text-slate-900">
                Create your account
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Join SmartLMS and start your learning journey.
              </p>

            </div>

            {/* ERROR */}

            {error && (
              <div className="mt-6 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">

                <AlertCircle size={18} />

                {error}

              </div>
            )}

            {/* FORM */}

            <form
              onSubmit={handleRegister}
              className="mt-7 space-y-5"
            >

              {/* FULL NAME */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Full Name
                </label>

                <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-4 focus-within:border-purple-500 focus-within:bg-white">

                  <User
                    size={18}
                    className="text-slate-400"
                  />

                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) =>
                      setFullName(e.target.value)
                    }
                    required
                    className="w-full bg-transparent px-3 py-3 text-sm outline-none"
                  />

                </div>

              </div>

              {/* STUDENT ID */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Student ID
                </label>

                <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-4 focus-within:border-purple-500 focus-within:bg-white">

                  <User
                    size={18}
                    className="text-slate-400"
                  />

                  <input
                    type="text"
                    placeholder="Enter your student ID"
                    value={studentId}
                    onChange={(e) =>
                      setStudentId(e.target.value)
                    }
                    required
                    className="w-full bg-transparent px-3 py-3 text-sm outline-none"
                  />

                </div>

              </div>

              {/* EMAIL */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email Address
                </label>

                <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-4 focus-within:border-purple-500 focus-within:bg-white">

                  <Mail
                    size={18}
                    className="text-slate-400"
                  />

                  <input
                    type="email"
                    placeholder="student@example.com"
                    value={email}
                    onChange={(e) =>
                      setEmail(e.target.value)
                    }
                    required
                    className="w-full bg-transparent px-3 py-3 text-sm outline-none"
                  />

                </div>

              </div>

              {/* PASSWORD */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Password
                </label>

                <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-4 focus-within:border-purple-500 focus-within:bg-white">

                  <Lock
                    size={18}
                    className="text-slate-400"
                  />

                  <input
                    type="password"
                    placeholder="Create a password"
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                    required
                    className="w-full bg-transparent px-3 py-3 text-sm outline-none"
                  />

                </div>

                <p className="mt-1.5 text-xs text-slate-400">
                  Minimum 6 characters
                </p>

              </div>

              {/* CONFIRM */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Confirm Password
                </label>

                <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-4 focus-within:border-purple-500 focus-within:bg-white">

                  <Lock
                    size={18}
                    className="text-slate-400"
                  />

                  <input
                    type="password"
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(e) =>
                      setConfirmPassword(e.target.value)
                    }
                    required
                    className="w-full bg-transparent px-3 py-3 text-sm outline-none"
                  />

                </div>

              </div>

              {/* BUTTON */}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 py-3.5 text-sm font-bold text-white transition hover:bg-purple-700 disabled:opacity-60"
              >

                {loading
                  ? "Creating Account..."
                  : "Create Account"}

                {!loading && (
                  <ArrowRight size={18} />
                )}

              </button>

            </form>

            {/* LOGIN */}

            <div className="mt-8 text-center">

              <p className="text-sm text-slate-500">

                Already have an account?{" "}

                <Link
                  href="/login"
                  className="font-bold text-purple-600 hover:text-purple-700"
                >
                  Sign In
                </Link>

              </p>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}