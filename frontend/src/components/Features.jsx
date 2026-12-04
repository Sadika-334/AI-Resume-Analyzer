function Features() {
  const features = [
    {
      title: "Resume Analysis",
      icon: "📄",
      description: "AI analyzes your resume and highlights strengths and weaknesses.",
    },
    {
      title: "ATS Score",
      icon: "📊",
      description: "Check whether your resume can pass Applicant Tracking Systems.",
    },
    {
      title: "AI Suggestions",
      icon: "💡",
      description: "Receive smart recommendations to improve your resume.",
    },
    {
      title: "Interview Prep",
      icon: "🎯",
      description: "Practice AI-generated interview questions tailored to your skills.",
    },
    {
      title: "Skill Gap Analysis",
      icon: "📈",
      description: "Discover missing skills needed for your dream job.",
    },
    {
      title: "Career Roadmap",
      icon: "🚀",
      description: "Get personalized learning and career recommendations.",
    },
  ];

  return (
    <section className="bg-slate-950 text-white py-24">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center mb-4">
          Why Choose
          <span className="text-cyan-400"> AI Career Copilot?</span>
        </h2>

        <p className="text-center text-slate-400 mb-16 text-lg">
          Everything you need to build a resume that stands out.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-700 rounded-2xl p-8
              hover:border-cyan-400 hover:-translate-y-2
              transition-all duration-300 shadow-lg"
            >
              <div className="text-5xl mb-5">{feature.icon}</div>

              <h3 className="text-2xl font-bold mb-3 text-cyan-400">
                {feature.title}
              </h3>

              <p className="text-slate-400">
                {feature.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Features;