
import React from "react";
import jsPDF from "jspdf";
import { useNavigate } from "react-router-dom";

function Result() {
  const navigate = useNavigate();

  const data = localStorage.getItem("resumeResult");

  if (!data) {
    return (
      <div className="min-h-screen bg-[#F6F1FF] flex items-center justify-center p-6">
        <div className="bg-white border border-[#E9DDFB] rounded-3xl p-10 max-w-md text-center shadow-xl">
          <div className="text-6xl mb-5">📄</div>
          <h1 className="text-3xl font-black text-[#38205F]">
            No Analysis Found
          </h1>
          <p className="text-slate-500 mt-3">
            Please upload your resume to generate an AI analysis.
          </p>
          <button
            onClick={() => navigate("/")}
            className="mt-7 px-6 py-3 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white font-bold hover:scale-105 transition"
          >
            Upload Resume
          </button>
        </div>
      </div>
    );
  }

  let result = {};

  try {
    result = JSON.parse(data);
  } catch (error) {
    console.error("Invalid resume result:", error);

    return (
      <div className="min-h-screen bg-[#F6F1FF] flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl p-10 text-center shadow-xl">
          <div className="text-6xl mb-5">⚠️</div>
          <h1 className="text-3xl font-bold text-red-500">
            Analysis Error
          </h1>
          <p className="text-slate-500 mt-3">
            Unable to read resume analysis.
          </p>
          <button
            onClick={() => navigate("/dashboard")}
            className="mt-6 px-6 py-3 rounded-xl bg-[#7C3AED] text-white font-bold"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const score = Math.max(0, Math.min(100, Number(result.atsScore || 0)));
  const candidateName = result.candidateName || "Candidate";
  const summary = result.summary || "No summary available.";

  const toArray = (value) => {
    if (Array.isArray(value)) return value;
    if (typeof value === "string" && value.trim()) return [value];
    return [];
  };

  const skills = toArray(result.skills);
  const strengths = toArray(result.strengths);
  const weaknesses = toArray(result.weaknesses);
  const missingSkills = toArray(result.missingSkills);
  const projects = toArray(result.projects);
  const recommendations = toArray(
    result.recommendations || result.suggestions
  );
  const atsKeywords = toArray(result.atsKeywords);

  const experience =
    result.experience || "No experience information available.";

  const education =
    result.education || "No education information available.";

  const getScoreMessage = (value) => {
    if (value >= 90) return "Excellent Resume";
    if (value >= 80) return "Strong Resume";
    if (value >= 70) return "Good Resume";
    if (value >= 60) return "Needs Improvement";
    return "Needs Major Improvement";
  };

  const getScoreColor = (value) => {
    if (value >= 80) return "#16A34A";
    if (value >= 60) return "#D97706";
    return "#DC2626";
  };

  const downloadReport = () => {
    const pdf = new jsPDF();
    let y = 20;

    const addHeading = (heading) => {
      if (y > 265) {
        pdf.addPage();
        y = 20;
      }

      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(14);
      pdf.text(heading, 20, y);
      y += 9;
    };

    const addText = (value) => {
      const lines = pdf.splitTextToSize(String(value), 170);

      lines.forEach((line) => {
        if (y > 275) {
          pdf.addPage();
          y = 20;
        }

        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(10);
        pdf.text(line, 20, y);
        y += 6;
      });

      y += 4;
    };

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(22);
    pdf.text("AI Resume Analyzer", 20, y);
    y += 10;

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(12);
    pdf.text("AI-Powered Resume Analysis Report", 20, y);
    y += 14;

    addHeading("Candidate Information");
    addText(`Candidate: ${candidateName}`);

    addHeading("ATS Score");
    addText(`${score}/100 - ${getScoreMessage(score)}`);

    addHeading("Professional Summary");
    addText(summary);

    addHeading("Technical Skills");
    addText(skills.join(", ") || "No skills detected.");

    addHeading("Strengths");
    addText(strengths.map((item) => `- ${item}`).join("\n") || "None detected.");

    addHeading("Areas to Improve");
    addText(weaknesses.map((item) => `- ${item}`).join("\n") || "None detected.");

    addHeading("Recommended Skills to Learn");
    addText(missingSkills.map((item) => `- ${item}`).join("\n") || "None listed.");

    addHeading("Experience");
    addText(experience);

    addHeading("Education");
    addText(education);

    addHeading("Projects");
    addText(projects.map((item) => `- ${item}`).join("\n") || "No projects detected.");

    addHeading("AI Recommendations");
    addText(
      recommendations.map((item, index) => `${index + 1}. ${item}`).join("\n") ||
      "No recommendations available."
    );

    addHeading("ATS Keywords");
    addText(atsKeywords.join(", ") || "No keywords detected.");

    pdf.save("AI-Resume-Analysis-Report.pdf");
  };

  const SectionHeading = ({ icon, title, subtitle, color = "#7C3AED" }) => (
    <div className="flex items-center gap-4 mb-6">
      <div
        className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
        style={{ backgroundColor: `${color}15` }}
      >
        {icon}
      </div>
      <div>
        <h2 className="text-xl md:text-2xl font-black text-[#38205F]">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm text-[#8B7AA8] mt-1">{subtitle}</p>
        )}
      </div>
    </div>
  );

  const InfoCard = ({ icon, title, items, color, emptyText }) => (
    <div className="bg-white border border-[#E9DDFB] rounded-3xl p-6 md:p-7 shadow-sm">
      <SectionHeading icon={icon} title={title} color={color} />
      <div className="space-y-3">
        {items.length > 0 ? (
          items.map((item, index) => (
            <div
              key={index}
              className="flex gap-3 p-4 rounded-2xl bg-[#FAF8FF] border border-[#F0E9FC]"
            >
              <span style={{ color }} className="font-bold">●</span>
              <p className="text-[#475569] leading-relaxed">{item}</p>
            </div>
          ))
        ) : (
          <p className="text-slate-400 text-sm">{emptyText}</p>
        )}
      </div>
    </div>
  );

  const stats = [
    { label: "Technical Skills", value: skills.length, icon: "💻", color: "#7C3AED" },
    { label: "Projects", value: projects.length, icon: "🚀", color: "#EC4899" },
    { label: "Missing Skills", value: missingSkills.length, icon: "🎯", color: "#DC6B78" },
    { label: "ATS Keywords", value: atsKeywords.length, icon: "🔑", color: "#16A085" },
  ];

  return (
    <div className="min-h-screen bg-[#F6F1FF] text-[#334155]">

      {/* Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-200/40 rounded-full blur-[100px]" />
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-pink-200/40 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">

        {/* Navigation */}
        <header className="flex flex-col md:flex-row items-center justify-between gap-5 mb-10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#EC4899] flex items-center justify-center text-white text-xl font-black shadow-lg">
              AI
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-black text-[#38205F]">
                AI Resume Analyzer
              </h1>
              <p className="text-xs text-[#8B7AA8]">
                Smart Resume Analysis. Smarter Career Decisions.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => navigate("/dashboard")}
              className="px-5 py-3 rounded-xl bg-white border border-[#E9DDFB] text-[#5B3B83] font-semibold hover:border-[#7C3AED] transition"
            >
              ← Dashboard
            </button>

            <button
              onClick={downloadReport}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white font-bold shadow-lg shadow-purple-200 hover:scale-[1.02] transition"
            >
              📄 Download Report
            </button>
          </div>
        </header>

        {/* Page Title */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 border border-purple-200 mb-5">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-bold tracking-widest text-[#7C3AED]">
              AI ANALYSIS COMPLETE
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-black text-[#38205F]">
            Resume Analysis
          </h2>

          <p className="text-[#8B7AA8] mt-3 text-base md:text-lg">
            Personalized AI insights for{" "}
            <span className="text-[#7C3AED] font-bold">{candidateName}</span>
          </p>
        </div>

        {/* ATS Score */}
        <section className="bg-white border border-[#E9DDFB] rounded-3xl p-7 md:p-10 mb-6 shadow-sm">
          <div className="grid md:grid-cols-2 gap-10 items-center">

            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#8B7AA8] font-bold">
                Overall ATS Score
              </p>

              <div className="flex items-baseline mt-3">
                <span
                  className="text-7xl md:text-8xl font-black"
                  style={{ color: getScoreColor(score) }}
                >
                  {score}
                </span>
                <span className="text-2xl text-slate-300 ml-2">/100</span>
              </div>

              <p className="text-xl font-bold mt-2" style={{ color: getScoreColor(score) }}>
                {getScoreMessage(score)}
              </p>

              <div className="mt-6 h-3 rounded-full bg-[#F0E9FC] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#7C3AED] to-[#EC4899] transition-all duration-1000"
                  style={{ width: `${score}%` }}
                />
              </div>

              <p className="text-[#A394B9] text-xs mt-2">
                ATS compatibility score out of 100
              </p>
            </div>

            <div className="flex justify-center">
              <div
                className="relative w-56 h-56 rounded-full flex items-center justify-center"
                style={{
                  background: `conic-gradient(#7C3AED ${score * 3.6}deg, #F0E9FC ${score * 3.6}deg)`,
                }}
              >
                <div className="absolute w-48 h-48 rounded-full bg-white flex flex-col items-center justify-center border border-[#F0E9FC]">
                  <span className="text-xs uppercase tracking-widest text-[#A394B9]">
                    ATS
                  </span>
                  <span className="text-5xl font-black text-[#7C3AED] mt-1">
                    {score}%
                  </span>
                  <span className="text-xs text-[#A394B9] mt-1">
                    Resume Score
                  </span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* AI Summary */}
        <section className="bg-white border border-[#E9DDFB] rounded-3xl p-7 md:p-9 mb-6 shadow-sm">
          <SectionHeading
            icon="🧠"
            title="AI Resume Summary"
            subtitle="AI-generated overview of your resume"
          />
          <p className="text-[#475569] leading-8">{summary}</p>
        </section>

        {/* Quick Stats */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white border border-[#E9DDFB] rounded-2xl p-5 shadow-sm hover:-translate-y-1 transition"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#8B7AA8] font-medium">{stat.label}</p>
                <span className="text-2xl">{stat.icon}</span>
              </div>
              <p className="text-3xl font-black mt-3" style={{ color: stat.color }}>
                {stat.value}
              </p>
            </div>
          ))}
        </section>

        {/* Technical Skills */}
        <section className="bg-white border border-[#E9DDFB] rounded-3xl p-7 md:p-9 mb-6 shadow-sm">
          <SectionHeading
            icon="💻"
            title="Technical Skills"
            subtitle="Skills detected by AI"
          />

          <div className="flex flex-wrap gap-3">
            {skills.length > 0 ? (
              skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2.5 rounded-xl bg-purple-50 border border-purple-200 text-[#6D28D9] font-semibold"
                >
                  {skill}
                </span>
              ))
            ) : (
              <p className="text-slate-400">No skills detected.</p>
            )}
          </div>
        </section>

        {/* Strengths and Weaknesses */}
        <section className="grid md:grid-cols-2 gap-6 mb-6">
          <InfoCard
            icon="✓"
            title="Strengths"
            items={strengths}
            color="#16A34A"
            emptyText="No strengths detected."
          />

          <InfoCard
            icon="⚡"
            title="Areas to Improve"
            items={weaknesses}
            color="#D97706"
            emptyText="No improvement areas detected."
          />
        </section>

        {/* Missing Skills */}
        <section className="bg-white border border-[#E9DDFB] rounded-3xl p-7 md:p-9 mb-6 shadow-sm">
          <SectionHeading
            icon="🎯"
            title="Recommended Skills to Learn"
            subtitle="Skills that can improve your ATS competitiveness"
            color="#EC4899"
          />

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
            {missingSkills.length > 0 ? (
              missingSkills.map((skill, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl bg-pink-50 border border-pink-200 text-[#BE185D] font-semibold"
                >
                  + {skill}
                </div>
              ))
            ) : (
              <p className="text-slate-400">No missing skills listed.</p>
            )}
          </div>
        </section>

        {/* Experience and Education */}
        <section className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white border border-[#E9DDFB] rounded-3xl p-7 shadow-sm">
            <SectionHeading icon="💼" title="Experience" color="#2563EB" />
            <p className="text-[#475569] leading-8">{experience}</p>
          </div>

          <div className="bg-white border border-[#E9DDFB] rounded-3xl p-7 shadow-sm">
            <SectionHeading icon="🎓" title="Education" color="#7C3AED" />
            <p className="text-[#475569] leading-8">{education}</p>
          </div>
        </section>

        {/* Projects */}
        <section className="bg-white border border-[#E9DDFB] rounded-3xl p-7 md:p-9 mb-6 shadow-sm">
          <SectionHeading
            icon="🚀"
            title="Projects"
            subtitle="Projects detected from your resume"
            color="#2563EB"
          />

          <div className="grid md:grid-cols-3 gap-4">
            {projects.length > 0 ? (
              projects.map((project, index) => (
                <div
                  key={index}
                  className="p-5 rounded-2xl bg-[#FAF8FF] border border-[#E9DDFB] hover:border-purple-300 hover:-translate-y-1 transition"
                >
                  <div className="text-2xl mb-3">🧩</div>
                  <h3 className="font-bold text-[#38205F] leading-relaxed">
                    {project}
                  </h3>
                </div>
              ))
            ) : (
              <p className="text-slate-400">No projects detected.</p>
            )}
          </div>
        </section>

        {/* AI Recommendations */}
        <section className="bg-white border border-[#E9DDFB] rounded-3xl p-7 md:p-9 mb-6 shadow-sm">
          <SectionHeading
            icon="✨"
            title="AI Recommendations"
            subtitle="Personalized recommendations to improve your resume"
            color="#7C3AED"
          />

          <div className="space-y-4">
            {recommendations.length > 0 ? (
              recommendations.map((recommendation, index) => (
                <div
                  key={index}
                  className="flex gap-4 p-5 rounded-2xl bg-[#FAF8FF] border border-[#E9DDFB] hover:border-purple-300 transition"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#EC4899] flex items-center justify-center text-white font-black">
                    {index + 1}
                  </div>
                  <p className="text-[#475569] leading-7">{recommendation}</p>
                </div>
              ))
            ) : (
              <p className="text-slate-400">No recommendations available.</p>
            )}
          </div>
        </section>

        {/* ATS Keywords */}
        <section className="bg-white border border-[#E9DDFB] rounded-3xl p-7 md:p-9 mb-10 shadow-sm">
          <SectionHeading
            icon="🔑"
            title="ATS Keywords"
            subtitle="Keywords detected for ATS compatibility"
            color="#16A085"
          />

          <div className="flex flex-wrap gap-3">
            {atsKeywords.length > 0 ? (
              atsKeywords.map((keyword, index) => (
                <span
                  key={index}
                  className="px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-semibold"
                >
                  {keyword}
                </span>
              ))
            ) : (
              <p className="text-slate-400">No ATS keywords detected.</p>
            )}
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center pb-8">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="h-px w-16 bg-purple-200" />
            <span className="text-xs text-[#A394B9] uppercase tracking-widest">
              AI Powered
            </span>
            <div className="h-px w-16 bg-purple-200" />
          </div>

          <p className="text-[#8B7AA8] text-sm">
            AI Resume Analyzer • Smart Career Insights
          </p>
        </footer>

      </div>
    </div>
  );
}

export default Result;
