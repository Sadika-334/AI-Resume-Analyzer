import { FaChartLine, FaFileAlt, FaCheckCircle, FaBrain } from "react-icons/fa";

function DashboardCards() {
  const cards = [
    {
      title: "ATS Score",
      value: "95%",
      icon: <FaChartLine />,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Resume Score",
      value: "92%",
      icon: <FaFileAlt />,
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Skills Found",
      value: "18",
      icon: <FaCheckCircle />,
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "AI Suggestions",
      value: "12",
      icon: <FaBrain />,
      color: "from-orange-500 to-red-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-8">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-6 shadow-xl hover:scale-105 transition duration-300"
        >
          <div
            className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${card.color} flex items-center justify-center text-2xl`}
          >
            {card.icon}
          </div>

          <h2 className="text-gray-300 mt-5">
            {card.title}
          </h2>

          <h1 className="text-4xl font-bold mt-2">
            {card.value}
          </h1>
        </div>
      ))}
    </div>
  );
}

export default DashboardCards;