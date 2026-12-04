import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#030712] text-white overflow-hidden">

      {/* BACKGROUND EFFECTS */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-200px] left-[-150px] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[140px]" />
        <div className="absolute top-[20%] right-[-200px] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[140px]" />
        <div className="absolute bottom-[-250px] left-[35%] w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[140px]" />
      </div>

      {/* NAVBAR */}
      <nav className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 py-6 flex items-center justify-between">

        {/* LOGO */}
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => navigate("/")}
        >

          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <span className="text-xl font-black text-white">
              AI
            </span>
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-tight">
              Resume<span className="text-cyan-400">AI</span>
            </h1>

            <p className="text-[10px] text-slate-500 tracking-[0.2em] uppercase">
              Career Intelligence
            </p>
          </div>

        </div>

        {/* NAV BUTTONS */}
        <div className="flex items-center gap-3">

          <button
            onClick={() => navigate("/login")}
            className="px-5 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition font-medium"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/register")}
            className="px-5 py-2.5 rounded-lg bg-white text-slate-900 hover:bg-slate-200 transition font-semibold"
          >
            Get Started
          </button>

        </div>

      </nav>

      {/* HERO SECTION */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pt-16 md:pt-24 pb-20">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT SIDE */}
          <div>

            {/* BADGE */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 text-cyan-300 text-sm mb-7">

              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />

              AI-powered resume intelligence

            </div>

            {/* HEADING */}
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight">

              Turn your resume into a

              <span className="block mt-2 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
                career advantage.
              </span>

            </h2>

            {/* DESCRIPTION */}
            <p className="mt-7 text-lg md:text-xl text-slate-400 leading-relaxed max-w-xl">

              Upload your resume and let AI analyze your ATS score,
              skills, strengths, weaknesses, and career opportunities
              in seconds.

            </p>

            {/* CTA BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-4 mt-9">

              <button
                onClick={() => navigate("/register")}
                className="group px-7 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 font-bold text-lg shadow-xl shadow-blue-600/20 transition flex items-center justify-center gap-3"
              >

                Analyze My Resume

                <span className="group-hover:translate-x-1 transition">
                  →
                </span>

              </button>

              <button
                onClick={() => navigate("/login")}
                className="px-7 py-4 rounded-xl border border-slate-700 bg-white/[0.03] hover:bg-white/[0.07] hover:border-slate-600 font-semibold text-lg transition"
              >
                Sign In
              </button>

            </div>

            {/* TRUST TEXT */}
            <div className="flex flex-wrap items-center gap-6 mt-8 text-sm text-slate-500">

              <div className="flex items-center gap-2">
                <span className="text-cyan-400">✓</span>
                ATS Analysis
              </div>

              <div className="flex items-center gap-2">
                <span className="text-cyan-400">✓</span>
                AI Recommendations
              </div>

              <div className="flex items-center gap-2">
                <span className="text-cyan-400">✓</span>
                Skill Analysis
              </div>

            </div>

          </div>

          {/* RIGHT SIDE - DASHBOARD PREVIEW */}
          <div className="relative">

            {/* GLOW */}
            <div className="absolute inset-0 bg-blue-500/20 blur-[100px]" />

            {/* DASHBOARD CARD */}
            <div className="relative rounded-3xl border border-white/10 bg-[#0a1020]/90 backdrop-blur-xl shadow-2xl shadow-blue-950/40 overflow-hidden">

              {/* TOP BAR */}
              <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">

                <div className="flex items-center gap-2">

                  <div className="w-3 h-3 rounded-full bg-red-400/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400/70" />
                  <div className="w-3 h-3 rounded-full bg-green-400/70" />

                </div>

                <div className="text-xs text-slate-500">
                  Resume Analysis
                </div>

              </div>

              {/* DASHBOARD CONTENT */}
              <div className="p-6 md:p-8">

                <div className="flex items-center justify-between mb-7">

                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">
                      Candidate
                    </p>

                    <h3 className="text-xl font-bold mt-1">
                      Resume Overview
                    </h3>
                  </div>

                  <div className="px-3 py-1.5 rounded-lg bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-xs">
                    AI Analyzed
                  </div>

                </div>

                {/* SCORE */}
                <div className="rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-cyan-400/10 p-6">

                  <div className="flex items-center justify-between">

                    <div>

                      <p className="text-slate-400 text-sm">
                        ATS Compatibility
                      </p>

                      <p className="text-5xl font-black mt-2">
                        87
                        <span className="text-lg text-slate-500">
                          /100
                        </span>
                      </p>

                    </div>

                    {/* SCORE CIRCLE */}
                    <div className="w-24 h-24 rounded-full border-[7px] border-cyan-400/20 flex items-center justify-center">

                      <div className="text-center">

                        <p className="text-cyan-400 font-bold text-xl">
                          87%
                        </p>

                        <p className="text-[9px] text-slate-500">
                          SCORE
                        </p>

                      </div>

                    </div>

                  </div>

                  {/* PROGRESS */}
                  <div className="mt-6">

                    <div className="h-2 rounded-full bg-slate-800 overflow-hidden">

                      <div className="h-full w-[87%] bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" />

                    </div>

                  </div>

                </div>

                {/* STATS */}
                <div className="grid grid-cols-3 gap-3 mt-4">

                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">

                    <p className="text-2xl font-bold text-cyan-400">
                      13
                    </p>

                    <p className="text-xs text-slate-500 mt-1">
                      Skills Found
                    </p>

                  </div>

                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">

                    <p className="text-2xl font-bold text-purple-400">
                      07
                    </p>

                    <p className="text-xs text-slate-500 mt-1">
                      Missing Skills
                    </p>

                  </div>

                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5">

                    <p className="text-2xl font-bold text-blue-400">
                      03
                    </p>

                    <p className="text-xs text-slate-500 mt-1">
                      Job Matches
                    </p>

                  </div>

                </div>

                {/* AI INSIGHT */}
                <div className="mt-4 p-4 rounded-xl border border-purple-400/10 bg-purple-400/5">

                  <div className="flex gap-3">

                    <div className="w-9 h-9 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-300 font-bold">
                      AI
                    </div>

                    <div>

                      <p className="text-sm font-semibold">
                        AI Recommendation
                      </p>

                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        Add modern frameworks and measurable achievements
                        to improve your ATS competitiveness.
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </main>

      {/* FEATURES */}
      <section className="relative z-10 border-t border-white/5 bg-[#040916]/70">

        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">

          <div className="text-center mb-12">

            <p className="text-cyan-400 text-sm font-semibold uppercase tracking-[0.2em]">
              Powerful Analysis
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Everything you need to improve your resume
            </h2>

            <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
              Get intelligent insights designed to help you create a
              stronger, more competitive resume.
            </p>

          </div>

          <div className="grid md:grid-cols-3 gap-5">

            {/* FEATURE 1 */}
            <div className="group p-7 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] hover:border-cyan-400/20 transition">

              <div className="w-12 h-12 rounded-xl bg-cyan-400/10 border border-cyan-400/10 flex items-center justify-center text-cyan-400 font-bold text-lg">
                01
              </div>

              <h3 className="text-xl font-bold mt-6">
                ATS Score Analysis
              </h3>

              <p className="text-slate-500 mt-3 leading-relaxed">
                Understand how well your resume matches modern applicant
                tracking systems and hiring requirements.
              </p>

            </div>

            {/* FEATURE 2 */}
            <div className="group p-7 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] hover:border-purple-400/20 transition">

              <div className="w-12 h-12 rounded-xl bg-purple-400/10 border border-purple-400/10 flex items-center justify-center text-purple-400 font-bold text-lg">
                02
              </div>

              <h3 className="text-xl font-bold mt-6">
                Smart Skill Detection
              </h3>

              <p className="text-slate-500 mt-3 leading-relaxed">
                Identify your existing technical skills and discover the
                important skills missing from your resume.
              </p>

            </div>

            {/* FEATURE 3 */}
            <div className="group p-7 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] hover:border-blue-400/20 transition">

              <div className="w-12 h-12 rounded-xl bg-blue-400/10 border border-blue-400/10 flex items-center justify-center text-blue-400 font-bold text-lg">
                03
              </div>

              <h3 className="text-xl font-bold mt-6">
                Career Recommendations
              </h3>

              <p className="text-slate-500 mt-3 leading-relaxed">
                Receive AI-powered recommendations to strengthen your
                resume and improve your career opportunities.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/5">

        <div className="max-w-7xl mx-auto px-6 md:px-10 py-7 flex flex-col md:flex-row items-center justify-between gap-4">

          <div className="flex items-center gap-2">

            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-xs font-black">
              AI
            </div>

            <span className="text-sm text-slate-400">
              ResumeAI
            </span>

          </div>

          <p className="text-xs text-slate-600">
            AI-powered resume intelligence for modern job seekers
          </p>

        </div>

      </footer>

    </div>
  );
}

export default Home;