
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      alert("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "https://ai-resume-analyzer-backend-nf2t.onrender.com/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            password,
          }),
        }
      );

      const result = await response.text();

      if (response.ok) {
        alert(result || "Registration Successful");
        navigate("/login");
      } else {
        alert(result || "Registration failed. Please try again.");
      }
    } catch (error) {
      console.error("Registration error:", error);
      alert("Unable to connect to the server. Please check your backend.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full rounded-xl border border-purple-100 bg-[#FAF8FF] px-4 py-3.5 text-sm text-[#39245F] outline-none transition placeholder:text-purple-300 focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100";

  return (
    <div className="min-h-screen bg-[#F5F0FF] px-4 py-8 md:px-8">
      {/* Header */}
      <header className="mx-auto flex max-w-7xl items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#A34DEB] to-[#E34BA8] text-xl font-bold text-white shadow-lg shadow-purple-200">
            R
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

        <p className="text-sm text-[#827493]">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-bold text-[#873DE5] hover:text-[#E34BA8]"
          >
            Login
          </Link>
        </p>
      </header>

      {/* Main Content */}
      <main className="mx-auto grid max-w-6xl items-center gap-12 py-12 lg:grid-cols-2 lg:py-16">

        {/* Left Section */}
        <section className="hidden lg:block">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white px-4 py-2 text-sm font-medium text-[#873DE5] shadow-sm">
            ✨ AI-Powered Resume Analysis
          </div>

          <h1 className="max-w-xl text-5xl font-extrabold leading-tight text-[#39245F]">
            Build Your Future With a
            <span className="block bg-gradient-to-r from-[#873DE5] to-[#E34BA8] bg-clip-text text-transparent">
              Better Resume.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-[#827493]">
            Create your account and discover how AI can help improve your
            resume, identify your skills, and prepare you for your dream job.
          </p>

          <div className="mt-10 space-y-5">
            {[
              ["✓", "AI-powered resume analysis", "Understand your resume performance."],
              ["✦", "ATS score checking", "Find opportunities to improve your score."],
              ["↗", "Career improvement insights", "Get useful suggestions for your career."],
            ].map(([icon, title, description]) => (
              <div
                key={title}
                className="flex items-center gap-4 rounded-2xl border border-purple-100 bg-white/80 p-4 shadow-sm"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-100 to-pink-100 text-xl font-bold text-[#873DE5]">
                  {icon}
                </div>
                <div>
                  <h3 className="font-bold text-[#39245F]">{title}</h3>
                  <p className="mt-1 text-sm text-[#92849F]">{description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-9 flex items-center gap-3 text-sm font-medium text-[#9A8BA8]">
            <span className="h-2 w-2 rounded-full bg-[#E34BA8]"></span>
            Your career journey starts here.
          </div>
        </section>

        {/* Registration Card */}
        <section className="mx-auto w-full max-w-lg">
          <div className="rounded-3xl border border-purple-100 bg-white p-6 shadow-[0_15px_60px_rgba(111,65,160,0.12)] sm:p-9">

            <div className="mb-7 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#873DE5] to-[#E34BA8] text-2xl text-white shadow-lg shadow-purple-200">
                ✨
              </div>

              <h2 className="text-3xl font-extrabold text-[#39245F]">
                Create Account
              </h2>

              <p className="mt-2 text-sm text-[#92849F]">
                Join ResumeAI and take the next step in your career.
              </p>
            </div>

            <form onSubmit={handleRegister} className="space-y-5">

              {/* Full Name */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#55436F]">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputStyle}
                  autoComplete="name"
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#55436F]">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputStyle}
                  autoComplete="email"
                />
              </div>

              {/* Password */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#55436F]">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`${inputStyle} pr-20`}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-[#873DE5] hover:text-[#E34BA8]"
                  >
                    {showPassword ? "HIDE" : "SHOW"}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#55436F]">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirm ? "text" : "password"}
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={`${inputStyle} pr-20`}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-[#873DE5] hover:text-[#E34BA8]"
                  >
                    {showConfirm ? "HIDE" : "SHOW"}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-gradient-to-r from-[#873DE5] to-[#E34BA8] py-4 font-bold text-white shadow-lg shadow-purple-200 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Creating Account..." : "Create Account →"}
              </button>
            </form>

            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-purple-100"></div>
              <span className="text-xs text-[#A99BB5]">GET STARTED</span>
              <div className="h-px flex-1 bg-purple-100"></div>
            </div>

            <p className="text-center text-sm text-[#92849F]">
              Already registered?{" "}
              <Link
                to="/login"
                className="font-bold text-[#873DE5] hover:text-[#E34BA8]"
              >
                Sign In
              </Link>
            </p>
          </div>

          <p className="mt-5 text-center text-xs text-[#A99BB5]">
            © 2026 ResumeAI Analyzer. All rights reserved.
          </p>
        </section>
      </main>
    </div>
  );
}
