
import { Link } from "react-router-dom";

export default function Home() {
  const features = [
    {
      icon: "📊",
      title: "ATS Resume Score",
      description:
        "Check how well your resume performs with Applicant Tracking Systems.",
    },
    {
      icon: "✨",
      title: "AI Resume Analysis",
      description:
        "Get intelligent feedback and suggestions to improve your resume.",
    },
    {
      icon: "🎯",
      title: "Skills Detection",
      description:
        "Identify your skills and discover important missing skills.",
    },
    {
      icon: "🚀",
      title: "Career Insights",
      description:
        "Get helpful insights to improve your resume and career opportunities.",
    },
  ];

  const steps = [
    ["01", "Create Your Account", "Sign up and access your personal dashboard."],
    ["02", "Upload Your Resume", "Upload your resume in PDF format for analysis."],
    ["03", "Get AI Insights", "Review your ATS score, skills, and suggestions."],
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-[#F5F0FF] text-[#39245F]">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-purple-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#873DE5] to-[#E34BA8] text-2xl text-white shadow-lg shadow-purple-200">
              ✦
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-[#39245F]">
                ResumeAI
              </h2>
              <p className="text-[10px] font-semibold tracking-[3px] text-purple-400">
                ANALYZER
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-9 text-sm font-semibold text-[#827493] md:flex">
            <a href="#features" className="transition hover:text-[#873DE5]">
              Features
            </a>
            <a href="#how-it-works" className="transition hover:text-[#873DE5]">
              How It Works
            </a>
          </div>

          <div className="flex items-center gap-5">
            <Link
              to="/login"
              className="hidden font-semibold text-[#6F5B85] transition hover:text-[#873DE5] sm:block"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="rounded-xl bg-gradient-to-r from-[#873DE5] to-[#E34BA8] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-1 hover:shadow-xl"
            >
              Get Started ↗
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative">
        <div className="pointer-events-none absolute -right-32 -top-20 h-96 w-96 rounded-full bg-purple-200/50 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 top-60 h-80 w-80 rounded-full bg-pink-200/40 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:py-28">

          {/* Hero Text */}
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white px-4 py-2 text-xs font-bold tracking-widest text-[#873DE5] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#E34BA8]" />
              YOUR AI CAREER PARTNER
            </div>

            <h1 className="max-w-2xl text-5xl font-extrabold leading-tight tracking-tight text-[#39245F] sm:text-6xl">
              Your Next Career Move Starts With a
              <span className="block bg-gradient-to-r from-[#873DE5] to-[#E34BA8] bg-clip-text text-transparent">
                Better Resume.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-[#827493]">
              Make your resume stand out with AI-powered analysis. Discover
              your ATS score, identify missing skills, and move closer to your
              dream job.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/register"
                className="rounded-xl bg-gradient-to-r from-[#873DE5] to-[#E34BA8] px-7 py-4 font-bold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-1 hover:shadow-xl"
              >
                Get Started Free →
              </Link>

              <a
                href="#features"
                className="rounded-xl border border-purple-200 bg-white px-7 py-4 font-bold text-[#6F4B91] shadow-sm transition hover:border-purple-400 hover:bg-purple-50"
              >
                Explore Features
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-6 text-sm font-medium text-[#92849F]">
              <span>✓ Easy to use</span>
              <span>✓ AI-powered insights</span>
              <span>✓ Student friendly</span>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="relative mx-auto w-full max-w-xl">

            <div className="absolute -right-3 -top-5 z-10 rounded-2xl border border-purple-100 bg-white px-5 py-4 shadow-xl sm:-right-5">
              <div className="flex items-center gap-3">
                <span className="text-2xl text-[#873DE5]">✦</span>
                <div>
                  <p className="text-sm font-bold text-[#39245F]">AI Analysis</p>
                  <p className="text-xs text-[#92849F]">Resume analyzed</p>
                </div>
                <span className="text-xl text-emerald-500">✓</span>
              </div>
            </div>

            <div className="rounded-3xl border border-purple-100 bg-white p-5 shadow-[0_20px_70px_rgba(111,65,160,0.15)] sm:p-7">

              <div className="mb-7 flex items-center justify-between">
                <div>
                  <p className="text-xs font-extrabold tracking-widest text-[#873DE5]">
                    YOUR DASHBOARD
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-[#39245F]">
                    Resume Overview
                  </h3>
                </div>
                <span className="text-2xl text-purple-300">•••</span>
              </div>

              {/* Score Card */}
              <div className="flex flex-wrap items-center gap-6 rounded-2xl border border-purple-100 bg-[#FAF7FF] p-5 sm:p-6">
                <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-tr from-[#873DE5] via-[#BD55C5] to-[#E34BA8] p-2">
                  <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-white">
                    <span className="text-3xl font-extrabold text-[#39245F]">
                      87
                    </span>
                    <span className="text-xs text-[#92849F]">/100</span>
                  </div>
                </div>

                <div>
                  <p className="font-bold text-[#873DE5]">✦ Excellent Score</p>
                  <p className="mt-2 text-lg font-bold text-[#39245F]">
                    Great progress!
                  </p>
                  <p className="mt-1 text-sm text-[#92849F]">
                    Your resume is performing well.
                  </p>
                </div>
              </div>

              {/* Statistics */}
              <div className="mt-6 grid grid-cols-3 gap-3">
                {[
                  ["13", "Skills Found", "✧"],
                  ["07", "Missing Skills", "⌕"],
                  ["03", "Job Matches", "↗"],
                ].map(([number, label, icon]) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-purple-100 bg-white p-3 sm:p-4"
                  >
                    <p className="text-lg text-[#873DE5]">{icon}</p>
                    <p className="mt-2 text-2xl font-extrabold text-[#39245F]">
                      {number}
                    </p>
                    <p className="mt-1 text-xs text-[#92849F]">{label}</p>
                  </div>
                ))}
              </div>

              {/* Skills */}
              <div className="mt-6 rounded-2xl border border-purple-100 bg-white p-5">
                <div className="mb-5 flex items-center justify-between">
                  <h4 className="font-bold text-[#39245F]">Skills Analysis</h4>
                  <span className="text-xs font-semibold text-[#873DE5]">
                    AI Insights
                  </span>
                </div>

                {[
                  ["React.js", "92%", "92%"],
                  ["Python", "85%", "85%"],
                  ["Java", "78%", "78%"],
                ].map(([skill, score, width]) => (
                  <div key={skill} className="mb-4 last:mb-0">
                    <div className="mb-2 flex justify-between text-xs font-medium text-[#827493]">
                      <span>{skill}</span>
                      <span>{score}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-purple-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#873DE5] to-[#E34BA8]"
                        style={{ width }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl bg-gradient-to-r from-purple-50 to-pink-50 p-4 text-center text-sm font-semibold text-[#873DE5]">
                ✨ Improve your resume with AI-powered insights
              </div>
            </div>

            <div className="absolute -bottom-5 -left-4 rounded-2xl border border-purple-100 bg-white px-5 py-3 shadow-xl sm:-left-8">
              <p className="text-sm font-bold text-[#39245F]">
                ✓ Resume Score Improved
              </p>
              <p className="mt-1 text-xs text-[#92849F]">
                Your career journey starts here
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-bold tracking-widest text-[#873DE5]">
              OUR FEATURES
            </span>
            <h2 className="mt-4 text-4xl font-extrabold text-[#39245F]">
              Everything You Need to
              <span className="block bg-gradient-to-r from-[#873DE5] to-[#E34BA8] bg-clip-text text-transparent">
                Improve Your Resume
              </span>
            </h2>
            <p className="mt-5 leading-7 text-[#92849F]">
              Powerful AI tools designed to help you build a stronger resume
              and improve your career opportunities.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-3xl border border-purple-100 bg-[#FAF8FF] p-7 transition duration-300 hover:-translate-y-2 hover:border-purple-300 hover:bg-white hover:shadow-xl hover:shadow-purple-100"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-100 to-pink-100 text-2xl">
                  {feature.icon}
                </div>
                <h3 className="mt-6 text-lg font-bold text-[#39245F]">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#92849F]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-[#F5F0FF] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <span className="text-sm font-bold tracking-widest text-[#873DE5]">
              SIMPLE PROCESS
            </span>
            <h2 className="mt-4 text-4xl font-extrabold text-[#39245F]">
              How It Works
            </h2>
            <p className="mt-4 text-[#92849F]">
              Three simple steps to improve your resume.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {steps.map(([number, title, description]) => (
              <div
                key={number}
                className="rounded-3xl border border-purple-100 bg-white p-8 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-xl hover:shadow-purple-100"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#873DE5] to-[#E34BA8] text-xl font-extrabold text-white shadow-lg shadow-purple-200">
                  {number}
                </div>
                <h3 className="mt-6 text-xl font-bold text-[#39245F]">
                  {title}
                </h3>
                <p className="mt-3 leading-7 text-[#92849F]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-r from-[#873DE5] to-[#E34BA8] px-7 py-16 text-center shadow-xl shadow-purple-200 sm:px-12">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Ready to Improve Your Resume?
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-white/85">
            Start your journey today. Create your account and discover the
            power of AI resume analysis.
          </p>
          <Link
            to="/register"
            className="mt-8 inline-block rounded-xl bg-white px-8 py-4 font-bold text-[#873DE5] shadow-lg transition hover:-translate-y-1 hover:bg-purple-50"
          >
            Get Started Free →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-purple-100 bg-[#FAF8FF] px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <h3 className="text-lg font-extrabold text-[#39245F]">
              ResumeAI
            </h3>
            <p className="mt-1 text-xs text-[#92849F]">
              Your AI-powered career partner.
            </p>
          </div>

          <p className="text-xs text-[#A99BB5]">
            © 2026 ResumeAI Analyzer. All rights reserved.
          </p>

          <div className="flex gap-5 text-sm font-semibold text-[#827493]">
            <Link to="/login" className="hover:text-[#873DE5]">
              Login
            </Link>
            <Link to="/register" className="hover:text-[#873DE5]">
              Sign Up
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
