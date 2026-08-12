"use client";

import Link from "next/link";
import {
  BookOpen,
  Users,
  ArrowRight,
  Star,
} from "lucide-react";

import courseVideos from "@/data/courseVideos";

const courses = [
  {
    id: "full-stack-web-development",
    title: "Full Stack Web Development",
    description:
      "Learn HTML, CSS, JavaScript, React and Next.js to build modern websites.",
    students: "1200+ Students",
    level: "Beginner",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "artificial-intelligence",
    title: "Artificial Intelligence",
    description:
      "Learn machine learning, neural networks and modern AI concepts.",
    students: "850+ Students",
    level: "Intermediate",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "data-science",
    title: "Data Science",
    description:
      "Analyze data and discover insights using Python and modern data tools.",
    students: "700+ Students",
    level: "Intermediate",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "react-development",
    title: "React Development",
    description:
      "Build interactive and professional web applications using React.",
    students: "950+ Students",
    level: "Intermediate",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    description:
      "Understand machine learning algorithms and build practical ML projects.",
    students: "620+ Students",
    level: "Intermediate",
    rating: "4.7",
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    description:
      "Learn user interface and user experience design principles.",
    students: "540+ Students",
    level: "Beginner",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80",
  },
];

function formatDuration(totalMinutes) {
  if (!totalMinutes || totalMinutes <= 0) {
    return "Duration unavailable";
  }

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours === 0) {
    return `${minutes} min`;
  }

  if (minutes === 0) {
    return `${hours} ${hours === 1 ? "hr" : "hrs"}`;
  }

  return `${hours} ${hours === 1 ? "hr" : "hrs"} ${minutes} min`;
}

export default function Courses() {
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
              <BookOpen size={21} />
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
            href="/dashboard"
            className="hidden rounded-xl bg-[#0b0b0f] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-600 sm:block"
          >
            Dashboard
          </Link>

        </div>
      </header>

      {/* ==========================================
          HERO
      ========================================== */}

      <section className="relative overflow-hidden bg-[#0b0b0f] px-6 py-16 text-white">

        <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-purple-600/30 blur-3xl" />

        <div className="absolute -bottom-40 left-20 h-80 w-80 rounded-full bg-purple-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">

          <p className="font-semibold text-purple-300">
            SmartLMS Learning
          </p>

          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
            Explore Courses
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
            Choose from professional courses and build the
            technical skills you need for your future.
          </p>

          <div className="mt-8 flex justify-center">
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-5 py-2.5 text-sm font-semibold text-slate-200 backdrop-blur">
              <BookOpen
                size={17}
                className="text-purple-300"
              />

              {courses.length} Professional Courses
            </div>
          </div>

        </div>
      </section>

      {/* ==========================================
          COURSES
      ========================================== */}

      <section className="mx-auto max-w-7xl px-6 py-14">

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {courses.map((course) => {

            const lessons =
              courseVideos[course.id] || [];

            const lessonCount = lessons.length;

            const totalMinutes = lessons.reduce(
              (total, lesson) =>
                total + (Number(lesson.duration) || 0),
              0
            );

            const totalDuration =
              formatDuration(totalMinutes);

            return (
              <div
                key={course.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:border-purple-200 hover:shadow-xl"
              >

                {/* IMAGE */}

                <div className="relative h-52 overflow-hidden">

                  <img
                    src={course.image}
                    alt={course.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-purple-700">
                    {course.level}
                  </span>

                </div>

                {/* CONTENT */}

                <div className="p-6">

                  <h2 className="text-2xl font-bold text-slate-900">
                    {course.title}
                  </h2>

                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">
                    {course.description}
                  </p>

                  {/* RATING */}

                  <div className="mt-5 flex items-center gap-1">

                    <Star
                      size={16}
                      className="fill-purple-500 text-purple-500"
                    />

                    <span className="text-sm font-bold text-slate-800">
                      {course.rating}
                    </span>

                    <span className="ml-1 text-sm text-slate-400">
                      Excellent rating
                    </span>

                  </div>

                  {/* INFO */}

                  <div className="mt-5 grid grid-cols-2 gap-3">

                    <div className="rounded-xl bg-purple-50 p-3">

                      <div className="flex items-center gap-2 text-purple-600">

                        <Users size={15} />

                        <span className="text-xs">
                          Students
                        </span>

                      </div>

                      <p className="mt-1 text-sm font-bold text-slate-800">
                        {course.students}
                      </p>

                    </div>

                    <div className="rounded-xl bg-purple-50 p-3">

                      <div className="flex items-center gap-2 text-purple-600">

                        <BookOpen size={15} />

                        <span className="text-xs">
                          Lessons
                        </span>

                      </div>

                      <p className="mt-1 text-sm font-bold text-slate-800">
                        {lessonCount} Lessons
                      </p>

                    </div>

                  </div>

                  <p className="mt-4 text-sm text-slate-500">
                    Duration:{" "}
                    <span className="font-semibold text-slate-700">
                      {totalDuration}
                    </span>
                  </p>

                  {/* BUTTON */}

                  <Link
                    href={`/courses/${course.id}`}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 py-3 font-semibold text-white transition hover:bg-purple-700"
                  >
                    View Course Details
                    <ArrowRight size={18} />
                  </Link>

                </div>

              </div>
            );
          })}

        </div>

      </section>

    </main>
  );
}