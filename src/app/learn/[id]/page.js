"use client";

import { useEffect, useState } from "react";
import {
  useParams,
  useRouter,
  useSearchParams,
} from "next/navigation";
import Link from "next/link";

import courseVideos from "@/data/courseVideos";

import {
  BookOpen,
  CheckCircle,
  ArrowLeft,
  ArrowRight,
  Clock,
  Menu,
  Trophy,
  Lightbulb,
  ExternalLink,
  PlayCircle,
  Award,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

/* =========================================================
   YOUTUBE VIDEO ID HELPER
========================================================= */

function getYoutubeVideoId(value) {
  if (!value) {
    return "";
  }

  const videoValue = String(value).trim();

  // Already a normal YouTube ID
  if (
    !videoValue.includes("youtube.com") &&
    !videoValue.includes("youtu.be")
  ) {
    return videoValue;
  }

  try {
    const url = new URL(videoValue);

    // youtube.com/watch?v=VIDEO_ID
    const watchId = url.searchParams.get("v");

    if (watchId) {
      return watchId;
    }

    // youtu.be/VIDEO_ID
    if (url.hostname.includes("youtu.be")) {
      return url.pathname.replace("/", "").split("/")[0];
    }

    // youtube.com/embed/VIDEO_ID
    const embedMatch =
      url.pathname.match(/\/embed\/([^/?]+)/);

    if (embedMatch) {
      return embedMatch[1];
    }

    return "";
  } catch {
    return videoValue
      .replace("https://youtu.be/", "")
      .replace("https://www.youtube.com/watch?v=", "")
      .replace("https://youtube.com/watch?v=", "")
      .replace("https://www.youtube.com/embed/", "")
      .split("&")[0]
      .split("?")[0]
      .trim();
  }
}

export default function LearnPage() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();

  /* =========================================================
     COURSE ID
  ========================================================= */

  const courseId = Array.isArray(params?.id)
    ? params.id[0]
    : params?.id;

  /* =========================================================
     LESSON FROM URL
  ========================================================= */

  const lessonFromUrl = Number(
    searchParams.get("lesson")
  );

  /* =========================================================
     COURSE VIDEOS
  ========================================================= */

  const currentCourseVideos =
    courseVideos[courseId] || [];

  /* =========================================================
     STATE
  ========================================================= */

  const [selectedLesson, setSelectedLesson] =
    useState(
      lessonFromUrl >= 1
        ? lessonFromUrl
        : 1
    );

  const [completedLessons, setCompletedLessons] =
    useState([]);

  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  const [authStatus, setAuthStatus] =
    useState("checking");

  const [user, setUser] =
    useState(null);

  const [savingProgress, setSavingProgress] =
    useState(false);

  const [progressError, setProgressError] =
    useState("");

  /* =========================================================
     UPDATE LESSON WHEN URL CHANGES
  ========================================================= */

  useEffect(() => {
    if (
      lessonFromUrl >= 1 &&
      currentCourseVideos.some(
        (lesson) =>
          lesson.id === lessonFromUrl
      )
    ) {
      setSelectedLesson(
        lessonFromUrl
      );
    }
  }, [
    lessonFromUrl,
    currentCourseVideos,
  ]);

  /* =========================================================
     AUTHENTICATION
  ========================================================= */

  useEffect(() => {
    let mounted = true;

    const checkAuthentication =
      async () => {
        try {
          const supabase =
            createClient();

          const {
            data: {
              user: currentUser,
            },
            error,
          } =
            await supabase.auth.getUser();

          if (!mounted) {
            return;
          }

          if (
            error ||
            !currentUser
          ) {
            setAuthStatus(
              "unauthenticated"
            );

            router.replace(
              `/login?redirect=/learn/${courseId}`
            );

            return;
          }

          setUser(currentUser);

          setAuthStatus(
            "authenticated"
          );
        } catch (error) {
          console.error(
            "AUTH CHECK ERROR:",
            error
          );

          if (mounted) {
            setAuthStatus(
              "unauthenticated"
            );

            router.replace(
              `/login?redirect=/learn/${courseId}`
            );
          }
        }
      };

    if (courseId) {
      checkAuthentication();
    }

    return () => {
      mounted = false;
    };
  }, [courseId, router]);

  /* =========================================================
     COURSE NAME
  ========================================================= */

  const courseName = (
    courseId ||
    "course-details"
  )
    .replaceAll("-", " ")
    .replaceAll("/", " ");

  const formattedCourseName =
    courseName
      .split(" ")
      .filter(Boolean)
      .map(
        (word) =>
          word.charAt(0).toUpperCase() +
          word.slice(1)
      )
      .join(" ");

  /* =========================================================
     CURRENT LESSON
  ========================================================= */

  const currentLesson =
    currentCourseVideos.find(
      (lesson) =>
        lesson.id === selectedLesson
    ) ||
    currentCourseVideos[0];

  /* =========================================================
     CURRENT LESSON INDEX
  ========================================================= */

  const currentLessonIndex =
    currentCourseVideos.findIndex(
      (lesson) =>
        lesson.id === selectedLesson
    );

  /* =========================================================
     CURRENT YOUTUBE ID
  ========================================================= */

  const currentYoutubeId =
    getYoutubeVideoId(
      currentLesson?.videoId
    );

  /* =========================================================
     PROGRESS
  ========================================================= */

  const progress =
    currentCourseVideos.length > 0
      ? Math.round(
          (completedLessons.length /
            currentCourseVideos.length) *
            100
        )
      : 0;

  const isCompleted =
    completedLessons.includes(
      selectedLesson
    );

  const isCourseCompleted =
    currentCourseVideos.length > 0 &&
    completedLessons.length ===
      currentCourseVideos.length;

  /* =========================================================
     LOAD SAVED PROGRESS
  ========================================================= */

  useEffect(() => {
    if (
      authStatus !== "authenticated" ||
      !courseId ||
      !user ||
      currentCourseVideos.length === 0
    ) {
      return;
    }

    const loadProgress =
      async () => {
        try {
          const supabase =
            createClient();

          const storageKey =
            `smartlms_progress_${user.id}_${courseId}`;

          let localCompletedLessons =
            [];

          /* -----------------------------------------------
             LOCAL STORAGE
          ------------------------------------------------ */

          const savedProgress =
            localStorage.getItem(
              storageKey
            );

          if (savedProgress) {
            try {
              const parsedProgress =
                JSON.parse(
                  savedProgress
                );

              if (
                Array.isArray(
                  parsedProgress
                )
              ) {
                localCompletedLessons =
                  parsedProgress.filter(
                    (id) =>
                      currentCourseVideos.some(
                        (lesson) =>
                          lesson.id === id
                      )
                  );

                setCompletedLessons(
                  localCompletedLessons
                );
              }
            } catch (error) {
              console.error(
                "LOCAL PROGRESS LOAD ERROR:",
                error
              );
            }
          }

          /* -----------------------------------------------
             SUPABASE
          ------------------------------------------------ */

          const {
            data: enrollment,
            error,
          } =
            await supabase
              .from("enrollments")
              .select(
                "id, progress"
              )
              .eq(
                "user_id",
                user.id
              )
              .eq(
                "course_id",
                courseId
              )
              .maybeSingle();

          if (error) {
            console.error(
              "SUPABASE PROGRESS LOAD ERROR:",
              error
            );

            return;
          }

          if (!enrollment) {
            return;
          }

          const savedPercentage =
            Number(
              enrollment.progress
            ) || 0;

          const completedCount =
            Math.min(
              currentCourseVideos.length,
              Math.floor(
                (savedPercentage / 100) *
                  currentCourseVideos.length
              )
            );

          const supabaseCompletedLessons =
            currentCourseVideos
              .slice(
                0,
                completedCount
              )
              .map(
                (lesson) =>
                  lesson.id
              );

          /* -----------------------------------------------
             USE GREATER PROGRESS
          ------------------------------------------------ */

          if (
            supabaseCompletedLessons.length >
            localCompletedLessons.length
          ) {
            setCompletedLessons(
              supabaseCompletedLessons
            );

            localStorage.setItem(
              storageKey,
              JSON.stringify(
                supabaseCompletedLessons
              )
            );
          }

          /* -----------------------------------------------
             CERTIFICATE KEY
             
             IMPORTANT:
             If progress is already 100%, make sure the
             certificate knows which course was completed.
          ------------------------------------------------ */

          if (
            savedPercentage >= 100 ||
            supabaseCompletedLessons.length ===
              currentCourseVideos.length
          ) {
            localStorage.setItem(
              "smartlms_certificate_course",
              courseId
            );
          }
        } catch (error) {
          console.error(
            "PROGRESS LOAD ERROR:",
            error
          );
        }
      };

    loadProgress();
  }, [
    courseId,
    authStatus,
    user,
    currentCourseVideos,
  ]);

  /* =========================================================
     SAVE LOCAL PROGRESS
  ========================================================= */

  useEffect(() => {
    if (
      authStatus !== "authenticated" ||
      !courseId ||
      !user
    ) {
      return;
    }

    const storageKey =
      `smartlms_progress_${user.id}_${courseId}`;

    localStorage.setItem(
      storageKey,
      JSON.stringify(
        completedLessons
      )
    );
  }, [
    completedLessons,
    courseId,
    authStatus,
    user,
  ]);

  /* =========================================================
     SAVE PROGRESS TO SUPABASE
  ========================================================= */

  const saveProgressToSupabase =
    async (
      newCompletedLessons
    ) => {
      if (!user || !courseId) {
        return false;
      }

      try {
        setSavingProgress(true);
        setProgressError("");

        const supabase =
          createClient();

        const newProgress =
          currentCourseVideos.length >
          0
            ? Math.round(
                (newCompletedLessons.length /
                  currentCourseVideos.length) *
                  100
              )
            : 0;

        const { error } =
          await supabase
            .from("enrollments")
            .update({
              progress:
                newProgress,
            })
            .eq(
              "user_id",
              user.id
            )
            .eq(
              "course_id",
              courseId
            );

        if (error) {
          console.error(
            "SUPABASE PROGRESS SAVE ERROR:",
            error
          );

          setProgressError(
            "Progress could not be saved. Please try again."
          );

          return false;
        }

        return true;
      } catch (error) {
        console.error(
          "PROGRESS SAVE ERROR:",
          error
        );

        setProgressError(
          "Something went wrong while saving progress."
        );

        return false;
      } finally {
        setSavingProgress(false);
      }
    };

  /* =========================================================
     MARK COMPLETE
  ========================================================= */

  const markComplete =
    async () => {
      if (
        completedLessons.includes(
          selectedLesson
        ) ||
        savingProgress
      ) {
        return;
      }

      const newCompletedLessons =
        [
          ...completedLessons,
          selectedLesson,
        ].sort(
          (a, b) => a - b
        );

      /* Update UI immediately */
      setCompletedLessons(
        newCompletedLessons
      );

      /* Save to Supabase */
      const saved =
        await saveProgressToSupabase(
          newCompletedLessons
        );

      if (!saved) {
        return;
      }

      /* =====================================================
         CHECK IF ENTIRE COURSE IS COMPLETED
      ===================================================== */

      const courseFinished =
        currentCourseVideos.length > 0 &&
        newCompletedLessons.length ===
          currentCourseVideos.length;

      if (courseFinished) {
        /* -----------------------------------------------
           SAVE COURSE FOR CERTIFICATE
        ------------------------------------------------ */

        localStorage.setItem(
          "smartlms_certificate_course",
          courseId
        );

        /* Also save user information locally */
        if (user) {
          const fullName =
            user.user_metadata?.full_name ||
            user.user_metadata?.name ||
            "Student";

          const studentId =
            user.user_metadata?.student_id ||
            "N/A";

          localStorage.setItem(
            "smartlms_student_name",
            fullName
          );

          localStorage.setItem(
            "smartlms_student_id",
            studentId
          );
        }

        /*
         * Stay on this page so the user can see
         * "Course Completed" and "View Certificate".
         */
        return;
      }

      /* =====================================================
         MOVE TO NEXT LESSON
      ===================================================== */

      if (
        currentLessonIndex !== -1 &&
        currentLessonIndex <
          currentCourseVideos.length -
            1
      ) {
        const nextId =
          currentCourseVideos[
            currentLessonIndex + 1
          ].id;

        setSelectedLesson(
          nextId
        );

        router.push(
          `/learn/${courseId}?lesson=${nextId}`
        );
      }
    };

  /* =========================================================
     PREVIOUS LESSON
  ========================================================= */

  const previousLesson =
    () => {
      if (
        currentLessonIndex > 0
      ) {
        const previousId =
          currentCourseVideos[
            currentLessonIndex - 1
          ].id;

        setSelectedLesson(
          previousId
        );

        router.push(
          `/learn/${courseId}?lesson=${previousId}`
        );
      }
    };

  /* =========================================================
     NEXT LESSON
  ========================================================= */

  const nextLesson = () => {
    if (
      currentLessonIndex !== -1 &&
      currentLessonIndex <
        currentCourseVideos.length -
          1
    ) {
      const nextId =
        currentCourseVideos[
          currentLessonIndex + 1
        ].id;

      setSelectedLesson(
        nextId
      );

      router.push(
        `/learn/${courseId}?lesson=${nextId}`
      );
    }
  };

  /* =========================================================
     AUTH CHECKING SCREEN
  ========================================================= */

  if (
    authStatus === "checking" ||
    authStatus === "unauthenticated"
  ) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7f5ff]">
        <div className="text-center">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#5b3df5] text-white shadow-lg shadow-purple-200">
            <BookOpen size={26} />
          </div>

          <p className="mt-4 text-sm font-semibold text-slate-800">
            {authStatus ===
            "checking"
              ? "Checking login..."
              : "Redirecting to login..."}
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Please wait...
          </p>

        </div>
      </main>
    );
  }

  /* =========================================================
     NO VIDEOS
  ========================================================= */

  if (
    currentCourseVideos.length ===
    0
  ) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7f5ff] px-4">

        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-xl">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-50 text-[#5b3df5]">
            <BookOpen size={32} />
          </div>

          <h1 className="mt-5 text-2xl font-black text-slate-900">
            No lessons available
          </h1>

          <p className="mt-2 text-slate-500">
            No videos have been added
            for this course yet.
          </p>

          <button
            type="button"
            onClick={() =>
              router.push(
                "/courses"
              )
            }
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#5b3df5] px-5 py-3 font-semibold text-white transition hover:bg-[#4930d0]"
          >
            <ArrowLeft
              size={18}
            />
            Back to Courses
          </button>

        </div>

      </main>
    );
  }

  /* =========================================================
     MAIN PAGE
  ========================================================= */

  return (
    <main className="min-h-screen bg-[#f7f5ff]">

      {/* HEADER */}

      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">

        <div className="flex h-[76px] items-center justify-between px-5 lg:px-8">

          <div className="flex items-center gap-3">

            <button
              type="button"
              onClick={() =>
                setSidebarOpen(
                  !sidebarOpen
                )
              }
              className="rounded-xl p-2 text-slate-600 transition hover:bg-purple-50 hover:text-[#5b3df5] lg:hidden"
            >
              <Menu size={23} />
            </button>

            <Link
              href="/dashboard"
              className="flex items-center gap-3"
            >

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#5b3df5] text-white shadow-lg shadow-purple-200">
                <BookOpen
                  size={22}
                />
              </div>

              <div className="hidden sm:block">
                <p className="font-black text-slate-900">
                  SmartLMS
                </p>

                <p className="text-xs text-slate-500">
                  Learning Platform
                </p>
              </div>

            </Link>

          </div>

          {/* PROGRESS */}

          <div className="min-w-[110px] text-right">

            <p className="text-xs font-medium text-slate-500">
              Course Progress
            </p>

            <div className="mt-1 flex items-center justify-end gap-3">

              <div className="hidden h-2 w-24 overflow-hidden rounded-full bg-slate-100 sm:block">

                <div
                  className="h-full rounded-full bg-[#5b3df5] transition-all duration-500"
                  style={{
                    width: `${progress}%`,
                  }}
                />

              </div>

              <p className="font-black text-[#5b3df5]">
                {progress}%
              </p>

            </div>

          </div>

        </div>

      </header>

      {/* MOBILE OVERLAY */}

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={() =>
            setSidebarOpen(false)
          }
        />
      )}

      <div className="mx-auto flex max-w-[1500px]">

        {/* SIDEBAR */}

        <aside
          className={`fixed left-0 top-[76px] z-50 h-[calc(100vh-76px)] w-80 overflow-y-auto border-r border-slate-200 bg-white transition-transform duration-300 lg:sticky lg:top-[76px] lg:z-0 lg:block lg:h-[calc(100vh-76px)] lg:w-80 lg:translate-x-0 ${
            sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }`}
        >

          {/* COURSE HEADER */}

          <div className="border-b border-slate-200 p-6">

            <Link
              href="/courses"
              className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-[#5b3df5]"
            >
              <ArrowLeft
                size={17}
              />
              Back to Courses
            </Link>

            <div className="rounded-2xl bg-[#f7f5ff] p-4">

              <p className="text-xs font-bold uppercase tracking-wider text-[#5b3df5]">
                Current Course
              </p>

              <h1 className="mt-2 text-xl font-black capitalize text-slate-900">
                {formattedCourseName}
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                {
                  currentCourseVideos.length
                }{" "}
                Lessons
              </p>

            </div>

            {/* PROGRESS */}

            <div className="mt-6">

              <div className="mb-2 flex justify-between text-xs font-bold">

                <span className="text-slate-500">
                  Your Progress
                </span>

                <span className="text-[#5b3df5]">
                  {
                    completedLessons.length
                  }
                  /
                  {
                    currentCourseVideos.length
                  }
                </span>

              </div>

              <div className="h-2 overflow-hidden rounded-full bg-slate-100">

                <div
                  className="h-full rounded-full bg-[#5b3df5] transition-all duration-500"
                  style={{
                    width: `${progress}%`,
                  }}
                />

              </div>

              <p className="mt-2 text-xs text-slate-400">
                {progress}% completed
              </p>

            </div>

          </div>

          {/* LESSONS */}

          <div className="p-4">

            <p className="mb-3 px-2 text-xs font-black uppercase tracking-widest text-slate-400">
              Course Content
            </p>

            <div className="space-y-2">

              {currentCourseVideos.map(
                (lesson) => {

                  const completed =
                    completedLessons.includes(
                      lesson.id
                    );

                  const active =
                    selectedLesson ===
                    lesson.id;

                  return (
                    <button
                      key={
                        lesson.id
                      }
                      type="button"
                      onClick={() => {
                        setSelectedLesson(
                          lesson.id
                        );

                        setSidebarOpen(
                          false
                        );

                        router.push(
                          `/learn/${courseId}?lesson=${lesson.id}`
                        );
                      }}
                      className={`w-full rounded-2xl p-3 text-left transition ${
                        active
                          ? "bg-purple-50 ring-1 ring-purple-100"
                          : "hover:bg-slate-50"
                      }`}
                    >

                      <div className="flex items-start gap-3">

                        <div
                          className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                            completed
                              ? "bg-emerald-100 text-emerald-600"
                              : active
                              ? "bg-[#5b3df5] text-white shadow-md shadow-purple-200"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >

                          {completed ? (
                            <CheckCircle
                              size={
                                18
                              }
                            />
                          ) : (
                            <span className="text-xs font-black">
                              {
                                lesson.id
                              }
                            </span>
                          )}

                        </div>

                        <div className="min-w-0 flex-1">

                          <p
                            className={`text-sm font-bold leading-5 ${
                              active
                                ? "text-[#5b3df5]"
                                : "text-slate-800"
                            }`}
                          >
                            {
                              lesson.title
                            }
                          </p>

                          <div className="mt-1 flex items-center gap-1 text-xs text-slate-400">

                            <Clock
                              size={12}
                            />

                            {lesson.duration
                              ? `${lesson.duration} min`
                              : "Video"}

                          </div>

                        </div>

                      </div>

                    </button>
                  );
                }
              )}

            </div>

          </div>

        </aside>

        {/* MAIN CONTENT */}

        <section className="min-w-0 flex-1 p-5 lg:p-8">

          <div className="mx-auto max-w-5xl">

            {/* PAGE TITLE */}

            <div className="mb-6">

              <div className="flex items-center gap-2 text-sm font-semibold text-[#5b3df5]">

                <span>
                  Learning
                </span>

                <span className="text-slate-300">
                  /
                </span>

                <span className="text-slate-500">
                  {
                    formattedCourseName
                  }
                </span>

              </div>

              <h2 className="mt-3 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
                {
                  currentLesson?.title
                }
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Lesson{" "}
                {currentLessonIndex +
                  1}{" "}
                of{" "}
                {
                  currentCourseVideos.length
                }
              </p>

            </div>

            {/* VIDEO PLAYER */}

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-black shadow-2xl">

              <div className="aspect-video w-full">

                {currentYoutubeId ? (
                  <iframe
                    key={`${courseId}-${selectedLesson}-${currentYoutubeId}`}
                    className="h-full w-full"
                    src={`https://www.youtube.com/embed/${currentYoutubeId}?rel=0&modestbranding=1&playsinline=1`}
                    title={
                      currentLesson?.title ||
                      "Course video"
                    }
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                ) : (
                  <div className="flex h-full items-center justify-center px-6 text-center text-white">

                    <div>

                      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">

                        <PlayCircle
                          size={34}
                          className="text-slate-400"
                        />

                      </div>

                      <p className="mt-5 text-lg font-bold">
                        Video not available
                      </p>

                      <p className="mt-2 text-sm text-slate-400">
                        This lesson does not
                        have a valid YouTube
                        video ID.
                      </p>

                    </div>

                  </div>
                )}

              </div>

            </div>

            {/* OPEN YOUTUBE */}

            {currentYoutubeId && (
              <div className="mt-3 flex justify-end">

                <a
                  href={`https://www.youtube.com/watch?v=${currentYoutubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-600 shadow-sm transition hover:border-purple-200 hover:bg-purple-50 hover:text-[#5b3df5]"
                >
                  <ExternalLink
                    size={14}
                  />
                  Open on YouTube
                </a>

              </div>
            )}

            {/* LESSON INFORMATION */}

            <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">

              <div className="flex flex-col justify-between gap-5 sm:flex-row">

                <div>

                  <div className="inline-flex rounded-lg bg-purple-50 px-3 py-1 text-xs font-black uppercase tracking-wider text-[#5b3df5]">
                    Lesson{" "}
                    {
                      selectedLesson
                    }
                  </div>

                  <h3 className="mt-3 text-xl font-black text-slate-900">
                    {
                      currentLesson?.title
                    }
                  </h3>

                  <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
                    Watch this lesson
                    video to learn
                    the concepts
                    covered in this
                    course.
                  </p>

                </div>

                <div className="flex h-fit shrink-0 items-center gap-2 rounded-xl bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-500">

                  <Clock
                    size={17}
                  />

                  {currentLesson?.duration
                    ? `${currentLesson.duration} min`
                    : "Video"}

                </div>

              </div>

              {/* WHAT YOU WILL LEARN */}

              {currentLesson?.points &&
                currentLesson.points
                  .length > 0 && (
                  <div className="mt-7 border-t border-slate-100 pt-6">

                    <div className="flex items-center gap-2">

                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-500">

                        <Lightbulb
                          size={19}
                        />

                      </div>

                      <h3 className="font-black text-slate-900">
                        What you'll
                        learn
                      </h3>

                    </div>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">

                      {currentLesson.points.map(
                        (
                          point
                        ) => (
                          <div
                            key={
                              point
                            }
                            className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4"
                          >

                            <CheckCircle
                              size={
                                18
                              }
                              className="mt-0.5 shrink-0 text-emerald-500"
                            />

                            <p className="text-sm leading-6 text-slate-700">
                              {
                                point
                              }
                            </p>

                          </div>
                        )
                      )}

                    </div>

                  </div>
                )}

              {/* PROGRESS ERROR */}

              {progressError && (
                <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                  {
                    progressError
                  }
                </div>
              )}

              {/* ACTION BUTTONS */}

              <div className="mt-7 flex flex-col gap-4 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">

                <div className="flex gap-3">

                  <button
                    type="button"
                    onClick={
                      previousLesson
                    }
                    disabled={
                      currentLessonIndex <=
                      0
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:border-purple-200 hover:bg-purple-50 hover:text-[#5b3df5] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowLeft
                      size={17}
                    />
                    Previous
                  </button>

                  <button
                    type="button"
                    onClick={
                      nextLesson
                    }
                    disabled={
                      currentLessonIndex ===
                      currentCourseVideos.length -
                        1
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:border-purple-200 hover:bg-purple-50 hover:text-[#5b3df5] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                    <ArrowRight
                      size={17}
                    />
                  </button>

                </div>

                <button
                  type="button"
                  onClick={
                    markComplete
                  }
                  disabled={
                    isCompleted ||
                    savingProgress
                  }
                  className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-lg transition ${
                    isCompleted
                      ? "cursor-not-allowed bg-emerald-500 shadow-emerald-100"
                      : savingProgress
                      ? "cursor-not-allowed bg-purple-400"
                      : "bg-[#5b3df5] shadow-purple-200 hover:bg-[#4930d0]"
                  }`}
                >

                  <CheckCircle
                    size={18}
                  />

                  {savingProgress
                    ? "Saving Progress..."
                    : isCompleted
                    ? "Lesson Completed"
                    : "Mark as Complete"}

                </button>

              </div>

            </div>

            {/* =================================================
                COURSE COMPLETED
            ================================================= */}

            {isCourseCompleted && (
              <div className="mt-6 rounded-3xl border border-emerald-200 bg-emerald-50 p-6">

                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">

                    <Trophy
                      size={24}
                    />

                  </div>

                  <div className="flex-1">

                    <h3 className="text-lg font-black text-emerald-800">
                      Course Completed 🎉
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-emerald-700">
                      Congratulations!
                      You have
                      completed all
                      lessons in this
                      course.
                    </p>

                    {/* CERTIFICATE BUTTON */}

                    <Link
                      href="/certificate"
                      className="mt-5 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-purple-200 transition hover:bg-purple-700"
                    >
                      <Award
                        size={18}
                      />
                      View Certificate
                      <ArrowRight
                        size={17}
                      />
                    </Link>

                  </div>

                </div>

              </div>
            )}

          </div>

        </section>

      </div>

    </main>
  );
}