import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-[#0F172A] via-[#1E3A8A] to-[#6D28D9] shadow-lg">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        {/* Logo */}
        <h1 className="text-3xl font-bold text-sky-400">
          🤖 AI Career Copilot
        </h1>

        {/* Menu */}
        <ul className="flex gap-8 text-lg text-slate-300">
          <li className="hover:text-sky-400 cursor-pointer">Home</li>
          <li className="hover:text-sky-400 cursor-pointer">Features</li>
          <li className="hover:text-sky-400 cursor-pointer">About</li>
          <li className="hover:text-sky-400 cursor-pointer">Contact</li>
        </ul>

        {/* Buttons */}
        <div className="flex gap-4">

          <Link to="/login">
            <button className="bg-sky-500 hover:bg-sky-600 text-slate-900 px-5 py-2 rounded-xl font-semibold transition">
              Login
            </button>
          </Link>

          <Link to="/register">
            <button className="bg-violet-600 hover:bg-violet-700 text-slate-100 px-5 py-2 rounded-xl font-semibold transition">
              Register
            </button>
          </Link>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;