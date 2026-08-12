"use client";

import { useEffect, useState } from "react";

import {
  Award,
  BookOpen,
  CheckCircle,
  ArrowLeft,
  Download,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

const courseNames = {
  "next.js-development": "Next.js Development",
  "artificial-intelligence": "Artificial Intelligence",
  "data-science": "Data Science",
  "react-development": "React Development",
  "machine-learning": "Machine Learning",
  "ui-ux-design": "UI/UX Design",
};

export default function CertificatePage() {
  const [courseId, setCourseId] = useState("");
  const [courseName, setCourseName] = useState("");

  const [studentName, setStudentName] = useState("");
  const [studentId, setStudentId] = useState("");

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const loadCertificate = async () => {
      try {
        const supabase = createClient();

        // Get currently logged-in Supabase user
        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (userError || !user) {
          window.location.href = "/login";
          return;
        }

        // -----------------------------------------
        // COURSE
        // -----------------------------------------

        const savedCourseId = localStorage.getItem(
          "smartlms_certificate_course"
        );

        if (!savedCourseId) {
          window.location.href = "/dashboard";
          return;
        }

        setCourseId(savedCourseId);

        const formattedCourseName =
          courseNames[savedCourseId] ||
          savedCourseId
            .replaceAll("-", " ")
            .replace(/\b\w/g, (letter) =>
              letter.toUpperCase()
            );

        setCourseName(formattedCourseName);

        // -----------------------------------------
        // STUDENT NAME
        // -----------------------------------------

        const supabaseName =
          user.user_metadata?.full_name ||
          user.user_metadata?.name ||
          "";

        const localStorageName =
          localStorage.getItem("smartlms_student_name") ||
          "";

        const finalStudentName =
          supabaseName ||
          localStorageName ||
          "Student";

        setStudentName(finalStudentName);

        // -----------------------------------------
        // STUDENT ID
        // -----------------------------------------

        const supabaseStudentId =
          user.user_metadata?.student_id ||
          "";

        const localStorageStudentId =
          localStorage.getItem("smartlms_student_id") ||
          "";

        const finalStudentId =
          supabaseStudentId ||
          localStorageStudentId ||
          "N/A";

        setStudentId(finalStudentId);

        // -----------------------------------------
        // DONE
        // -----------------------------------------

        setMounted(true);

      } catch (error) {
        console.error(
          "CERTIFICATE LOAD ERROR:",
          error
        );

        window.location.href = "/login";
      }
    };

    loadCertificate();
  }, []);

  if (!mounted) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f8f7fc]">
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-600 text-white shadow-lg shadow-purple-200">
            <Award size={28} />
          </div>

          <p className="mt-4 font-semibold text-slate-700">
            Loading certificate...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8f7fc] px-4 py-8">

      {/* TOP BAR */}

      <div className="mx-auto flex max-w-6xl items-center justify-between">

        <button
          onClick={() => {
            window.location.href = "/dashboard";
          }}
          className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-purple-50 hover:text-purple-700"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-700"
        >
          <Download size={18} />
          Print Certificate
        </button>

      </div>

      {/* CERTIFICATE */}

      <div className="mx-auto mt-8 max-w-5xl">

        <div className="relative overflow-hidden rounded-3xl border-8 border-purple-100 bg-white p-8 shadow-2xl md:p-14">

          {/* DECORATION */}

          <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-purple-100/60" />

          <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-purple-100/60" />

          <div className="relative text-center">

            {/* LOGO */}

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-purple-600 text-white shadow-lg shadow-purple-200">
              <BookOpen size={38} />
            </div>

            <p className="mt-6 text-sm font-bold uppercase tracking-[0.3em] text-purple-600">
              SmartLMS
            </p>

            {/* TITLE */}

            <h1 className="mt-5 text-4xl font-extrabold text-slate-900 md:text-5xl">
              Certificate of Completion
            </h1>

            <div className="mx-auto mt-5 h-1 w-24 rounded-full bg-purple-600" />

            <p className="mt-8 text-lg text-slate-500">
              This certificate is proudly presented to
            </p>

            {/* STUDENT NAME */}

            <h2 className="mt-4 text-4xl font-bold text-slate-900 md:text-5xl">
              {studentName}
            </h2>

            {/* STUDENT ID */}

            <p className="mt-3 text-sm font-semibold text-purple-600">
              Student ID: {studentId}
            </p>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              for successfully completing all lessons and
              requirements of the course
            </p>

            {/* COURSE */}

            <div className="mx-auto mt-8 max-w-2xl rounded-2xl bg-purple-50 px-6 py-6">

              <div className="flex items-center justify-center gap-3">

                <CheckCircle
                  size={28}
                  className="text-purple-600"
                />

                <h3 className="text-2xl font-bold text-purple-700 md:text-3xl">
                  {courseName}
                </h3>

              </div>

            </div>

            <p className="mt-8 text-sm text-slate-500">
              Course completion has been verified by SmartLMS.
            </p>

            {/* SIGNATURE */}

            <div className="mt-14 grid gap-8 md:grid-cols-2">

              <div>

                <div className="mx-auto max-w-xs border-b border-slate-300 pb-2">

                  <p className="font-semibold text-slate-800">
                    SmartLMS
                  </p>

                </div>

                <p className="mt-2 text-xs uppercase tracking-wider text-slate-400">
                  Learning Platform
                </p>

              </div>

              <div>

                <div className="mx-auto max-w-xs border-b border-slate-300 pb-2">

                  <p className="font-semibold text-slate-800">
                    Student ID
                  </p>

                </div>

                <p className="mt-2 text-xs uppercase tracking-wider text-slate-400">
                  {studentId}
                </p>

              </div>

            </div>

            {/* AWARD */}

            <div className="mt-12 flex justify-center">

              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-purple-50 text-purple-600">
                <Award size={34} />
              </div>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}