function Hero() {
  return (
    <section className="min-h-screen bg-slate-900 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-white">
          AI Resume Analyzer
        </h1>

        <p className="text-gray-400 mt-6 text-xl">
          Analyze your resume with AI and improve your ATS score.
        </p>

        <button className="mt-8 bg-blue-600 px-8 py-4 rounded-xl text-white">
          Get Started
        </button>
      </div>
    </section>
  );
}

export default Hero;