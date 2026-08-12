"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  Award,
  BookOpen,
  CheckCircle,
  ArrowLeft,
  Download,
  ShieldCheck,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";
import courseVideos from "@/data/courseVideos";

/* =========================================================
   COURSE NAMES
========================================================= */

const courseNames = {
  "next.js-development": "Next.js Development",
  "artificial-intelligence": "Artificial Intelligence",
  "data-science": "Data Science",
  "react-development": "React Development",
  "machine-learning": "Machine Learning",
  "ui-ux-design": "UI/UX Design",
};

/* =========================================================
   COURSE ID FORMATTER
========================================================= */

function formatCourseName(courseId) {
  if (!courseId) {
    return "Course";
  }

  return (
    courseNames[courseId] ||
    courseId
      .replaceAll("-", " ")
      .replace(/\b\w/g, (letter) =>
        letter.toUpperCase()
      )
  );
}

/* =========================================================
   CERTIFICATE PAGE
========================================================= */

export default function CertificatePage() {
  const [courseId, setCourseId] = useState("");
  const [courseName, setCourseName] = useState("");

  const [studentName, setStudentName] = useState("");
  const [studentId, setStudentId] = useState("");

  const [completedLessons, setCompletedLessons] =
    useState([]);

  const [totalLessons, setTotalLessons] =
    useState(0);

  const [isVerified, setIsVerified] =
    useState(false);

  const [loading, setLoading] =
    useState(true);

  const [errorMessage, setErrorMessage] =
    useState("");

  /* =======================================================
     LOAD CERTIFICATE
  ======================================================= */

  useEffect(() => {
    const loadCertificate = async () => {
      try {
        const supabase = createClient();

        /* -----------------------------------------------
           AUTHENTICATION
        ------------------------------------------------ */

        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (userError || !user) {
          window.location.href = "/login";
          return;
        }

        /* -----------------------------------------------
           COURSE ID
        ------------------------------------------------ */

        const savedCourseId =
          localStorage.getItem(
            "smartlms_certificate_course"
          );

        if (!savedCourseId) {
          window.location.href = "/dashboard";
          return;
        }

        setCourseId(savedCourseId);

        const formattedName =
          formatCourseName(savedCourseId);

        setCourseName(formattedName);

        /* -----------------------------------------------
           COURSE LESSONS
        ------------------------------------------------ */

        const lessons =
          courseVideos[savedCourseId] || [];

        const lessonCount =
          lessons.length;

        setTotalLessons(lessonCount);

        /* -----------------------------------------------
           STUDENT NAME
        ------------------------------------------------ */

        const supabaseName =
          user.user_metadata?.full_name ||
          user.user_metadata?.name ||
          "";

        const localStorageName =
          localStorage.getItem(
            "smartlms_student_name"
          ) || "";

        const finalStudentName =
          supabaseName ||
          localStorageName ||
          "Student";

        setStudentName(finalStudentName);

        /* -----------------------------------------------
           STUDENT ID
        ------------------------------------------------ */

        const supabaseStudentId =
          user.user_metadata?.student_id ||
          user.user_metadata?.studentId ||
          "";

        const localStorageStudentId =
          localStorage.getItem(
            "smartlms_student_id"
          ) || "";

        /*
         * If your registration system does not have a
         * student_id yet, use the Supabase user's ID.
         *
         * This guarantees every certificate has an ID.
         */

        const finalStudentId =
          supabaseStudentId ||
          localStorageStudentId ||
          user.id ||
          "N/A";

        setStudentId(finalStudentId);

        /* -----------------------------------------------
           LOAD COMPLETED LESSONS
        ------------------------------------------------ */

        let completed = [];

        /*
         * KEY USED BY LEARN PAGE
         *
         * smartlms_progress_USER_ID_COURSE_ID
         */

        const userProgressKey =
          `smartlms_progress_${user.id}_${savedCourseId}`;

        const userProgress =
          localStorage.getItem(
            userProgressKey
          );

        if (userProgress) {
          try {
            const parsed =
              JSON.parse(userProgress);

            if (Array.isArray(parsed)) {
              completed = parsed;
            }
          } catch (error) {
            console.error(
              "USER PROGRESS PARSE ERROR:",
              error
            );
          }
        }

        /*
         * FALLBACK KEY
         *
         * This is the older dashboard format:
         *
         * smartlms_progress_COURSE_ID
         */

        if (completed.length === 0) {
          const oldProgressKey =
            `smartlms_progress_${savedCourseId}`;

          const oldProgress =
            localStorage.getItem(
              oldProgressKey
            );

          if (oldProgress) {
            try {
              const parsed =
                JSON.parse(oldProgress);

              if (Array.isArray(parsed)) {
                completed = parsed;
              }
            } catch (error) {
              console.error(
                "OLD PROGRESS PARSE ERROR:",
                error
              );
            }
          }
        }

        /* -----------------------------------------------
           ONLY KEEP VALID LESSON IDS
        ------------------------------------------------ */

        const validCompletedLessons =
          completed.filter((lessonId) =>
            lessons.some(
              (lesson) =>
                lesson.id === lessonId
            )
          );

        setCompletedLessons(
          validCompletedLessons
        );

        /* -----------------------------------------------
           CHECK SUPABASE PROGRESS
        ------------------------------------------------ */

        let supabaseProgress = 0;

        try {
          const {
            data: enrollment,
            error: enrollmentError,
          } = await supabase
            .from("enrollments")
            .select("progress")
            .eq(
              "user_id",
              user.id
            )
            .eq(
              "course_id",
              savedCourseId
            )
            .maybeSingle();

          if (
            !enrollmentError &&
            enrollment
          ) {
            supabaseProgress =
              Number(
                enrollment.progress
              ) || 0;
          }
        } catch (error) {
          console.error(
            "ENROLLMENT CHECK ERROR:",
            error
          );
        }

        /* -----------------------------------------------
           FINAL COMPLETION CHECK
        ------------------------------------------------ */

        const localCompleted =
          validCompletedLessons.length;

        const localIsComplete =
          lessonCount > 0 &&
          localCompleted >=
            lessonCount;

        const supabaseIsComplete =
          supabaseProgress >= 100;

        /*
         * Certificate is verified if either:
         *
         * 1. All lessons are locally completed
         *
         * OR
         *
         * 2. Supabase says progress is 100%.
         */

        const verified =
          localIsComplete ||
          supabaseIsComplete;

        if (!verified) {
          setErrorMessage(
            "This course has not been completed yet. Complete all lessons before viewing the certificate."
          );

          setIsVerified(false);
          setLoading(false);

          return;
        }

        /* -----------------------------------------------
           VERIFIED
        ------------------------------------------------ */

        setIsVerified(true);
        setLoading(false);

      } catch (error) {
        console.error(
          "CERTIFICATE LOAD ERROR:",
          error
        );

        setErrorMessage(
          "Unable to load your certificate."
        );

        setLoading(false);
      }
    };

    loadCertificate();
  }, []);

  /* =======================================================
     LOADING SCREEN
  ======================================================= */

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f8f7fc] px-4">

        <div className="text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-600 text-white shadow-lg shadow-purple-200">

            <Award size={30} />

          </div>

          <p className="mt-5 text-lg font-bold text-slate-800">
            Loading certificate...
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Verifying your course completion
          </p>

        </div>

      </main>
    );
  }

  /* =======================================================
     NOT VERIFIED
  ======================================================= */

  if (!isVerified) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f8f7fc] px-4">

        <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-amber-500">

            <ShieldCheck size={30} />

          </div>

          <h1 className="mt-6 text-2xl font-black text-slate-900">
            Certificate Not Available
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            {errorMessage}
          </p>

          <Link
            href={
              courseId
                ? `/learn/${courseId}`
                : "/dashboard"
            }
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-purple-700"
          >
            <BookOpen size={18} />
            Continue Learning
          </Link>

          <div className="mt-3">

            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              <ArrowLeft size={17} />
              Back to Dashboard
            </Link>

          </div>

        </div>

      </main>
    );
  }

  /* =======================================================
     CERTIFICATE
  ======================================================= */

  return (
    <main className="min-h-screen bg-[#f8f7fc] px-4 py-8">

      {/* =================================================
          TOP BAR
      ================================================= */}

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">

        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-purple-50 hover:text-purple-700"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-700"
        >
          <Download size={18} />
          Print Certificate
        </button>

      </div>

      {/* =================================================
          CERTIFICATE
      ================================================= */}

      <div className="mx-auto mt-8 max-w-5xl">

        <div className="relative overflow-hidden rounded-3xl border-8 border-purple-100 bg-white p-8 shadow-2xl md:p-14">

          {/* DECORATIVE CIRCLES */}

          <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-purple-100/60" />

          <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-purple-100/60" />

          <div className="pointer-events-none absolute left-1/2 top-0 h-1 w-32 -translate-x-1/2 bg-purple-600" />

          <div className="relative text-center">

            {/* =================================================
                LOGO
            ================================================= */}

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-purple-600 text-white shadow-lg shadow-purple-200">

              <BookOpen size={38} />

            </div>

            <p className="mt-6 text-sm font-black uppercase tracking-[0.3em] text-purple-600">
              SmartLMS
            </p>

            <p className="mt-1 text-xs font-medium uppercase tracking-widest text-slate-400">
              Learning Platform
            </p>

            {/* =================================================
                TITLE
            ================================================= */}

            <h1 className="mt-6 text-4xl font-black tracking-tight text-slate-900 md:text-5xl">
              Certificate of Completion
            </h1>

            <div className="mx-auto mt-5 h-1 w-24 rounded-full bg-purple-600" />

            <p className="mt-8 text-lg text-slate-500">
              This certificate is proudly presented to
            </p>

            {/* =================================================
                STUDENT NAME
            ================================================= */}

            <h2 className="mt-4 text-4xl font-black text-slate-900 md:text-5xl">
              {studentName}
            </h2>

            {/* =================================================
                STUDENT ID
            ================================================= */}

            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-slate-50 px-4 py-2">

              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Student ID
              </span>

              <span className="text-sm font-black text-slate-700">
                {studentId}
              </span>

            </div>

            {/* =================================================
                COMPLETION MESSAGE
            ================================================= */}

            <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-slate-600">

              for successfully completing all lessons and
              requirements of the course

            </p>

            {/* =================================================
                COURSE NAME
            ================================================= */}

            <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-purple-100 bg-purple-50 px-6 py-7">

              <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">

                <CheckCircle
                  size={30}
                  className="shrink-0 text-purple-600"
                />

                <h3 className="text-2xl font-black text-purple-700 md:text-3xl">
                  {courseName}
                </h3>

              </div>

              <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-purple-400">
                Course Completed
              </p>

            </div>

            {/* =================================================
                VERIFIED MESSAGE
            ================================================= */}

            <div className="mx-auto mt-8 flex max-w-2xl items-center justify-center gap-2 rounded-xl bg-emerald-50 px-5 py-3">

              <CheckCircle
                size={19}
                className="text-emerald-600"
              />

              <p className="text-sm font-semibold text-emerald-700">
                Course completion has been verified by SmartLMS.
              </p>

            </div>

            {/* =================================================
                COURSE DETAILS
            ================================================= */}

            <div className="mt-10 grid gap-5 border-y border-slate-100 py-7 sm:grid-cols-3">

              <div>

                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Platform
                </p>

                <p className="mt-1 font-bold text-slate-800">
                  SmartLMS
                </p>

              </div>

              <div>

                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Course
                </p>

                <p className="mt-1 font-bold text-slate-800">
                  {courseName}
                </p>

              </div>

              <div>

                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Lessons Completed
                </p>

                <p className="mt-1 font-bold text-slate-800">
                  {totalLessons} / {totalLessons}
                </p>

              </div>

            </div>

            {/* =================================================
                SIGNATURES
            ================================================= */}

            <div className="mt-12 grid gap-10 md:grid-cols-2">

              <div>

                <div className="mx-auto max-w-xs border-b border-slate-300 pb-2">

                  <p className="font-bold text-slate-800">
                    SmartLMS
                  </p>

                </div>

                <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Learning Platform
                </p>

              </div>

              <div>

                <div className="mx-auto max-w-xs border-b border-slate-300 pb-2">

                  <p className="font-bold text-slate-800">
                    {studentName}
                  </p>

                </div>

                <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Student
                </p>

              </div>

            </div>

            {/* =================================================
                AWARD ICON
            ================================================= */}

            <div className="mt-12 flex justify-center">

              <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-purple-100 bg-purple-50 text-purple-600">

                <Award size={34} />

              </div>

            </div>

            {/* =================================================
                FOOTER
            ================================================= */}

            <p className="mt-6 text-xs text-slate-400">
              This certificate confirms successful completion
              of the selected SmartLMS course.
            </p>

          </div>

        </div>

      </div>

      {/* =================================================
          PRINT STYLES
      ================================================= */}

      <style jsx global>{`
        @media print {
          body {
            background: white !important;
          }

          @page {
            size: A4 landscape;
            margin: 0;
          }

          main {
            min-height: 100vh !important;
            padding: 20px !important;
            background: white !important;
          }

          main > div:first-child {
            display: none !important;
          }

          main > div:last-child {
            margin-top: 0 !important;
          }

          button,
          a {
            print-color-adjust: exact;
          }

          .shadow-2xl {
            box-shadow: none !important;
          }

          .rounded-3xl {
            border-radius: 0 !important;
          }
        }
      `}</style>

    </main>
  );
}