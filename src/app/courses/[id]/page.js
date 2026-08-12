import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Clock,
  PlayCircle,
  Star,
  Users,
  CheckCircle,
  Sparkles,
} from "lucide-react";

import courseVideos from "@/data/courseVideos";

const courseInfo = {
  "next-js-development": {
    title: "Next.js Development",
    description:
      "Learn Next.js, App Router, routing, components and how to build modern web applications.",
    students: "1200+ Students",
    level: "Beginner",
    rating: "4.9",
  },

  "artificial-intelligence": {
    title: "Artificial Intelligence",
    description:
      "Learn machine learning, neural networks and modern artificial intelligence concepts.",
    students: "850+ Students",
    level: "Intermediate",
    rating: "4.8",
  },

  "data-science": {
    title: "Data Science",
    description:
      "Analyze data and discover useful insights using Python and modern data science tools.",
    students: "700+ Students",
    level: "Intermediate",
    rating: "4.9",
  },

  "react-development": {
    title: "React Development",
    description:
      "Build interactive and professional web applications using React.",
    students: "950+ Students",
    level: "Intermediate",
    rating: "4.8",
  },

  "machine-learning": {
    title: "Machine Learning",
    description:
      "Understand machine learning algorithms and build practical machine learning projects.",
    students: "620+ Students",
    level: "Intermediate",
    rating: "4.7",
  },

  "ui-ux-design": {
    title: "UI/UX Design",
    description:
      "Learn user interface and user experience design principles, wireframing and prototyping.",
    students: "540+ Students",
    level: "Beginner",
    rating: "4.8",
  },

  python: {
    title: "Python",
    description:
      "Learn Python programming, variables, functions, object-oriented programming and projects.",
    students: "900+ Students",
    level: "Beginner",
    rating: "4.9",
  },

  cybersecurity: {
    title: "Cybersecurity",
    description:
      "Learn cybersecurity fundamentals, network security, privacy and practical security concepts.",
    students: "650+ Students",
    level: "Intermediate",
    rating: "4.8",
  },

  "full-stack-web-development": {
    title: "Full Stack Web Development",
    description:
      "Learn HTML, CSS, JavaScript, React and Next.js to build modern websites.",
    students: "1200+ Students",
    level: "Beginner",
    rating: "4.9",
  },
};

function formatDuration(seconds) {
  if (!seconds || seconds <= 0) {
    return "Duration unavailable";
  }

  const totalMinutes = Math.ceil(seconds / 60);

  if (totalMinutes < 60) {
    return `${totalMinutes} min`;
  }

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (minutes === 0) {
    return `${hours} hr`;
  }

  return `${hours} hr ${minutes} min`;
}

function getCourseDuration(lessons) {
  return lessons.reduce(
    (total, lesson) => total + Number(lesson.duration || 0),
    0
  );
}

export default async function CourseDetails({ params }) {
  const { id } = await params;

  const lessons = courseVideos[id] || [];
  const info = courseInfo[id];

  const title =
    info?.title ||
    id
      ?.replaceAll("-", " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());

  const description =
    info?.description ||
    "This course provides complete learning materials and practical lessons.";

  const students = info?.students || "Students";
  const level = info?.level || "Beginner";
  const rating = info?.rating || "4.8";

  const lessonCount = lessons.length;

  const totalDurationSeconds = getCourseDuration(lessons);

  const durationText =
    totalDurationSeconds > 0
      ? formatDuration(totalDurationSeconds)
      : "Duration unavailable";

  return (
    <main className="min-h-screen bg-[#f8f7fc] px-4 py-8">
      <div className="mx-auto max-w-6xl">

        {/* =====================================================
            BACK BUTTON
        ====================================================== */}

        <Link
          href="/courses"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-purple-200 hover:bg-purple-50 hover:text-purple-700"
        >
          <ArrowLeft size={18} />
          Back to Courses
        </Link>


        {/* =====================================================
            COURSE HERO
        ====================================================== */}

        <section className="relative mt-8 overflow-hidden rounded-3xl bg-[#0b0b0f] text-white shadow-xl">

          {/* Decorative purple glow */}

          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-purple-600/30 blur-3xl" />

          <div className="absolute -bottom-32 left-20 h-80 w-80 rounded-full bg-purple-500/20 blur-3xl" />

          <div className="relative px-6 py-10 md:px-10 md:py-14">

            {/* COURSE LEVEL */}

            <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-600/20 px-4 py-1.5 text-sm font-semibold text-purple-200">
              <Sparkles size={15} />
              {level}
            </span>


            {/* TITLE */}

            <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-tight md:text-5xl">
              {title}
            </h1>


            {/* DESCRIPTION */}

            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300 md:text-lg">
              {description}
            </p>


            {/* RATING */}

            <div className="mt-6 flex items-center gap-2">

              <div className="flex items-center gap-1 rounded-lg bg-white/10 px-3 py-2">

                <Star
                  size={17}
                  className="fill-purple-300 text-purple-300"
                />

                <span className="font-bold">
                  {rating}
                </span>

              </div>

              <span className="text-sm text-slate-400">
                Excellent rating
              </span>

            </div>


            {/* HERO CTA */}

            <Link
              href={`/learn/${id}?lesson=1`}
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3.5 font-bold text-white shadow-lg shadow-purple-900/30 transition hover:bg-purple-700 hover:shadow-purple-900/40"
            >
              <PlayCircle size={19} />
              Start Learning
              <ArrowLeft
                size={17}
                className="rotate-180"
              />
            </Link>

          </div>

        </section>


        {/* =====================================================
            COURSE STATS
        ====================================================== */}

        <section className="relative -mt-6 mx-4 rounded-2xl border border-slate-200 bg-white shadow-lg md:mx-8">

          <div className="grid sm:grid-cols-3">

            {/* STUDENTS */}

            <div className="flex items-center gap-4 p-6">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                <Users size={23} />
              </div>

              <div>

                <p className="text-sm text-slate-500">
                  Students
                </p>

                <p className="mt-1 font-bold text-slate-900">
                  {students}
                </p>

              </div>

            </div>


            {/* LESSONS */}

            <div className="flex items-center gap-4 border-t border-slate-200 p-6 sm:border-l sm:border-t-0">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                <BookOpen size={23} />
              </div>

              <div>

                <p className="text-sm text-slate-500">
                  Lessons
                </p>

                <p className="mt-1 font-bold text-slate-900">
                  {lessonCount} Lessons
                </p>

              </div>

            </div>


            {/* DURATION */}

            <div className="flex items-center gap-4 border-t border-slate-200 p-6 sm:border-l sm:border-t-0">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                <Clock size={23} />
              </div>

              <div>

                <p className="text-sm text-slate-500">
                  Total Duration
                </p>

                <p className="mt-1 font-bold text-slate-900">
                  {durationText}
                </p>

              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            LESSONS
        ====================================================== */}

        <section className="mt-12">

          {/* SECTION HEADER */}

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

            <div>

              <p className="text-sm font-semibold uppercase tracking-wide text-purple-600">
                Course Curriculum
              </p>

              <h2 className="mt-1 text-2xl font-bold text-slate-900">
                Course Lessons
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                {lessonCount} lessons available in this course
              </p>

            </div>

            <div className="flex items-center gap-2 rounded-xl bg-purple-50 px-4 py-2.5 text-sm font-semibold text-purple-700">

              <BookOpen size={17} />

              {lessonCount} Lessons

            </div>

          </div>


          {/* LESSON LIST */}

          <div className="mt-6 space-y-4">

            {lessons.map((lesson) => (

              <Link
                key={lesson.id}
                href={`/learn/${id}?lesson=${lesson.id}`}
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-purple-200 hover:shadow-lg"
              >

                <div className="flex min-w-0 items-center gap-4">

                  {/* LESSON ICON */}

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600 transition group-hover:bg-purple-600 group-hover:text-white">

                    <PlayCircle size={25} />

                  </div>


                  {/* LESSON DETAILS */}

                  <div className="min-w-0">

                    <p className="text-xs font-bold uppercase tracking-wide text-purple-600">
                      Lesson {lesson.id}
                    </p>

                    <h3 className="mt-1 truncate font-bold text-slate-900 transition group-hover:text-purple-700">
                      {lesson.title}
                    </h3>

                    {lesson.duration && (
                      <div className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">

                        <Clock size={14} />

                        {formatDuration(lesson.duration)}

                      </div>
                    )}

                  </div>

                </div>


                {/* WATCH BUTTON */}

                <div className="ml-4 hidden shrink-0 items-center gap-2 rounded-xl bg-purple-50 px-4 py-2.5 text-sm font-semibold text-purple-700 transition group-hover:bg-purple-600 group-hover:text-white sm:flex">

                  Watch Lesson

                  <ArrowLeft
                    size={16}
                    className="rotate-180"
                  />

                </div>

              </Link>

            ))}

          </div>


          {/* NO LESSONS */}

          {lessons.length === 0 && (

            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-50 text-purple-500">

                <BookOpen size={32} />

              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                No lessons found
              </h3>

              <p className="mt-2 text-slate-500">
                This course does not have any lessons yet.
              </p>

            </div>

          )}

        </section>


        {/* =====================================================
            START LEARNING CTA
        ====================================================== */}

        <section className="relative mt-10 overflow-hidden rounded-3xl bg-purple-50 p-8 md:p-10">

          {/* Glow */}

          <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-purple-200/60 blur-3xl" />

          <div className="relative text-center">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-600 text-white shadow-lg shadow-purple-200">

              <PlayCircle size={27} />

            </div>


            <h2 className="mt-5 text-2xl font-bold text-slate-900">
              Ready to start learning?
            </h2>

            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-600">
              Please log in to your SmartLMS account before
              accessing the course learning videos.
            </p>


            <Link
              href={`/learn/${id}?lesson=1`}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-7 py-3.5 font-bold text-white shadow-lg shadow-purple-200 transition hover:bg-purple-700"
            >
              <PlayCircle size={19} />
              Start Learning
              <ArrowLeft
                size={17}
                className="rotate-180"
              />
            </Link>

          </div>

        </section>


        {/* =====================================================
            BOTTOM NOTE
        ====================================================== */}

        <div className="mb-8 mt-8 flex items-center justify-center gap-2 text-center text-xs text-slate-400">

          <CheckCircle
            size={15}
            className="text-purple-500"
          />

          Complete all lessons to track your progress
          and earn your certificate.

        </div>

      </div>
    </main>
  );
}