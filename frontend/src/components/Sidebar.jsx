import { Link } from "react-router-dom";
import {
  FaHome,
  FaFileUpload,
  FaChartBar,
  FaLightbulb,
  FaUser,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar() {
  return (
    <div className="w-64 h-screen bg-slate-900 text-white fixed left-0 top-0 p-6">

      <h1 className="text-2xl font-bold text-blue-400 mb-10">
        🤖 AI Career Copilot
      </h1>

      <nav className="space-y-4">

        <Link
          to="/dashboard"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-700"
        >
          <FaHome />
          Dashboard
        </Link>

        <Link
          to="/upload"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-700"
        >
          <FaFileUpload />
          Upload Resume
        </Link>

        <Link
          to="/result"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-700"
        >
          <FaChartBar />
          ATS Report
        </Link>

        <Link
          to="/dashboard"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-700"
        >
          <FaLightbulb />
          AI Suggestions
        </Link>

        <Link
          to="/profile"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-700"
        >
          <FaUser />
          Profile
        </Link>

        <Link
          to="/login"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-red-600"
        >
          <FaSignOutAlt />
          Logout
        </Link>

      </nav>

    </div>
  );
}

export default Sidebar;