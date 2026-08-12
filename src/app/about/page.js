import Link from "next/link";

import {
  BookOpen,
  Users,
  Award,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#f8f7fc]">

      {/* ==========================================
          HEADER
      ========================================== */}

      <header className="border-b border-slate-200 bg-white">

        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

          <Link
            href="/"
            className="flex items-center gap-3"
          >

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600 text-white shadow-lg shadow-purple-200">
              <BookOpen size={22} />
            </div>

            <div>
              <h1 className="font-bold text-slate-900">
                SmartLMS
              </h1>

              <p className="text-xs text-slate-500">
                Learning Platform
              </p>
            </div>

          </Link>

          <Link
            href="/courses"
            className="rounded-xl bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-700"
          >
            Explore Courses
          </Link>

        </div>

      </header>

      {/* ==========================================
          HERO
      ========================================== */}

      <section className="relative overflow-hidden bg-[#0b0b0f] px-6 py-20 text-white">

        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-purple-600/30 blur-3xl" />

        <div className="absolute -bottom-40 left-10 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">

          <p className="font-semibold text-purple-300">
            About SmartLMS
          </p>

          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
            Learn. Practice. Grow.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            SmartLMS is a modern learning platform designed
            to help students develop practical technical
            skills through structured courses, lessons and
            progress tracking.
          </p>

        </div>

      </section>

      {/* ==========================================
          FEATURES
      ========================================== */}

      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-16 md:grid-cols-3">

        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg">

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
            <BookOpen size={24} />
          </div>

          <h2 className="mt-5 text-xl font-bold text-slate-900">
            Quality Courses
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Learn web development, artificial intelligence,
            data science and other modern technologies.
          </p>

        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg">

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
            <Users size={24} />
          </div>

          <h2 className="mt-5 text-xl font-bold text-slate-900">
            Student Focused
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Track your learning progress and continue lessons
            whenever you are ready.
          </p>

        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg">

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
            <Award size={24} />
          </div>

          <h2 className="mt-5 text-xl font-bold text-slate-900">
            Earn Certificates
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Complete courses and celebrate your achievements
            with professional course certificates.
          </p>

        </div>

      </section>

      {/* ==========================================
          WHY SMARTLMS
      ========================================== */}

      <section className="mx-auto max-w-6xl px-6 pb-16">

        <div className="grid gap-10 rounded-3xl bg-white p-8 shadow-sm md:grid-cols-2 md:p-12">

          <div>

            <p className="font-semibold text-purple-600">
              Why SmartLMS?
            </p>

            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              Everything you need to keep learning.
            </h2>

            <p className="mt-4 leading-7 text-slate-500">
              SmartLMS combines structured courses,
              video lessons and progress tracking into
              one simple learning experience.
            </p>

          </div>

          <div className="space-y-4">

            {[
              "Structured learning courses",
              "Video-based lessons",
              "Automatic progress tracking",
              "Course completion certificates",
            ].map((item) => (

              <div
                key={item}
                className="flex items-center gap-3 rounded-xl bg-purple-50 p-4"
              >

                <CheckCircle
                  size={20}
                  className="shrink-0 text-purple-600"
                />

                <span className="font-medium text-slate-700">
                  {item}
                </span>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ==========================================
          CTA
      ========================================== */}

      <section className="mx-6 mb-16 overflow-hidden rounded-3xl bg-[#0b0b0f] px-8 py-14 text-center text-white">

        <p className="font-semibold text-purple-300">
          Start your journey
        </p>

        <h2 className="mt-2 text-3xl font-bold">
          Ready to start learning?
        </h2>

        <p className="mt-3 text-slate-400">
          Explore our courses and begin your learning journey.
        </p>

        <Link
          href="/courses"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-700"
        >
          Explore Courses
          <ArrowRight size={18} />
        </Link>

      </section>

    </main>
  );
}