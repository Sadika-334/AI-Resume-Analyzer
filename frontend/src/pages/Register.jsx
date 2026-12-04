import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    // ==============================
    // VALIDATION
    // ==============================

    if (!name || !email || !password || !confirmPassword) {
      alert("Please fill all fields.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (password.length < 6) {
      alert("Password must contain at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      // ==============================
      // BACKEND REGISTER API
      // ==============================

      const response = await fetch(
        "http://localhost:8080/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: name,
            email: email,
            password: password,
          }),
        }
      );

     const data = await response.text();

      console.log("Register Response:", data);

      if (!response.ok) {
        throw new Error(data || "Registration failed.");
      }

      if (data.trim() !== "Registration Successful") {
        throw new Error(data || "Registration failed.");
      }

      alert("Registration Successful! Please sign in.");

      navigate("/login");
    } catch (error) {
      console.error("Registration Error:", error);

      alert(
        error.message ||
        "Backend connection failed!"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050816] text-white flex items-center justify-center px-4 py-10 relative overflow-hidden">

      {/* ================= BACKGROUND GLOW ================= */}

      <div className="absolute top-[-150px] left-[-150px] w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-3xl"></div>

      <div className="absolute bottom-[-150px] right-[-150px] w-[450px] h-[450px] bg-purple-600/10 rounded-full blur-3xl"></div>

      {/* ================= MAIN CARD ================= */}

      <div className="relative w-full max-w-5xl grid md:grid-cols-2 bg-[#0b1222]/95 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">

        {/* ================= LEFT SIDE ================= */}

        <div className="hidden md:flex flex-col justify-center p-12 bg-gradient-to-br from-cyan-500/10 via-[#0b1222] to-purple-500/10">

          <div className="mb-8">

            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center text-2xl font-black shadow-lg shadow-cyan-500/20">
              AI
            </div>

          </div>

          <h1 className="text-4xl font-black leading-tight">

            Build your future with

            <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
              AI Resume Analyzer
            </span>

          </h1>

          <p className="text-slate-400 mt-6 text-lg leading-relaxed">
            Create your account and start analyzing your
            resume with AI-powered ATS insights.
          </p>

          {/* FEATURES */}

          <div className="mt-8 space-y-4">

            <div className="flex items-center gap-3">

              <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                ✓
              </div>

              <span className="text-slate-300">
                Personal resume dashboard
              </span>

            </div>

            <div className="flex items-center gap-3">

              <div className="w-9 h-9 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                ✓
              </div>

              <span className="text-slate-300">
                AI-powered ATS analysis
              </span>

            </div>

            <div className="flex items-center gap-3">

              <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                ✓
              </div>

              <span className="text-slate-300">
                Save and manage your resumes
              </span>

            </div>

          </div>

        </div>

        {/* ================= RIGHT SIDE ================= */}

        <div className="p-8 md:p-12">

          {/* MOBILE LOGO */}

          <div className="md:hidden flex justify-center mb-8">

            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center text-2xl font-black">
              AI
            </div>

          </div>

          {/* HEADING */}

          <div className="mb-8">

            <h2 className="text-3xl font-bold">
              Create account
            </h2>

            <p className="text-slate-400 mt-2">
              Create your account to start analyzing resumes
            </p>

          </div>

          {/* FORM */}

          <form onSubmit={handleRegister}>

            {/* NAME */}

            <div className="mb-5">

              <label className="block text-sm font-medium text-slate-300 mb-2">
                Full Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full bg-[#070d1b] border border-slate-700 rounded-xl py-3.5 px-4 text-white placeholder-slate-600 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10 transition"
              />

            </div>

            {/* EMAIL */}

            <div className="mb-5">

              <label className="block text-sm font-medium text-slate-300 mb-2">
                Email Address
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-[#070d1b] border border-slate-700 rounded-xl py-3.5 px-4 text-white placeholder-slate-600 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10 transition"
              />

            </div>

            {/* PASSWORD */}

            <div className="mb-5">

              <label className="block text-sm font-medium text-slate-300 mb-2">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className="w-full bg-[#070d1b] border border-slate-700 rounded-xl py-3.5 px-4 text-white placeholder-slate-600 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10 transition"
              />

            </div>

            {/* CONFIRM PASSWORD */}

            <div className="mb-7">

              <label className="block text-sm font-medium text-slate-300 mb-2">
                Confirm Password
              </label>

              <input
                type="password"
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(e.target.value)
                }
                placeholder="Confirm your password"
                className="w-full bg-[#070d1b] border border-slate-700 rounded-xl py-3.5 px-4 text-white placeholder-slate-600 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10 transition"
              />

            </div>

            {/* REGISTER BUTTON */}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:via-blue-500 hover:to-purple-500 font-bold text-lg shadow-lg shadow-blue-500/20 transition-all duration-300 disabled:opacity-50"
            >

              {loading
                ? "Creating Account..."
                : "Create Account"}

            </button>

          </form>

          {/* LOGIN */}

          <p className="text-center text-slate-400 mt-7">

            Already have an account?

            <Link
              to="/login"
              className="ml-2 text-cyan-400 hover:text-cyan-300 font-semibold"
            >
              Sign in
            </Link>

          </p>

          {/* HOME */}

          <div className="text-center mt-5">

            <Link
              to="/"
              className="text-sm text-slate-500 hover:text-slate-300 transition"
            >
              ← Back to Home
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;