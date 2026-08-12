"use client";

import Link from "next/link";
import { useState } from "react";

import {
  BookOpen,
  Mail,
  Lock,
  ArrowRight,
  AlertCircle,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    const cleanEmail = email.trim();

    if (!cleanEmail) {
      setError("Please enter your email address.");
      setLoading(false);
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      setLoading(false);
      return;
    }

    try {
      const supabase = createClient();

      const { data, error: loginError } =
        await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });

      if (loginError) {
        console.error("SUPABASE LOGIN ERROR:", loginError);

        setError(
          loginError.message || "Unable to sign in. Please try again."
        );

        setLoading(false);
        return;
      }

      if (!data?.user) {
        setError("Login failed. No user account was returned.");
        setLoading(false);
        return;
      }

      const user = data.user;

      const fullName =
        user.user_metadata?.full_name ||
        user.user_metadata?.name ||
        "Student";

      const studentId =
        user.user_metadata?.student_id ||
        "N/A";

      /*
       * Save SmartLMS login information.
       */
      localStorage.setItem(
        "smartlms_logged_in",
        "true"
      );

      localStorage.setItem(
        "smartlms_student_name",
        fullName
      );

      localStorage.setItem(
        "smartlms_student_id",
        studentId
      );

      localStorage.setItem(
        "smartlms_student_email",
        user.email || cleanEmail
      );

      /*
       * Login successful.
       */
      window.location.replace("/dashboard");

    } catch (err) {
      console.error("LOGIN EXCEPTION:", err);

      setError(
        err?.message ||
          "Unable to connect to Supabase. Please check your connection and try again."
      );

      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f8f7fc] p-4 sm:p-6 lg:p-10">

      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-6xl overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-2">

        {/* LEFT */}

        <div className="relative hidden overflow-hidden bg-[#0b0b0f] p-12 text-white lg:flex lg:flex-col lg:justify-between">

          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-purple-600/30 blur-3xl" />

          <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl" />

          <div className="relative">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-600 shadow-lg shadow-purple-900/30">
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
                Welcome Back 👋
              </p>

              <h1 className="mt-3 text-4xl font-bold leading-tight">
                Continue your learning journey.
              </h1>

              <p className="mt-5 max-w-md leading-7 text-slate-400">
                Sign in to access your courses,
                track your progress, complete
                lessons and earn certificates.
              </p>

            </div>

          </div>

          <p className="relative text-sm text-slate-500">
            © 2026 SmartLMS. All rights reserved.
          </p>

        </div>

        {/* RIGHT */}

        <div className="p-7 sm:p-10 lg:p-12">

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

            <div className="mt-8 lg:mt-16">

              <p className="text-sm font-semibold text-purple-600">
                Student Login
              </p>

              <h1 className="mt-2 text-3xl font-bold text-slate-900">
                Welcome back
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Sign in to continue learning.
              </p>

            </div>

            {/* ERROR */}

            {error && (
              <div className="mt-6 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">

                <AlertCircle
                  size={18}
                  className="mt-0.5 shrink-0"
                />

                <span>{error}</span>

              </div>
            )}

            {/* FORM */}

            <form
              onSubmit={handleLogin}
              className="mt-8 space-y-5"
            >

              {/* EMAIL */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email Address
                </label>

                <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-4 transition focus-within:border-purple-500 focus-within:bg-white">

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
                    autoComplete="email"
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

                <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-4 transition focus-within:border-purple-500 focus-within:bg-white">

                  <Lock
                    size={18}
                    className="text-slate-400"
                  />

                  <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                    autoComplete="current-password"
                    required
                    className="w-full bg-transparent px-3 py-3 text-sm outline-none"
                  />

                </div>

              </div>

              {/* LOGIN BUTTON */}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 py-3.5 text-sm font-bold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
              >

                {loading
                  ? "Signing In..."
                  : "Sign In"}

                {!loading && (
                  <ArrowRight size={18} />
                )}

              </button>

            </form>

            {/* REGISTER */}

            <div className="mt-8 text-center">

              <p className="text-sm text-slate-500">

                Don't have an account?{" "}

                <Link
                  href="/register"
                  className="font-bold text-purple-600 hover:text-purple-700"
                >
                  Create Account
                </Link>

              </p>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}