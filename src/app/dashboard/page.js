"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  BookOpen,
  CheckCircle,
  BarChart3,
  Trophy,
  Clock,
  Award,
  PlayCircle,
  ArrowRight,
  Bell,
  Search,
  LayoutDashboard,
  LogOut,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

const courses = [
  {
    name: "Next.js Development",
    category: "Web Development",
    totalLessons: 5,
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Artificial Intelligence",
    category: "AI & Machine Learning",
    totalLessons: 5,
    image:
      "https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Data Science",
    category: "Data & Analytics",
    totalLessons: 5,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "React Development",
    category: "Frontend Development",
    totalLessons: 5,
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Machine Learning",
    category: "Artificial Intelligence",
    totalLessons: 5,
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "UI/UX Design",
    category: "Design",
    totalLessons: 5,
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80",
  },
];

const getCourseId = (courseName) => {
  return courseName
    .toLowerCase()
    .replaceAll("/", "-")
    .replaceAll(" ", "-");
};

export default function Dashboard() {
  const router = useRouter();

  const [courseProgress, setCourseProgress] = useState({});
  const [completedCourses, setCompletedCourses] = useState([]);

  const [userName, setUserName] = useState("Student");
  const [userEmail, setUserEmail] = useState("");
  const [authChecked, setAuthChecked] = useState(false);

  // =====================================================
  // CHECK LOGIN
  // =====================================================

  useEffect(() => {
    const checkLogin = () => {
      const loggedIn = localStorage.getItem("smartlms_logged_in");

      if (loggedIn !== "true") {
        router.replace("/login");
        return;
      }

      const savedName = localStorage.getItem("smartlms_student_name");
      const savedEmail = localStorage.getItem("smartlms_student_email");

      setUserName(savedName || "Student");
      setUserEmail(savedEmail || "");

      setAuthChecked(true);
    };

    checkLogin();
  }, [router]);

  // =====================================================
  // LOAD COURSE PROGRESS
  // =====================================================

  useEffect(() => {
    if (!authChecked) return;

    const loadProgress = () => {
      const progressData = {};
      const finishedCourses = [];

      courses.forEach((course) => {
        const courseId = getCourseId(course.name);

        const storageKey = `smartlms_progress_${courseId}`;

        const savedProgress = localStorage.getItem(storageKey);

        let completedLessons = [];

        if (savedProgress) {
          try {
            const parsed = JSON.parse(savedProgress);

            if (Array.isArray(parsed)) {
              completedLessons = parsed;
            } else if (
              parsed &&
              Array.isArray(parsed.completedLessons)
            ) {
              completedLessons = parsed.completedLessons;
            }
          } catch (error) {
            console.error("PROGRESS LOAD ERROR:", error);
          }
        }

        completedLessons = [
          ...new Set(
            completedLessons.map((lesson) => Number(lesson))
          ),
        ].filter(
          (lesson) =>
            Number.isInteger(lesson) &&
            lesson >= 1 &&
            lesson <= course.totalLessons
        );

        const completedCount = completedLessons.length;

        const progress = Math.min(
          100,
          Math.round(
            (completedCount / course.totalLessons) * 100
          )
        );

        progressData[courseId] = {
          completedLessons,
          completedCount,
          progress,
        };

        if (completedCount >= course.totalLessons) {
          finishedCourses.push(courseId);
        }
      });

      setCourseProgress(progressData);
      setCompletedCourses(finishedCourses);
    };

    loadProgress();

    window.addEventListener(
      "smartlms_progress_updated",
      loadProgress
    );

    window.addEventListener("focus", loadProgress);

    window.addEventListener("storage", loadProgress);

    return () => {
      window.removeEventListener(
        "smartlms_progress_updated",
        loadProgress
      );

      window.removeEventListener("focus", loadProgress);

      window.removeEventListener("storage", loadProgress);
    };
  }, [authChecked]);

  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = async () => {
    try {
      const supabase = createClient();

      await supabase.auth.signOut({
        scope: "local",
      });
    } catch (error) {
      console.error("SUPABASE LOGOUT ERROR:", error);
    }

    localStorage.removeItem("smartlms_logged_in");
    localStorage.removeItem("smartlms_student_name");
    localStorage.removeItem("smartlms_student_id");
    localStorage.removeItem("smartlms_student_email");
    localStorage.removeItem("smartlms_certificate_course");

    router.replace("/login");
  };

  // =====================================================
  // OPEN CERTIFICATE
  // =====================================================

  const openCertificate = (courseId) => {
    if (!courseId) return;

    // Save course for certificate page
    localStorage.setItem(
      "smartlms_certificate_course",
      courseId
    );

    // IMPORTANT:
    // Your route is:
    // src/app/certificates/page.js
    //
    // Therefore the URL is:
    // /certificates

    router.push(
      `/certificates?course=${encodeURIComponent(courseId)}`
    );
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (!authChecked) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7f5ff]">
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-600 text-white shadow-lg">
            <BookOpen size={26} />
          </div>

          <p className="mt-4 text-sm font-semibold text-slate-700">
            Checking your account...
          </p>
        </div>
      </main>
    );
  }

  // =====================================================
  // DASHBOARD DATA
  // =====================================================

  const userInitial =
    userName?.charAt(0)?.toUpperCase() || "S";

  const enrolledCount = courses.length;

  const completedCount = completedCourses.length;

  const certificateCount = completedCourses.length;

  const totalProgress = courses.reduce(
    (total, course) => {
      const courseId = getCourseId(course.name);

      return (
        total +
        (courseProgress[courseId]?.progress || 0)
      );
    },
    0
  );

  const averageProgress =
    courses.length > 0
      ? Math.round(totalProgress / courses.length)
      : 0;

  const stats = [
    {
      title: "Courses Enrolled",
      value: enrolledCount,
      change: "Your learning courses",
      icon: BookOpen,
    },
    {
      title: "Completed",
      value: completedCount,
      change:
        completedCount === 0
          ? "Complete your first course"
          : `${completedCount} course${
              completedCount > 1 ? "s" : ""
            } completed`,
      icon: CheckCircle,
    },
    {
      title: "Average Progress",
      value: `${averageProgress}%`,
      change: "Across all courses",
      icon: BarChart3,
    },
    {
      title: "Certificates",
      value: certificateCount,
      change:
        certificateCount === 0
          ? "No certificates yet"
          : "Certificates earned",
      icon: Trophy,
    },
  ];

  // =====================================================
  // UI
  // =====================================================

  return (
    <main className="min-h-screen bg-[#f7f5ff]">
      <div className="flex min-h-screen">

        {/* =================================================
            SIDEBAR
        ================================================= */}

        <aside className="hidden w-64 flex-col bg-[#0b0b0f] text-white lg:flex">

          <div className="flex h-20 items-center border-b border-white/10 px-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600">
              <BookOpen size={22} />
            </div>

            <div className="ml-3">
              <h2 className="font-bold">
                SmartLMS
              </h2>

              <p className="text-xs text-slate-400">
                Learning Platform
              </p>
            </div>
          </div>

          <nav className="flex-1 px-4 py-6">

            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Main Menu
            </p>

            <button
              type="button"
              onClick={() => router.push("/dashboard")}
              className="flex w-full items-center gap-3 rounded-xl bg-purple-600 px-4 py-3 font-medium"
            >
              <LayoutDashboard size={19} />
              Dashboard
            </button>

            <button
              type="button"
              onClick={() => router.push("/courses")}
              className="mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <BookOpen size={19} />
              My Courses
            </button>

            <button
              type="button"
              onClick={() => router.push("/courses")}
              className="mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <PlayCircle size={19} />
              Explore Courses
            </button>

            <div className="my-6 border-t border-white/10" />

            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Progress
            </p>

            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("progress")
                  ?.scrollIntoView({
                    behavior: "smooth",
                  })
              }
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <BarChart3 size={19} />
              Analytics
            </button>

            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("certificates")
                  ?.scrollIntoView({
                    behavior: "smooth",
                  })
              }
              className="mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <Award size={19} />
              Certificates
            </button>

          </nav>

          <div className="border-t border-white/10 p-5">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-600 font-bold">
                {userInitial}
              </div>

              <div className="min-w-0 flex-1">

                <p className="truncate text-sm font-semibold">
                  {userName}
                </p>

                <p className="truncate text-xs text-slate-400">
                  {userEmail || "Student Account"}
                </p>

              </div>

            </div>

            <button
              onClick={handleLogout}
              type="button"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:border-purple-500 hover:bg-purple-500/10 hover:text-purple-300"
            >
              <LogOut size={17} />
              Logout
            </button>

          </div>

        </aside>

        {/* =================================================
            MAIN CONTENT
        ================================================= */}

        <div className="flex-1">

          {/* HEADER */}

          <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-6 lg:px-10">

            <div>
              <p className="text-sm text-slate-500">
                Learning Overview
              </p>

              <h1 className="text-xl font-bold text-slate-900">
                Student Dashboard
              </h1>
            </div>

            <div className="flex items-center gap-4">

              <div className="hidden items-center rounded-xl bg-purple-50 px-3 py-2 md:flex">

                <Search
                  size={18}
                  className="text-purple-400"
                />

                <input
                  type="text"
                  placeholder="Search..."
                  className="ml-2 w-32 bg-transparent text-sm outline-none"
                />

              </div>

              <button
                type="button"
                className="relative rounded-xl p-2.5 text-slate-500 transition hover:bg-purple-50 hover:text-purple-600"
              >
                <Bell size={20} />

                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-purple-600" />
              </button>

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 font-bold text-purple-700">
                {userInitial}
              </div>

              <button
                onClick={handleLogout}
                type="button"
                title="Logout"
                className="rounded-xl p-2.5 text-slate-500 transition hover:bg-purple-50 hover:text-purple-600 lg:hidden"
              >
                <LogOut size={20} />
              </button>

            </div>

          </header>

          <div className="mx-auto max-w-7xl p-6 lg:p-10">

            {/* =================================================
                WELCOME
            ================================================= */}

            <section className="relative overflow-hidden rounded-3xl bg-[#0b0b0f] p-8 text-white shadow-xl">

              <div className="relative z-10 max-w-2xl">

                <p className="font-medium text-purple-300">
                  Good morning, {userName} 👋
                </p>

                <h2 className="mt-2 text-3xl font-bold">
                  Keep building your skills.
                </h2>

                <p className="mt-3 text-slate-300">
                  Complete all lessons in a course
                  to earn your course certificate.
                </p>

                <button
                  type="button"
                  onClick={() => router.push("/courses")}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-slate-900 transition hover:bg-purple-50 hover:text-purple-700"
                >
                  Explore Courses
                  <ArrowRight size={18} />
                </button>

              </div>

              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-purple-600/30 blur-3xl" />

              <div className="absolute -bottom-32 right-20 h-72 w-72 rounded-full bg-purple-400/20 blur-3xl" />

            </section>

            {/* =================================================
                STATISTICS
            ================================================= */}

            <section className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.title}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg"
                  >

                    <div className="flex items-start justify-between">

                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                        <Icon size={24} />
                      </div>

                      <span className="text-xs font-medium text-slate-400">
                        {stat.change}
                      </span>

                    </div>

                    <p className="mt-5 text-sm text-slate-500">
                      {stat.title}
                    </p>

                    <p className="mt-1 text-3xl font-bold text-slate-900">
                      {stat.value}
                    </p>

                  </div>
                );
              })}

            </section>

            {/* =================================================
                CONTINUE LEARNING
            ================================================= */}

            <section
              id="progress"
              className="mt-10"
            >

              <div className="flex items-end justify-between">

                <div>

                  <p className="text-sm font-semibold uppercase tracking-wide text-purple-600">
                    My Learning
                  </p>

                  <h2 className="mt-1 text-2xl font-bold text-slate-900">
                    Continue Learning
                  </h2>

                  <p className="mt-2 text-sm text-slate-500">
                    Pick up where you left off.
                  </p>

                </div>

                <button
                  type="button"
                  onClick={() => router.push("/courses")}
                  className="hidden items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-white hover:text-purple-600 sm:flex"
                >
                  View all courses
                  <ArrowRight size={16} />
                </button>

              </div>

              <div className="mt-6 space-y-5">

                {courses.map((course) => {

                  const courseId =
                    getCourseId(course.name);

                  const data =
                    courseProgress[courseId] || {
                      progress: 0,
                      completedCount: 0,
                    };

                  const isCompleted =
                    data.completedCount >=
                    course.totalLessons;

                  return (
                    <div
                      key={course.name}
                      className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-purple-200 hover:shadow-lg"
                    >

                      <div className="flex flex-col md:flex-row">

                        <div className="relative h-52 w-full shrink-0 overflow-hidden md:h-auto md:w-64">

                          <img
                            src={course.image}
                            alt={course.name}
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          />

                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                          <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-800">
                            {course.category}
                          </span>

                        </div>

                        <div className="flex flex-1 flex-col justify-between p-6">

                          <div>

                            <div className="flex flex-col justify-between gap-2 sm:flex-row">

                              <div>

                                <h3 className="text-xl font-bold text-slate-900">
                                  {course.name}
                                </h3>

                                <p className="mt-1 text-sm text-slate-500">
                                  {isCompleted
                                    ? "Course completed 🎉"
                                    : "Continue your learning journey"}
                                </p>

                              </div>

                              <span
                                className={`text-lg font-bold ${
                                  isCompleted
                                    ? "text-purple-700"
                                    : "text-purple-600"
                                }`}
                              >
                                {data.progress}%
                              </span>

                            </div>

                            <div className="mt-6">

                              <div className="flex justify-between text-xs font-medium">

                                <span className="text-slate-500">
                                  Course progress
                                </span>

                                <span className="text-slate-700">
                                  {data.completedCount} /{" "}
                                  {course.totalLessons} lessons
                                </span>

                              </div>

                              <div className="mt-2 h-2 overflow-hidden rounded-full bg-purple-100">

                                <div
                                  className="h-full rounded-full bg-purple-600 transition-all"
                                  style={{
                                    width: `${data.progress}%`,
                                  }}
                                />

                              </div>

                            </div>

                          </div>

                          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                            <div className="flex items-center gap-2 text-sm text-slate-500">
                              <BookOpen size={16} />

                              <span>
                                {data.completedCount} /{" "}
                                {course.totalLessons} lessons
                              </span>
                            </div>

                            {isCompleted ? (

                              <button
                                type="button"
                                onClick={() =>
                                  openCertificate(courseId)
                                }
                                className="flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-700"
                              >
                                <Award size={18} />
                                View Certificate
                                <ArrowRight size={16} />
                              </button>

                            ) : (

                              <button
                                type="button"
                                onClick={() =>
                                  router.push(
                                    `/learn/${courseId}`
                                  )
                                }
                                className="flex items-center justify-center gap-2 rounded-xl bg-[#0b0b0f] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-600"
                              >
                                <PlayCircle size={18} />
                                Continue Learning
                                <ArrowRight size={16} />
                              </button>

                            )}

                          </div>

                        </div>

                      </div>

                    </div>
                  );
                })}

              </div>

            </section>

            {/* =================================================
                RECENT ACTIVITY + CERTIFICATES
            ================================================= */}

            <section className="mt-10 grid gap-6 lg:grid-cols-3">

              {/* RECENT ACTIVITY */}

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-sm font-semibold text-purple-600">
                      Timeline
                    </p>

                    <h2 className="mt-1 text-xl font-bold text-slate-900">
                      Recent Activity
                    </h2>

                  </div>

                  <Clock
                    size={20}
                    className="text-slate-400"
                  />

                </div>

                <div className="mt-6">

                  {completedCourses.length === 0 ? (

                    <div className="rounded-xl bg-purple-50 p-6 text-center">

                      <BookOpen
                        size={28}
                        className="mx-auto text-purple-400"
                      />

                      <p className="mt-3 font-semibold text-slate-700">
                        No courses completed yet
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        Complete all lessons in a course
                        to earn your first certificate.
                      </p>

                    </div>

                  ) : (

                    <div className="space-y-5">

                      {completedCourses.map(
                        (courseId) => {

                          const completedCourse =
                            courses.find(
                              (course) =>
                                getCourseId(course.name) ===
                                courseId
                            );

                          if (!completedCourse) {
                            return null;
                          }

                          return (
                            <div
                              key={courseId}
                              className="flex items-center gap-4"
                            >

                              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                                <Award size={19} />
                              </div>

                              <div className="flex-1">

                                <p className="text-sm font-semibold text-slate-800">
                                  Earned{" "}
                                  {completedCourse.name}{" "}
                                  Certificate
                                </p>

                                <p className="mt-1 text-xs text-slate-400">
                                  Course completed
                                </p>

                              </div>

                              <button
                                type="button"
                                onClick={() =>
                                  openCertificate(courseId)
                                }
                                className="rounded-lg px-3 py-2 text-xs font-semibold text-purple-600 hover:bg-purple-50"
                              >
                                View
                              </button>

                            </div>
                          );
                        }
                      )}

                    </div>
                  )}

                </div>

              </div>

              {/* CERTIFICATES */}

              <div
                id="certificates"
                className="rounded-2xl bg-[#0b0b0f] p-7 text-white shadow-xl"
              >

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-600/20 text-purple-300">
                  <Trophy size={25} />
                </div>

                <p className="mt-8 text-sm font-medium text-purple-300">
                  Your Achievement
                </p>

                <h2 className="mt-2 text-2xl font-bold">
                  {certificateCount}{" "}
                  {certificateCount === 1
                    ? "Certificate"
                    : "Certificates"}{" "}
                  Earned
                </h2>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {certificateCount === 0
                    ? "Complete all lessons of a course to earn your first course certificate."
                    : `You have successfully completed ${certificateCount} course${
                        certificateCount > 1 ? "s" : ""
                      } and earned ${certificateCount} certificate${
                        certificateCount > 1 ? "s" : ""
                      }.`}
                </p>

                {certificateCount > 0 ? (

                  <div className="mt-6 space-y-2">

                    {completedCourses.map(
                      (courseId) => {

                        const course =
                          courses.find(
                            (item) =>
                              getCourseId(item.name) ===
                              courseId
                          );

                        if (!course) {
                          return null;
                        }

                        return (
                          <button
                            key={courseId}
                            type="button"
                            onClick={() =>
                              openCertificate(courseId)
                            }
                            className="flex w-full items-center justify-between rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold transition hover:bg-purple-600/30"
                          >

                            <span className="flex items-center gap-2">
                              <Award size={17} />
                              {course.name}
                            </span>

                            <ArrowRight size={16} />

                          </button>
                        );
                      }
                    )}

                  </div>

                ) : (

                  <button
                    type="button"
                    onClick={() => router.push("/courses")}
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-purple-700 transition hover:bg-purple-50"
                  >
                    Start Learning
                    <ArrowRight size={16} />
                  </button>

                )}

              </div>

            </section>

          </div>

        </div>

      </div>
    </main>
  );
}