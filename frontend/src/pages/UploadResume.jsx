
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiUploadCloud,
  FiFileText,
  FiShield,
  FiZap,
  FiCheckCircle,
  FiX,
  FiArrowLeft,
  FiClock,
  FiTarget,
} from "react-icons/fi";

function UploadResume() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const inputRef = useRef(null);
  const navigate = useNavigate();

  // Validate selected PDF
  const selectFile = (selectedFile) => {
    if (!selectedFile) return;

    const isPDF =
      selectedFile.type === "application/pdf" ||
      selectedFile.name.toLowerCase().endsWith(".pdf");

    if (!isPDF) {
      setErrorMessage("Please select a PDF file only.");
      setFile(null);
      return;
    }

    setErrorMessage("");
    setFile(selectedFile);
  };

  // Drag and drop
  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);

    const droppedFile = e.dataTransfer.files[0];
    selectFile(droppedFile);
  };

  // Upload and analyze resume
  const handleUpload = async () => {
    if (!file) {
      setErrorMessage("Please select your resume PDF first.");
      return;
    }

    try {
      setLoading(true);
      setErrorMessage("");

      const formData = new FormData();
      formData.append("file", file);

      console.log("Uploading:", file.name);

      const response = await fetch(
        "https://ai-resume-analyzer-backend-nf2t.onrender.com/api/resume/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const backendData = await response.json();

      console.log("Backend Response:", backendData);

      if (!response.ok) {
        throw new Error(
          backendData.message || "Resume upload failed"
        );
      }

      if (!backendData.analysis) {
        throw new Error(
          "Analysis not received from backend"
        );
      }

      let analysis;

      try {
        analysis =
          typeof backendData.analysis === "string"
            ? JSON.parse(backendData.analysis)
            : backendData.analysis;
      } catch (error) {
        console.error("JSON Parse Error:", error);
        throw new Error(
          "Invalid analysis received from backend"
        );
      }

      if (analysis.success === false) {
        throw new Error(
          analysis.message || "Resume analysis failed"
        );
      }

      // Get current user
      const currentUser =
        JSON.parse(localStorage.getItem("currentUser")) || {};

      const userEmail =
        currentUser.email ||
        localStorage.getItem("userEmail") ||
        "guest";

      const uploadedAt = new Date().toISOString();

      // Create resume data
      const resumeData = {
        userEmail,
        fileName: backendData.fileName || file.name,
        resumeText: backendData.resumeText || "",
        analysis,
        uploadedAt,
      };

      // Save latest resume
      localStorage.setItem(
        "resumeData",
        JSON.stringify(resumeData)
      );

      localStorage.setItem(
        "resumeResult",
        JSON.stringify(analysis)
      );

      // Load resume history
      let resumeHistory = [];

      try {
        resumeHistory =
          JSON.parse(localStorage.getItem("resumeHistory")) || [];
      } catch (error) {
        console.error("History Parse Error:", error);
        resumeHistory = [];
      }

      // Get ATS score
      const atsScore = Number(
        analysis.atsScore ??
        analysis.ATSScore ??
        analysis.score ??
        0
      );

      // Get skills and projects
      const skills = Array.isArray(analysis.skills)
        ? analysis.skills
        : [];

      const projects = Array.isArray(analysis.projects)
        ? analysis.projects
        : [];

      // Create history item
      const historyItem = {
        id: Date.now(),
        userEmail,
        fileName: backendData.fileName || file.name,
        atsScore,
        skillsCount: skills.length,
        projectsCount: projects.length,
        uploadedAt,
        analysis,
      };

      // Save last 10 analyses
      resumeHistory.unshift(historyItem);
      resumeHistory = resumeHistory.slice(0, 10);

      localStorage.setItem(
        "resumeHistory",
        JSON.stringify(resumeHistory)
      );

      console.log("Resume History:", resumeHistory);
      console.log("Current User Resume:", resumeData);

      // Navigate to result
      navigate("/result");

    } catch (error) {
      console.error("Upload Error:", error);

      setErrorMessage(
        error.message ||
        "Something went wrong while analyzing your resume."
      );

    } finally {
      setLoading(false);
    }
  };

  const removeFile = () => {
    setFile(null);
    setErrorMessage("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="min-h-screen bg-[#F6F1FF] text-[#334155]">

      {/* HEADER */}
      <header className="bg-white border-b border-[#E9DDFB] px-5 sm:px-10 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#EC4899] flex items-center justify-center shadow-lg shadow-purple-200">
              <FiZap className="text-white text-xl" />
            </div>

            <div>
              <h2 className="font-extrabold text-lg text-[#38205F]">
                AI Resume Analyzer
              </h2>
              <p className="text-[10px] tracking-[0.2em] text-[#A08EB7]">
                SMART CAREER ASSISTANT
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 text-sm font-semibold text-[#7C3AED] hover:text-[#EC4899] transition"
          >
            <FiArrowLeft />
            <span className="hidden sm:inline">Back to Dashboard</span>
            <span className="sm:hidden">Back</span>
          </button>

        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-5xl mx-auto px-5 py-10 sm:py-16">

        {/* PAGE INTRO */}
        <div className="text-center mb-10">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E9DDFB] text-[#7C3AED] text-xs font-bold mb-5 shadow-sm">
            <FiZap />
            AI-POWERED RESUME ANALYSIS
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#38205F] tracking-tight">
            Let's Analyze Your
            <span className="block mt-2 bg-gradient-to-r from-[#7C3AED] to-[#EC4899] bg-clip-text text-transparent">
              Resume
            </span>
          </h1>

          <p className="max-w-xl mx-auto mt-4 text-sm sm:text-base text-[#81728F] leading-relaxed">
            Upload your resume and let AI evaluate your ATS score,
            identify your skills, and suggest improvements to help
            you prepare for your dream job.
          </p>

        </div>

        {/* UPLOAD CARD */}
        <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-[#E9DDFB] shadow-[0_20px_60px_rgba(56,32,95,0.08)] p-5 sm:p-9">

          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-[#38205F]">
                Upload Your Resume
              </h2>
              <p className="text-xs sm:text-sm text-[#A08EB7] mt-1">
                Select your latest resume in PDF format
              </p>
            </div>

            <div className="w-11 h-11 rounded-xl bg-[#F3EAFF] text-[#8B5CF6] flex items-center justify-center">
              <FiFileText size={22} />
            </div>
          </div>

          {/* DRAG AND DROP AREA */}
          <div
            onDragEnter={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={(e) => {
              e.preventDefault();

              if (!e.currentTarget.contains(e.relatedTarget)) {
                setDragActive(false);
              }
            }}
            onDrop={handleDrop}
            onClick={() => !loading && inputRef.current?.click()}
            className={`relative rounded-2xl border-2 border-dashed p-8 sm:p-12 text-center cursor-pointer transition-all duration-300 ${
              dragActive
                ? "border-[#9333EA] bg-[#F1EAFE] scale-[1.01]"
                : file
                ? "border-[#A78BFA] bg-[#FAF7FF]"
                : "border-[#DCCAF7] bg-gradient-to-br from-[#FCFAFF] to-[#FFF6FB] hover:border-[#A78BFA] hover:bg-[#F9F4FF]"
            } ${loading ? "opacity-60 cursor-not-allowed" : ""}`}
          >

            <input
              ref={inputRef}
              type="file"
              accept=".pdf,application/pdf"
              disabled={loading}
              onChange={(e) => selectFile(e.target.files?.[0])}
              onClick={(e) => {
                e.currentTarget.value = "";
              }}
              className="hidden"
            />

            {!file ? (
              <>
                <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-[#8B5CF6] to-[#EC4899] flex items-center justify-center shadow-xl shadow-purple-200 mb-6">
                  <FiUploadCloud className="text-white text-4xl" />
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-[#49345F]">
                  Drag and drop your resume here
                </h3>

                <p className="text-sm text-[#A08EB7] mt-2">
                  Or click below to browse files
                </p>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    inputRef.current?.click();
                  }}
                  disabled={loading}
                  className="mt-6 px-7 py-3 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] hover:from-[#6D28D9] hover:to-[#9333EA] text-white font-bold text-sm shadow-lg shadow-purple-200 transition"
                >
                  Browse Files
                </button>

                <p className="text-xs text-[#A08EB7] mt-5">
                  <FiFileText className="inline mr-1" />
                  PDF files only
                </p>
              </>
            ) : (
              <div className="max-w-md mx-auto">

                <div className="w-20 h-20 mx-auto rounded-2xl bg-[#F1EAFE] text-[#8B5CF6] flex items-center justify-center mb-5">
                  <FiFileText size={38} />
                </div>

                <div className="flex items-center justify-center gap-2 text-[#15945B] mb-3">
                  <FiCheckCircle />
                  <span className="text-sm font-bold">
                    Resume selected successfully
                  </span>
                </div>

                <h3 className="font-bold text-[#49345F] break-all">
                  {file.name}
                </h3>

                <p className="text-xs text-[#A08EB7] mt-2">
                  {formatFileSize(file.size)} • PDF Document
                </p>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFile();
                  }}
                  disabled={loading}
                  className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#FFF1F2] text-[#E11D48] hover:bg-[#FFE4E6] text-xs font-bold transition"
                >
                  <FiX />
                  Remove File
                </button>

                <p className="text-xs text-[#A08EB7] mt-3">
                  Click this area to select another PDF
                </p>
              </div>
            )}

          </div>

          {/* ERROR MESSAGE */}
          {errorMessage && (
            <div className="mt-5 flex items-start gap-3 p-4 rounded-xl bg-[#FFF1F2] border border-[#FECDD3] text-[#BE123C]">
              <FiX className="mt-0.5 flex-shrink-0" />
              <p className="text-sm">{errorMessage}</p>
            </div>
          )}

          {/* ANALYZE BUTTON */}
          <button
            onClick={handleUpload}
            disabled={loading || !file}
            className="w-full mt-7 py-4 rounded-xl bg-gradient-to-r from-[#7C3AED] via-[#9333EA] to-[#EC4899] hover:from-[#6D28D9] hover:to-[#DB2777] text-white font-bold text-base sm:text-lg shadow-xl shadow-purple-200 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
          >
            {loading ? (
              <>
                <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                Analyzing Your Resume...
              </>
            ) : (
              <>
                <FiZap />
                Analyze My Resume
              </>
            )}
          </button>

          <p className="text-center text-xs text-[#A08EB7] mt-4">
            Your resume will be analyzed using AI-powered technology.
          </p>

        </div>

        {/* FEATURES */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">

          <FeatureCard
            icon={<FiTarget />}
            title="ATS Score"
            description="Check your resume compatibility"
          />

          <FeatureCard
            icon={<FiZap />}
            title="AI Insights"
            description="Discover strengths and missing skills"
          />

          <FeatureCard
            icon={<FiShield />}
            title="Smart Analysis"
            description="Get useful improvement suggestions"
          />

        </div>

        {/* FOOTER */}
        <footer className="text-center mt-12">
          <div className="flex items-center justify-center gap-2 text-[#A08EB7] text-xs">
            <FiCheckCircle className="text-[#16A36A]" />
            AI Resume Analyzer • Built for students
          </div>
        </footer>

      </main>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-white border border-[#E9DDFB] rounded-2xl p-5 flex items-center gap-4 shadow-sm hover:shadow-md hover:-translate-y-1 transition">
      <div className="w-11 h-11 flex-shrink-0 rounded-xl bg-[#F1EAFE] text-[#8B5CF6] flex items-center justify-center text-xl">
        {icon}
      </div>

      <div>
        <h3 className="font-bold text-sm text-[#49345F]">
          {title}
        </h3>
        <p className="text-xs text-[#A08EB7] mt-1">
          {description}
        </p>
      </div>
    </div>
  );
}

export default UploadResume;
