import {
  FaUpload,
  FaRobot,
  FaChartBar,
  FaCheckCircle,
} from "react-icons/fa";

function HowItWorks() {
  const steps = [
    {
      icon: <FaUpload size={45} />,
      title: "Upload Resume",
      desc: "Upload your PDF or DOCX resume securely.",
    },
    {
      icon: <FaRobot size={45} />,
      title: "AI Analysis",
      desc: "Our AI analyzes your resume instantly.",
    },
    {
      icon: <FaChartBar size={45} />,
      title: "ATS Score",
      desc: "Get an ATS compatibility score with detailed insights.",
    },
    {
      icon: <FaCheckCircle size={45} />,
      title: "Improve & Apply",
      desc: "Improve your resume and confidently apply for jobs.",
    },
  ];

  return (
    <section className="bg-[#0F172A] py-24 px-8">

      <h2 className="text-5xl font-bold text-center text-blue-400 mb-20">
        How It Works
      </h2>

      <div className="grid md:grid-cols-4 gap-8 max-w-7xl mx-auto">

        {steps.map((step, index) => (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 text-center hover:scale-105 transition duration-300 shadow-xl"
          >
            <div className="text-purple-400 flex justify-center mb-5">
              {step.icon}
            </div>

            <h3 className="text-2xl text-white font-semibold mb-4">
              {step.title}
            </h3>

            <p className="text-gray-300">
              {step.desc}
            </p>
          </div>
        ))}

      </div>

    </section>
  );
}

export default HowItWorks;