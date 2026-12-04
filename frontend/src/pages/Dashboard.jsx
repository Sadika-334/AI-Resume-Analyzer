import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiUploadCloud, FiFileText, FiBarChart2, FiSettings,
  FiUser, FiLogOut, FiChevronRight, FiCheckCircle,
  FiAward, FiBriefcase, FiMenu, FiX, FiTrendingUp,
  FiTarget, FiAlertCircle, FiZap, FiCode, FiStar,
} from "react-icons/fi";

const toArray = (value) => {
  if (Array.isArray(value)) return value;
  if (typeof value === "string" && value.trim()) {
    return value.split(/[,;\n]/).map((item) => item.trim()).filter(Boolean);
  }
  return [];
};

const displayText = (item) => {
  if (typeof item === "string" || typeof item === "number") return String(item);
  if (!item || typeof item !== "object") return "";
  return item.name || item.skill || item.title || item.text ||
    item.description || item.keyword || item.recommendation || "";
};

const getStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem("currentUser") || "{}");
  } catch {
    return {};
  }
};

function Dashboard() {
  const navigate = useNavigate();
  const [resumeResult, setResumeResult] = useState(null);
  const [resumeHistory, setResumeHistory] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const loadDashboardData = () => {
      try {
        const savedResult = localStorage.getItem("resumeResult");
        setResumeResult(savedResult ? JSON.parse(savedResult) : null);
      } catch (error) {
        console.error("Could not load resume result:", error);
        setResumeResult(null);
      }

      try {
        const savedHistory = JSON.parse(localStorage.getItem("resumeHistory") || "[]");
        setResumeHistory(Array.isArray(savedHistory) ? savedHistory : []);
      } catch (error) {
        console.error("Could not load resume history:", error);
        setResumeHistory([]);
      }
    };

    loadDashboardData();
    window.addEventListener("focus", loadDashboardData);
    return () => window.removeEventListener("focus", loadDashboardData);
  }, []);

  const currentUser = getStoredUser();
  const email = currentUser.email || localStorage.getItem("userEmail") || "student@example.com";
  const firstName = (currentUser.name || email.split("@")[0] || "Student")
    .replace(/[._-]/g, " ").trim().split(" ")[0]
    .replace(/\b\w/g, (char) => char.toUpperCase());

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return "Good morning";
    if (hour >= 12 && hour < 17) return "Good afternoon";
    if (hour >= 17 && hour < 21) return "Good evening";
    return "Good night";
  }, []);

  // Support both the direct analysis object and { analysis: ... } storage formats.
  const analysis = resumeResult?.analysis || resumeResult?.data?.analysis || resumeResult || {};
  const atsScore = Math.max(0, Math.min(100, Number(
    analysis.atsScore ?? analysis.ATSScore ?? analysis.score ?? resumeResult?.atsScore ?? 0
  ) || 0));

  const skills = toArray(analysis.skills ?? analysis.detectedSkills);
  const projects = toArray(analysis.projects);
  const strengths = toArray(analysis.strengths ?? analysis.keyStrengths);
  const weaknesses = toArray(analysis.weaknesses ?? analysis.areasForImprovement);
  const missingSkills = toArray(analysis.missingSkills ?? analysis.missing_skills);
  const recommendations = toArray(
    analysis.recommendations ?? analysis.suggestions ?? analysis.improvementSuggestions
  );
  const hasAnalysis = Boolean(resumeResult);
  const summary = analysis.summary || analysis.overview || "";

  const getScoreStatus = (score) => {
    if (score >= 80) return "Excellent";
    if (score >= 65) return "Good";
    if (score >= 50) return "Fair";
    return "Needs improvement";
  };

  const getScoreMessage = (score) => {
    if (!hasAnalysis) return "Upload your resume to see your ATS compatibility score.";
    if (score >= 80) return "Your resume has a strong ATS compatibility score.";
    if (score >= 65) return "Your resume has a good foundation. A few changes may help.";
    if (score >= 50) return "Review the improvement suggestions to strengthen your resume.";
    return "Use the recommendations below to improve your resume.";
  };

  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const scoreOffset = circumference - (atsScore / 100) * circumference;

  // Keep analysis history available after logout; only clear the signed-in identity.
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  const latestHistory = resumeHistory.slice(0, 5);

  return (
    <div className="min-h-screen bg-[#F6F1FF] text-[#334155] flex overflow-hidden">
      {sidebarOpen && (
        <button
          aria-label="Close navigation overlay"
          className="fixed inset-0 bg-[#24133D]/30 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`fixed lg:static z-50 top-0 left-0 h-screen w-[270px] bg-white border-r border-[#E9DDFB] flex flex-col shadow-[0_8px_30px_rgba(56,32,95,0.05)] transform transition-transform duration-300 ${
        sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      }`}>
        <div className="h-[82px] px-6 flex items-center justify-between border-b border-[#F0EAF9]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#EC4899] flex items-center justify-center shadow-lg shadow-purple-200">
              <FiZap className="text-white text-xl" />
            </div>
            <div>
              <h2 className="font-bold text-[17px] text-[#38205F]">AI Resume</h2>
              <p className="text-[11px] tracking-[0.18em] text-[#9B8AB5]">ANALYZER</p>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-[#7C6A96]" aria-label="Close menu">
            <FiX size={22} />
          </button>
        </div>

        <div className="flex-1 px-4 py-6">
          <p className="text-[10px] font-bold tracking-[0.2em] text-[#A496B8] px-3 mb-3">WORKSPACE</p>
          <nav className="space-y-2">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-[#F2EAFE] border border-[#E5D7FA] text-[#6D28D9] font-semibold">
              <FiBarChart2 /><span>Dashboard</span>
            </button>
            <button onClick={() => navigate("/upload")} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[#71627F] hover:text-[#6D28D9] hover:bg-[#FAF7FF] transition">
              <FiUploadCloud /><span>Upload Resume</span>
            </button>
            <button onClick={() => navigate("/result")} disabled={!hasAnalysis} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[#71627F] hover:text-[#6D28D9] hover:bg-[#FAF7FF] transition disabled:opacity-40">
              <FiFileText /><span>Full Analysis</span>
            </button>
          </nav>

          <p className="text-[10px] font-bold tracking-[0.2em] text-[#A496B8] px-3 mt-8 mb-3">ACCOUNT</p>
          <nav className="space-y-2">
            
            <button
             type="button"
             onClick={() => navigate("/settings")}
             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[#71627F] hover:text-[#6D28D9] hover:bg-[#FAF7FF] transition"
            >
             <FiSettings />
             <span>Settings</span>
            </button>

            <button
              type="button"
              onClick={() => navigate("/settings")}
             
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[#71627F] hover:text-[#6D28D9] hover:bg-[#FAF7FF] transition"
            >
             <FiUser />
             <span>Profile</span>
            </button>
          </nav>
        </div>

        <div className="mx-4 mb-4 p-4 rounded-2xl bg-gradient-to-br from-[#F4ECFF] to-[#FFF0F7] border border-[#E9DDFB]">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-lg bg-white flex items-center justify-center text-[#9333EA]"><FiAward /></div>
            <span className="text-sm font-bold text-[#493064]">Student Plan</span>
          </div>
          <p className="text-xs text-[#776888] leading-relaxed">Core resume analysis is free for students.</p>
          <div className="mt-3 inline-flex items-center gap-1 text-xs text-[#16A36A] font-semibold">
            <FiCheckCircle /> Free Access
          </div>
        </div>

        <div className="border-t border-[#F0EAF9] p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#A78BFA] to-[#EC4899] text-white flex items-center justify-center font-bold">
              {firstName.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[#38205F] truncate">{firstName}</p>
              <p className="text-xs text-[#9688A6] truncate">{email}</p>
            </div>
            <button onClick={handleLogout} title="Logout" aria-label="Logout" className="text-[#9688A6] hover:text-[#E11D48] transition">
              <FiLogOut />
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 min-w-0 overflow-y-auto">
        <header className="h-[82px] border-b border-[#E9DDFB] px-5 sm:px-8 flex items-center justify-between bg-white/90 backdrop-blur-xl sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden w-10 h-10 rounded-xl bg-[#F6F1FF] text-[#6D28D9] flex items-center justify-center" aria-label="Open menu">
              <FiMenu />
            </button>
            <div>
              <p className="text-xs tracking-wide text-[#A08EB7]">AI RESUME ANALYZER</p>
              <h2 className="font-bold text-lg text-[#38205F]">Dashboard</h2>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-[#FAF7FF] border border-[#EEE5FA] text-xs text-[#806D99]">
              <span className="w-2 h-2 rounded-full bg-[#22C55E]" /> Your workspace
            </div>
            <button onClick={() => navigate("/upload")} className="flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] hover:from-[#6D28D9] hover:to-[#9333EA] text-white transition font-semibold shadow-lg shadow-purple-200 text-sm">
              <FiUploadCloud /> <span className="hidden sm:inline">Analyze Resume</span><span className="sm:hidden">Upload</span>
            </button>
          </div>
        </header>

        <div className="p-5 sm:p-8 max-w-[1500px] mx-auto">
          <section className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="text-[#9333EA] text-sm font-semibold mb-2">{greeting}, {firstName} <span role="img" aria-label="wave">👋</span></p>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#38205F]">Resume Performance Overview</h1>
              <p className="text-[#786A89] mt-2">Track your resume performance and discover ways to improve your career opportunities.</p>
            </div>
            <div className="inline-flex items-center gap-2 self-start md:self-auto px-3 py-2 rounded-full bg-white border border-[#E9DDFB] text-xs text-[#806D99]">
              <FiStar className="text-[#EC4899]" /> AI-powered career insights
            </div>
          </section>

          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">
            <StatCard title="ATS Score" value={hasAnalysis ? `${atsScore}/100` : "--"} description={hasAnalysis ? getScoreStatus(atsScore) : "No analysis yet"} icon={<FiAward />} accent="purple" />
            <StatCard title="Resume Analyses" value={resumeHistory.length} description="Saved analyses" icon={<FiFileText />} accent="pink" />
            <StatCard title="Skills Detected" value={skills.length || "--"} description="From latest resume" icon={<FiZap />} accent="violet" />
            <StatCard title="Projects" value={projects.length || "--"} description="From latest resume" icon={<FiBriefcase />} accent="rose" />
          </section>

          <section className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-6">
            <div className="xl:col-span-2 rounded-2xl border border-[#E9DDFB] bg-white p-6 shadow-[0_8px_30px_rgba(56,32,95,0.04)]">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-[#38205F]">ATS Performance</h3>
                    {resumeHistory.length > 1 && <span className="flex items-center gap-1 text-xs text-[#16A36A]"><FiTrendingUp /> Tracking</span>}
                  </div>
                  <p className="text-xs text-[#9A8BAB] mt-1">Your saved resume scores over time</p>
                </div>
                <FiBarChart2 className="text-[#A78BFA] text-xl" />
              </div>
              {resumeHistory.length > 0 ? (
                <>
                  <ATSChart history={resumeHistory} />
                  <div className="flex justify-between mt-3 text-xs text-[#9A8BAB]">
                    <span>{resumeHistory.length} saved {resumeHistory.length === 1 ? "analysis" : "analyses"}</span>
                    <span>Latest: <strong className="text-[#7C3AED]">{atsScore}/100</strong></span>
                  </div>
                </>
              ) : (
                <EmptyState icon={<FiBarChart2 />} title="No performance data yet" message="Analyze your resume to start tracking your ATS score." action="Analyze Resume" onAction={() => navigate("/upload")} />
              )}
            </div>

            <div className="rounded-2xl border border-[#E9DDFB] bg-white p-6 shadow-[0_8px_30px_rgba(56,32,95,0.04)]">
              <div className="flex items-center justify-between">
                <div><h3 className="font-bold text-[#38205F]">ATS Score</h3><p className="text-xs text-[#9A8BAB] mt-1">Latest analysis</p></div>
                <FiTarget className="text-[#A78BFA] text-xl" />
              </div>
              <div className="flex flex-col items-center py-6">
                <div className="relative w-40 h-40">
                  <svg width="160" height="160" className="-rotate-90">
                    <circle cx="80" cy="80" r={radius} fill="none" stroke="#F0EAF9" strokeWidth="12" />
                    <circle cx="80" cy="80" r={radius} fill="none" stroke="url(#scoreGradient)" strokeWidth="12" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={scoreOffset} />
                    <defs><linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#8B5CF6" /><stop offset="100%" stopColor="#EC4899" /></linearGradient></defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-extrabold text-[#38205F]">{hasAnalysis ? atsScore : "--"}</span>
                    <span className="text-xs text-[#A08EB7]">/ 100</span>
                  </div>
                </div>
                <p className="text-sm text-[#786A89] text-center mt-3">{getScoreMessage(atsScore)}</p>
              </div>
              <button onClick={() => navigate("/result")} disabled={!hasAnalysis} className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#F4ECFF] hover:bg-[#EDE2FF] disabled:opacity-40 disabled:cursor-not-allowed text-[#6D28D9] text-sm font-bold transition">
                View Full Analysis <FiChevronRight />
              </button>
            </div>
          </section>

          <section className="rounded-2xl border border-[#E9DDFB] bg-white p-6 mb-6 shadow-[0_8px_30px_rgba(56,32,95,0.04)]">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
              <div><h3 className="font-bold text-[#38205F]">Latest Resume Insights</h3><p className="text-xs text-[#9A8BAB] mt-1">Information returned by your resume analysis</p></div>
              {hasAnalysis && <span className="text-sm font-bold text-[#7C3AED]">{atsScore}/100 ATS score</span>}
            </div>
            {hasAnalysis ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <InsightCard title="Detected Skills" icon={<FiCode />} items={skills} empty="No skills were returned in this analysis." tone="purple" />
                <InsightCard title="Strengths" icon={<FiCheckCircle />} items={strengths} empty="No strengths were returned in this analysis." tone="green" />
                <InsightCard title="Weaknesses" icon={<FiAlertCircle />} items={weaknesses} empty="No weaknesses were returned in this analysis." tone="pink" />
                <InsightCard title="Missing Skills" icon={<FiTarget />} items={missingSkills} empty="No missing skills were returned in this analysis." tone="amber" />
                <div className="md:col-span-2 rounded-xl border border-[#F1E6FA] bg-[#FCFAFF] p-4">
                  <div className="flex items-center gap-2 mb-3 text-[#6D28D9]"><FiZap /><h4 className="font-bold text-sm">AI Recommendations</h4></div>
                  {recommendations.length ? (
                    <ul className="space-y-2">
                      {recommendations.slice(0, 6).map((item, index) => <li key={index} className="flex gap-2 text-sm text-[#5D526B]"><span className="text-[#EC4899] font-bold">{index + 1}.</span><span>{displayText(item)}</span></li>)}
                    </ul>
                  ) : <p className="text-sm text-[#9A8BAB]">No recommendations were returned in this analysis. Open Full Analysis to review the complete report.</p>}
                </div>
              </div>
            ) : (
              <EmptyState icon={<FiFileText />} title="Your insights will appear here" message="Upload a PDF resume to see your skills, strengths, weaknesses, and AI recommendations." action="Upload Resume" onAction={() => navigate("/upload")} />
            )}
          </section>

          {hasAnalysis && summary && (
            <section className="rounded-2xl border border-[#E8DDFB] bg-gradient-to-r from-[#F1EAFE] via-white to-[#FFF0F7] p-6 mb-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-white text-[#9333EA] flex items-center justify-center shadow-sm"><FiStar /></div>
                <div><h3 className="font-bold text-[#38205F] mb-1">AI Resume Summary</h3><p className="text-sm text-[#665873] leading-relaxed">{summary}</p></div>
              </div>
            </section>
          )}

          <section className="rounded-2xl border border-[#E9DDFB] bg-white p-6 mb-6 shadow-[0_8px_30px_rgba(56,32,95,0.04)]">
            <div className="flex items-center justify-between mb-5">
              <div><h3 className="font-bold text-[#38205F]">Recent Analysis</h3><p className="text-xs text-[#9A8BAB] mt-1">Your latest saved resume reports</p></div>
              <span className="text-xs text-[#9A8BAB]">{resumeHistory.length} total</span>
            </div>
            {latestHistory.length ? (
              <div className="space-y-3">
                {latestHistory.map((item, index) => (
                  <div key={item.id || `${item.fileName || "resume"}-${index}`} className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-[#FCFAFF] border border-[#F0EAF9] hover:border-[#DCCAF7] transition">
                    <div className="w-10 h-10 rounded-xl bg-[#F1EAFE] text-[#8B5CF6] flex items-center justify-center flex-shrink-0"><FiFileText /></div>
                    <div className="flex-1 min-w-0"><p className="font-semibold text-sm text-[#49345F] truncate">{item.fileName || "Resume"}</p><p className="text-xs text-[#A08EB7] mt-1">{formatDate(item.uploadedAt)}</p></div>
                    <div className="text-right"><p className="text-lg font-extrabold text-[#7C3AED]">{item.atsScore ?? 0}</p><p className="text-[10px] text-[#A08EB7]">ATS</p></div>
                    <button onClick={() => navigate("/result")} className="w-9 h-9 rounded-lg bg-white border border-[#E9DDFB] hover:bg-[#F4ECFF] text-[#7C3AED] flex items-center justify-center" aria-label="Open latest analysis"><FiChevronRight /></button>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState icon={<FiFileText />} title="No resume analyses yet" message="Your completed resume analyses will be listed here." action="Upload your first resume" onAction={() => navigate("/upload")} />
            )}
          </section>

          <section className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-6">
            <div className="rounded-2xl border border-[#E9DDFB] bg-white p-6 shadow-[0_8px_30px_rgba(56,32,95,0.04)]">
              <h3 className="font-bold text-[#38205F]">Quick Actions</h3>
              <p className="text-xs text-[#9A8BAB] mt-1 mb-5">Continue improving your resume</p>
              <div className="space-y-3">
                <ActionButton icon={<FiUploadCloud />} title="Analyze Resume" description="Upload a new resume" onClick={() => navigate("/upload")} />
                <ActionButton icon={<FiFileText />} title="Full Analysis" description="Review your latest report" onClick={() => navigate("/result")} disabled={!hasAnalysis} />
              </div>
            </div>
            <div className="xl:col-span-2 rounded-2xl border border-[#E8DDFB] bg-gradient-to-r from-[#F1EAFE] via-white to-[#FFF0F7] p-6">
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <div className="w-12 h-12 rounded-xl bg-white text-[#9333EA] shadow-sm flex items-center justify-center flex-shrink-0"><FiZap className="text-xl" /></div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2"><h3 className="font-bold text-[#38205F]">AI Career Insight</h3><span className="text-[10px] px-2 py-1 rounded-full bg-[#FCE7F3] text-[#BE185D] border border-[#FBCFE8]">SMART ANALYSIS</span></div>
                  <p className="text-sm text-[#665873] leading-relaxed">{hasAnalysis ? (summary || getScoreMessage(atsScore)) : "Upload your resume and the AI will review your ATS compatibility, skills, keywords, and improvement opportunities."}</p>
                </div>
                <button onClick={() => navigate(hasAnalysis ? "/result" : "/upload")} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-semibold whitespace-nowrap shadow-md shadow-purple-200">
                  {hasAnalysis ? "View Insights" : "Start Analysis"} <FiChevronRight />
                </button>
              </div>
            </div>
          </section>

          <footer className="text-center py-8"><p className="text-xs text-[#A496B8]">AI Resume Analyzer • Built for students • Core analysis is free</p></footer>
        </div>
      </main>
    </div>
  );
}

function StatCard({ title, value, description, icon, accent }) {
  const accents = {
    purple: "bg-[#F1EAFE] text-[#7C3AED]",
    pink: "bg-[#FCE7F3] text-[#DB2777]",
    violet: "bg-[#EDE9FE] text-[#6D28D9]",
    rose: "bg-[#FFF1F2] text-[#E11D48]",
  };
  return (
    <div className="rounded-2xl border border-[#E9DDFB] bg-white p-5 shadow-[0_8px_30px_rgba(56,32,95,0.04)] hover:-translate-y-0.5 transition">
      <div className="flex items-start justify-between">
        <div><p className="text-sm font-medium text-[#8B7B9D]">{title}</p><p className="text-3xl font-extrabold text-[#38205F] mt-2">{value}</p></div>
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl ${accents[accent] || accents.purple}`}>{icon}</div>
      </div>
      <p className="text-xs text-[#A496B8] mt-4">{description}</p>
    </div>
  );
}

function InsightCard({ title, icon, items, empty, tone }) {
  const tones = {
    purple: "bg-[#F1EAFE] text-[#7C3AED]",
    green: "bg-[#EAFBF2] text-[#15945B]",
    pink: "bg-[#FCE7F3] text-[#DB2777]",
    amber: "bg-[#FFF7E6] text-[#B7791F]",
  };
  const shown = items.map(displayText).filter(Boolean);
  return (
    <div className="rounded-xl border border-[#F0EAF9] p-4">
      <div className="flex items-center gap-2 mb-3"><span className={`w-8 h-8 rounded-lg flex items-center justify-center ${tones[tone]}`}>{icon}</span><h4 className="font-bold text-sm text-[#49345F]">{title}</h4><span className="ml-auto text-xs text-[#A08EB7]">{shown.length}</span></div>
      {shown.length ? (
        <div className="flex flex-wrap gap-2">{shown.slice(0, 12).map((item, index) => <span key={`${item}-${index}`} className="px-2.5 py-1.5 rounded-lg bg-[#FAF7FF] border border-[#F0EAF9] text-xs text-[#62536F]">{item}</span>)}</div>
      ) : <p className="text-xs text-[#A496B8]">{empty}</p>}
    </div>
  );
}

function ActionButton({ icon, title, description, onClick, disabled }) {
  return (
    <button onClick={onClick} disabled={disabled} className="w-full flex items-center gap-3 p-3 rounded-xl bg-[#FCFAFF] border border-[#F0EAF9] hover:border-[#DCCAF7] hover:bg-[#F8F3FF] disabled:opacity-40 transition text-left">
      <span className="w-9 h-9 rounded-lg bg-[#F1EAFE] text-[#7C3AED] flex items-center justify-center">{icon}</span>
      <span className="flex-1"><span className="block text-sm font-semibold text-[#49345F]">{title}</span><span className="block text-[11px] text-[#A08EB7] mt-0.5">{description}</span></span>
      <FiChevronRight className="text-[#A08EB7]" />
    </button>
  );
}

function EmptyState({ icon, title, message, action, onAction }) {
  return (
    <div className="min-h-[180px] flex flex-col items-center justify-center text-center py-6">
      <div className="w-12 h-12 rounded-xl bg-[#F4ECFF] text-[#9B6BEA] flex items-center justify-center text-xl mb-3">{icon}</div>
      <p className="font-semibold text-[#49345F]">{title}</p>
      <p className="text-sm text-[#9A8BAB] mt-1 max-w-md">{message}</p>
      {action && <button onClick={onAction} className="mt-4 text-sm font-semibold text-[#7C3AED] hover:text-[#EC4899]">{action} →</button>}
    </div>
  );
}



function ATSChart({ history }) {
  const data = [...history].reverse().slice(-10);

  const width = 760;
  const height = 270;
  const left = 48;
  const right = 24;
  const top = 35;
  const bottom = 55;

  const chartWidth = width - left - right;
  const chartHeight = height - top - bottom;

  const getY = (score) =>
    top + ((100 - score) / 100) * chartHeight;

  const slotWidth = chartWidth / Math.max(data.length, 1);
  const barWidth = Math.min(42, slotWidth * 0.48);

  return (
    <div className="w-full rounded-2xl bg-gradient-to-br from-[#FCFAFF] to-[#FFF5FA] p-4 sm:p-5">
      <div className="flex justify-between items-center mb-5">
        <div>
          <p className="text-xs font-semibold tracking-widest text-[#A08EB7]">
            PERFORMANCE TREND
          </p>
          <h4 className="text-base font-bold text-[#38205F] mt-1">
            ATS Score History
          </h4>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#8B7B9D]">
          <span className="w-3 h-3 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#EC4899]" />
          ATS Score
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-[260px]"
        role="img"
        aria-label="Bar chart showing saved ATS scores over time"
      >
        <defs>
          <linearGradient id="atsBarGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
        </defs>

        {[0, 25, 50, 75, 100].map((value) => {
          const y = getY(value);

          return (
            <g key={value}>
              <line
                x1={left}
                y1={y}
                x2={width - right}
                y2={y}
                stroke="#EDE5F7"
                strokeWidth="1"
                strokeDasharray="4 5"
              />
              <text
                x="5"
                y={y + 4}
                fill="#A496B8"
                fontSize="11"
              >
                {value}
              </text>
            </g>
          );
        })}

        {data.map((item, index) => {
          const score = Math.max(
            0,
            Math.min(100, Number(item.atsScore) || 0)
          );

          const x =
            left + slotWidth * index + (slotWidth - barWidth) / 2;

          const barHeight = Math.max(
            3,
            (score / 100) * chartHeight
          );

          const y = height - bottom - barHeight;

          const date = item.uploadedAt
            ? new Date(item.uploadedAt)
            : null;

          const dateLabel =
            date && !Number.isNaN(date.getTime())
              ? date.toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                })
              : `Analysis ${index + 1}`;

          return (
            <g key={item.id || index}>
              <rect
                x={x}
                y={top}
                width={barWidth}
                height={chartHeight}
                rx="10"
                fill="#F4ECFF"
                opacity="0.55"
              />

              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                rx="10"
                fill="url(#atsBarGradient)"
              >
                <title>{`ATS Score: ${score}/100`}</title>
              </rect>

              <text
                x={x + barWidth / 2}
                y={Math.max(top - 8, y - 10)}
                textAnchor="middle"
                fill="#6D28D9"
                fontSize="13"
                fontWeight="bold"
              >
                {score}
              </text>

              <text
                x={x + barWidth / 2}
                y={height - 20}
                textAnchor="middle"
                fill="#9686A8"
                fontSize="11"
              >
                {dateLabel}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="border-t border-[#EEE5F8] pt-4 mt-2 flex justify-between items-center">
        <span className="text-xs text-[#9686A8]">
          {data.length} {data.length === 1 ? "analysis" : "analyses"}
        </span>

        <span className="text-sm font-bold text-[#7C3AED]">
          Latest score: {data.length
            ? `${Number(data[data.length - 1].atsScore) || 0}/100`
            : "--"}
        </span>
      </div>
    </div>
  );
}


function formatDate(date) {
  if (!date) return "Date unavailable";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "Date unavailable";
  return parsed.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

export default Dashboard;
