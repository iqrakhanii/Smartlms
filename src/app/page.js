const courses = [
  {
    title: "Web Development",
    category: "Development",
    level: "Beginner",
    lessons: "24 Lessons",
    students: "1.2k Students",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Artificial Intelligence",
    category: "AI & Machine Learning",
    level: "Intermediate",
    lessons: "32 Lessons",
    students: "890 Students",
    image:
      "https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Data Science",
    category: "Data & Analytics",
    level: "Intermediate",
    lessons: "28 Lessons",
    students: "760 Students",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
  },
];

const features = [
  {
    number: "01",
    title: "Learn at your pace",
    description:
      "Access structured courses and learning materials whenever you need them.",
  },
  {
    number: "02",
    title: "Test your knowledge",
    description:
      "Complete interactive quizzes and instantly see how well you understand each topic.",
  },
  {
    number: "03",
    title: "Track your progress",
    description:
      "Monitor your courses, quiz scores, completion rate and overall learning performance.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f5ff] text-slate-900">

      {/* =========================================
          NAVBAR
      ========================================= */}

      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center px-6 py-4 lg:px-8">

          {/* LOGO */}
          <a href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600 text-xl text-white shadow-lg shadow-purple-200">
              🎓
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-tight">
                SmartLMS
              </h1>

              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-slate-400">
                Learn • Grow • Achieve
              </p>
            </div>
          </a>

          {/* RIGHT SIDE */}
          <div className="ml-auto flex items-center gap-7">

            {/* NAVIGATION */}
            <nav className="hidden items-center gap-7 md:flex">

              <a
                href="/"
                className="text-sm font-semibold text-purple-600 transition hover:text-purple-700"
              >
                Home
              </a>

              <a
                href="/courses"
                className="text-sm font-medium text-slate-600 transition hover:text-purple-600"
              >
                Courses
              </a>

              <a
                href="/about"
                className="text-sm font-medium text-slate-600 transition hover:text-purple-600"
              >
                About
              </a>

              <a
                href="/dashboard"
                className="text-sm font-medium text-slate-600 transition hover:text-purple-600"
              >
                Dashboard
              </a>

            </nav>

            {/* AUTH BUTTONS */}
            <div className="flex items-center gap-3">

              <a
                href="/login"
                className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-purple-50 hover:text-purple-600"
              >
                Sign in
              </a>

              <a
                href="/courses"
                className="rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-purple-200 transition hover:bg-purple-700"
              >
                Get Started
              </a>

            </div>
          </div>
        </div>
      </header>


      {/* =========================================
          HERO
      ========================================= */}

      <section className="relative overflow-hidden">

        {/* Background Glow */}
        <div className="absolute -left-40 top-10 h-80 w-80 rounded-full bg-purple-200/60 blur-3xl" />

        <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-violet-200/60 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-8 lg:py-24">

          {/* =====================================
              HERO LEFT
          ===================================== */}

          <div>

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-100 bg-purple-50 px-4 py-2 text-sm font-semibold text-purple-700">

              <span className="h-2 w-2 rounded-full bg-purple-600" />

              Modern Learning Platform

            </div>


            <h2 className="max-w-3xl text-5xl font-extrabold leading-[1.05] tracking-tight text-slate-950 sm:text-6xl">

              Learn smarter.

              <span className="block text-purple-600">
                Achieve more.
              </span>

            </h2>


            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              SmartLMS gives students a simple and powerful place to
              discover courses, learn new skills, complete quizzes and
              track their academic progress.
            </p>


            {/* HERO BUTTONS */}

            <div className="mt-8 flex flex-wrap gap-4">

              <a
                href="/courses"
                className="rounded-xl bg-purple-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-0.5 hover:bg-purple-700"
              >
                Explore Courses →
              </a>

              <a
                href="/about"
                className="rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 shadow-sm transition hover:border-purple-200 hover:bg-purple-50"
              >
                Learn More
              </a>

            </div>


            {/* STATS */}

            <div className="mt-10 flex flex-wrap gap-8 border-t border-slate-200 pt-8">

              <div>
                <p className="text-2xl font-bold">
                  50+
                </p>

                <p className="text-sm text-slate-500">
                  Courses
                </p>
              </div>


              <div>
                <p className="text-2xl font-bold">
                  500+
                </p>

                <p className="text-sm text-slate-500">
                  Students
                </p>
              </div>


              <div>
                <p className="text-2xl font-bold">
                  100+
                </p>

                <p className="text-sm text-slate-500">
                  Quizzes
                </p>
              </div>

            </div>

          </div>


          {/* =====================================
              HERO IMAGE CAROUSEL
          ===================================== */}

          <div className="relative">

            {/* Glow behind image */}

            <div className="absolute -inset-4 rounded-[2rem] bg-purple-200/60 blur-2xl" />


            {/* Image container */}

            <div className="relative min-h-[430px] overflow-hidden rounded-[2rem] border border-white shadow-2xl">


              {/* IMAGE 1 */}

              <div
                className="hero-slide hero-slide-1 absolute inset-0"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=85')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />


              {/* IMAGE 2 */}

              <div
                className="hero-slide hero-slide-2 absolute inset-0"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=85')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />


              {/* IMAGE 3 */}

              <div
                className="hero-slide hero-slide-3 absolute inset-0"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=85')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />


              {/* DARK GRADIENT */}

              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0f]/80 via-[#0b0b0f]/20 to-transparent" />


              {/* IMAGE TEXT */}

              <div className="absolute bottom-0 left-0 right-0 p-7 text-white">

                <p className="text-sm font-medium text-purple-300">
                  YOUR LEARNING JOURNEY
                </p>

                <h3 className="mt-2 text-2xl font-bold">
                  Build skills that move you forward.
                </h3>

                <p className="mt-2 max-w-md text-sm leading-6 text-slate-200">
                  Learn through structured courses and measure your
                  progress along the way.
                </p>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =========================================
          FEATURES
      ========================================= */}

      <section className="border-y border-slate-200 bg-white">

        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">

          <div className="max-w-2xl">

            <p className="text-sm font-bold uppercase tracking-widest text-purple-600">
              Why SmartLMS
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Everything students need to learn better.
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              A focused learning environment designed around courses,
              assessments and measurable progress.
            </p>

          </div>


          <div className="mt-12 grid gap-6 md:grid-cols-3">

            {features.map((feature) => (

              <div
                key={feature.number}
                className="group rounded-2xl border border-slate-200 bg-[#f7f5ff] p-7 transition hover:-translate-y-1 hover:border-purple-200 hover:bg-purple-50 hover:shadow-lg"
              >

                <span className="text-sm font-bold text-purple-600">
                  {feature.number}
                </span>

                <h3 className="mt-6 text-xl font-bold">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {feature.description}
                </p>

                <div className="mt-6 text-sm font-bold text-purple-600">
                  Explore feature →
                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =========================================
          COURSES
      ========================================= */}

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">

        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

          <div>

            <p className="text-sm font-bold uppercase tracking-widest text-purple-600">
              Featured Courses
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Start learning today
            </h2>

            <p className="mt-3 text-slate-600">
              Explore popular courses from our learning platform.
            </p>

          </div>


          <a
            href="/courses"
            className="text-sm font-bold text-purple-600 hover:text-purple-700"
          >
            View all courses →
          </a>

        </div>


        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">

          {courses.map((course) => (

            <article
              key={course.title}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl"
            >

              <div
                className="h-52"
                style={{
                  backgroundImage: `url('${course.image}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />


              <div className="p-6">

                <div className="flex items-center justify-between gap-3">

                  <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-bold text-purple-700">
                    {course.category}
                  </span>

                  <span className="text-xs font-medium text-slate-500">
                    {course.level}
                  </span>

                </div>


                <h3 className="mt-4 text-xl font-bold">
                  {course.title}
                </h3>


                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">

                  <span>
                    {course.lessons}
                  </span>

                  <span>
                    {course.students}
                  </span>

                </div>


                <a
                  href="/courses"
                  className="mt-5 block rounded-lg bg-[#0b0b0f] px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-purple-600"
                >
                  View Course
                </a>

              </div>

            </article>

          ))}

        </div>

      </section>


      {/* =========================================
          CTA
      ========================================= */}

      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">

        <div className="relative overflow-hidden rounded-3xl bg-[#0b0b0f] px-8 py-14 text-center text-white sm:px-12">

          <div className="absolute -left-20 -top-20 h-60 w-60 rounded-full bg-purple-600/30 blur-3xl" />

          <div className="absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-purple-500/20 blur-3xl" />


          <div className="relative">

            <p className="text-sm font-bold uppercase tracking-widest text-purple-300">
              Start your journey
            </p>

            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold sm:text-4xl">
              Ready to take your learning to the next level?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-slate-400">
              Join SmartLMS and keep your courses, quizzes and progress
              organized in one place.
            </p>

            <a
              href="/courses"
              className="mt-8 inline-block rounded-xl bg-purple-600 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-purple-700"
            >
              Explore Courses →
            </a>

          </div>

        </div>

      </section>


      {/* =========================================
          FOOTER
      ========================================= */}

      <footer className="border-t border-slate-200 bg-white">

        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8">

          <div>

            <p className="font-bold">
              🎓 SmartLMS
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Learning Management System
            </p>

          </div>


          <p className="text-xs text-slate-500">
            © 2026 SmartLMS. made by iqrakhanii
          </p>

        </div>

      </footer>

    </main>
  );
}