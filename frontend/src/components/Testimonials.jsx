import { FaStar } from "react-icons/fa";

function Testimonials() {
  const reviews = [
    {
      name: "Aarav",
      role: "Software Engineer",
      review:
        "This AI Resume Analyzer helped me improve my ATS score and get interview calls.",
    },
    {
      name: "Priya",
      role: "Frontend Developer",
      review:
        "The AI suggestions were amazing and helped me create a stronger resume.",
    },
    {
      name: "Rahul",
      role: "Data Analyst",
      review:
        "The interview preparation feature made me more confident during interviews.",
    },
  ];

  return (
    <section className="bg-[#0F172A] py-20 px-8">
      <h2 className="text-5xl font-bold text-center text-blue-400 mb-16">
        What Our Users Say
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {reviews.map((item, index) => (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 shadow-xl"
          >
            <div className="flex text-yellow-400 mb-4">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>

            <p className="text-gray-300 mb-6">
              "{item.review}"
            </p>

            <h3 className="text-xl text-white font-bold">
              {item.name}
            </h3>

            <p className="text-blue-400">
              {item.role}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;