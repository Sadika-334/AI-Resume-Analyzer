
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "https://ai-resume-analyzer-backend-nf2t.onrender.com/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.text();

      console.log("Login Response:", data);

      if (!response.ok) {
        throw new Error(data || "Login failed.");
      }

      if (data.trim() !== "Login Successful") {
        throw new Error(data || "Invalid email or password.");
      }

      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", email);

      localStorage.setItem(
        "currentUser",
        JSON.stringify({
          email,
          name: email.split("@")[0],
        })
      );

      navigate("/dashboard");
    } catch (error) {
      console.error("Login Error:", error);
      alert(error.message || "Unable to login. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F1FF] flex items-center justify-center px-4 py-10 relative overflow-hidden">

      {/* Background Decorations */}
      <div className="absolute top-[-120px] left-[-100px] w-80 h-80 bg-purple-300/30 rounded-full blur-3xl" />
      <div className="absolute bottom-[-120px] right-[-100px] w-96 h-96 bg-pink-300/25 rounded-full blur-3xl" />

      {/* Main Card */}
      <div className="relative w-full max-w-5xl grid md:grid-cols-2 bg-white border border-[#E9DDFB] rounded-3xl overflow-hidden shadow-2xl shadow-purple-200/50">

        {/* LEFT SIDE */}
        <div className="hidden md:flex flex-col justify-center p-12 bg-gradient-to-br from-[#F3E8FF] via-[#FAF7FF] to-[#FCE7F3]">

          {/* Logo */}
          <div className="mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#EC4899] flex items-center justify-center text-2xl font-black text-white shadow-lg shadow-purple-300/40">
              AI
            </div>
            <h2 className="text-xl font-extrabold text-[#38205F] mt-4">
              AI Resume Analyzer
            </h2>
          </div>

          {/* Heading */}
          <h1 className="text-4xl font-black leading-tight text-[#38205F]">
            Build a stronger resume.
            <span className="block text-[#7C3AED] mt-2">
              Get closer to your dream career.
            </span>
          </h1>

          <p className="text-[#64748B] mt-6 text-lg leading-relaxed">
            Analyze your resume, improve your ATS score, discover missing
            skills, and receive personalized career recommendations with AI.
          </p>

          {/* Features */}
          <div className="mt-9 space-y-5">

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-white text-[#7C3AED] flex items-center justify-center font-bold shadow-sm">
                ✓
              </div>
              <span className="text-[#334155] font-medium">
                AI-powered resume analysis
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-white text-[#7C3AED] flex items-center justify-center font-bold shadow-sm">
                ✓
              </div>
              <span className="text-[#334155] font-medium">
                ATS score and keyword analysis
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-white text-[#EC4899] flex items-center justify-center font-bold shadow-sm">
                ✓
              </div>
              <span className="text-[#334155] font-medium">
                Personalized improvement suggestions
              </span>
            </div>

          </div>

          <div className="mt-12 border-t border-purple-200 pt-5">
            <p className="text-sm text-[#8B7AA8]">
              Your career journey starts with a better resume.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="p-8 md:p-12">

          {/* Mobile Logo */}
          <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#EC4899] flex items-center justify-center text-xl font-black text-white shadow-lg">
           AI
          </div>

          <div>
            <h2 className="text-xl font-extrabold text-[#38205F]">
              AI Resume Analyzer
            </h2>
            <p className="text-xs text-[#8B7AA8]">
              Smart Resume Analysis. Smarter Career Decisions.
            </p>
          </div>
        </div>
        {/* Heading */}
          <div className="mb-8">
            <p className="text-sm font-semibold text-[#7C3AED] mb-2">
              WELCOME BACK
            </p>

            <h2 className="text-3xl font-extrabold text-[#38205F]">
              Sign in to your account
            </h2>

            <p className="text-[#64748B] mt-3">
              Enter your details to continue to your dashboard.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin}>

            {/* Email */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-[#38205F] mb-2">
                Email Address
              </label>

              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9B8AB8]">
                  ✉
                </span>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full bg-[#FCFAFF] border border-[#E9DDFB] rounded-xl py-3.5 pl-11 pr-4 text-[#334155] placeholder-[#A99BBF] outline-none transition focus:border-[#7C3AED] focus:ring-4 focus:ring-purple-100"
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-semibold text-[#38205F]">
                  Password
                </label>

                <button
                  type="button"
                  className="text-sm text-[#7C3AED] hover:text-[#EC4899] font-medium"
                  onClick={() =>
                    alert("Please contact the administrator to reset your password.")
                  }
                >
                  Forgot password?
                </button>
              </div>

              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9B8AB8]">
                  🔒
                </span>

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full bg-[#FCFAFF] border border-[#E9DDFB] rounded-xl py-3.5 pl-11 pr-14 text-[#334155] placeholder-[#A99BBF] outline-none transition focus:border-[#7C3AED] focus:ring-4 focus:ring-purple-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8B7AA8] hover:text-[#7C3AED]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "🙈" : "👁"}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2 mb-7">
              <input
                type="checkbox"
                id="remember"
                className="w-4 h-4 accent-[#7C3AED] cursor-pointer"
              />

              <label htmlFor="remember" className="text-sm text-[#64748B] cursor-pointer">
                Remember me
              </label>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] hover:from-[#6D28D9] hover:to-[#9333EA] text-white font-bold text-lg shadow-lg shadow-purple-200 transition-all duration-300 hover:scale-[1.01] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Signing In..." : "Sign In →"}
            </button>

          </form>

          {/* Register Link */}
          <p className="text-center text-[#64748B] mt-8">
            Don't have an account?
            <Link
              to="/register"
              className="ml-2 text-[#7C3AED] hover:text-[#EC4899] font-bold"
            >
              Create account
            </Link>
          </p>

          {/* Back Home */}
          <div className="text-center mt-6">
            <Link
              to="/"
              className="text-sm text-[#8B7AA8] hover:text-[#7C3AED] transition"
            >
              ← Back to Home
            </Link>
          </div>

          {/* Footer */}
          <p className="text-center text-xs text-[#A99BBF] mt-10">
            © 2026 AI Resume Analyzer. All rights reserved.
          </p>

        </div>
      </div>
    </div>
  );
}

export default Login;
