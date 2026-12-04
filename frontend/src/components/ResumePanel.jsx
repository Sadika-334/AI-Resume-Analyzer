import { Link } from "react-router-dom";

function ResumePanel() {
  return (
    <div className="grid lg:grid-cols-2 gap-8 mt-12">

      {/* Resume Preview */}

      <div className="bg-slate-900 rounded-3xl p-8 shadow-xl">

        <h2 className="text-2xl font-bold mb-6">
          📄 Resume Preview
        </h2>

        <div className="bg-slate-800 rounded-2xl h-72 flex flex-col justify-center items-center">

          <h1 className="text-6xl">
            📑
          </h1>

          <p className="mt-5 text-slate-400">
            No Resume Uploaded
          </p>

          <Link
            to="/upload"
            className="mt-6 bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-3 rounded-xl"
          >
            Upload Resume
          </Link>

        </div>

      </div>

      {/* AI Analysis */}

      <div className="bg-slate-900 rounded-3xl p-8 shadow-xl">

        <h2 className="text-2xl font-bold mb-6">
          🤖 AI Analysis
        </h2>

        <div className="space-y-5">

          <div className="bg-slate-800 p-5 rounded-xl">
            ✔ Resume Summary is Good
          </div>

          <div className="bg-slate-800 p-5 rounded-xl">
            ✔ Add React Projects
          </div>

          <div className="bg-slate-800 p-5 rounded-xl">
            ✔ Improve Technical Skills
          </div>

          <div className="bg-slate-800 p-5 rounded-xl">
            ✔ Add GitHub Portfolio
          </div>

        </div>

      </div>

    </div>
  );
}

export default ResumePanel;