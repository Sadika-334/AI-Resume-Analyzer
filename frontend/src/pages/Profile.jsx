
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiUser, FiMail, FiBookOpen, FiCode,
  FiSave, FiArrowLeft, FiCheckCircle
} from "react-icons/fi";

function Profile() {
  const navigate = useNavigate();

  let savedUser = {};
  try {
    savedUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
  } catch {
    savedUser = {};
  }

  const [name, setName] = useState(
    savedUser.name || savedUser.username || ""
  );
  const [email, setEmail] = useState(
    localStorage.getItem("userEmail") || savedUser.email || ""
  );
  const [college, setCollege] = useState(
    savedUser.college || "Ravindra College of Engineering for Women"
  );
  const [degree, setDegree] = useState(
    savedUser.degree || "B.Tech - Computer Science and Engineering"
  );
  const [skills, setSkills] = useState(
    savedUser.skills || "Python, Java, HTML, CSS, JavaScript"
  );
  const [message, setMessage] = useState("");

  const handleSave = (e) => {
    e.preventDefault();

    const updatedUser = {
      ...savedUser,
      name,
      email,
      college,
      degree,
      skills,
    };

    localStorage.setItem("currentUser", JSON.stringify(updatedUser));
    localStorage.setItem("userEmail", email);

    setMessage("Profile updated successfully!");
    setTimeout(() => setMessage(""), 3000);
  };

  const initial = name.trim()
    ? name.trim().charAt(0).toUpperCase()
    : "S";

  return (
    <div className="min-h-screen bg-[#F6F1FF] p-5 sm:p-10 text-[#334155]">
      <div className="max-w-4xl mx-auto">

        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 bg-white text-[#7C3AED] px-4 py-3 rounded-xl mb-7 font-semibold shadow-sm"
        >
          <FiArrowLeft /> Back to Dashboard
        </button>

        <div className="mb-8">
          <p className="text-sm text-[#9333EA] font-semibold">
            AI RESUME ANALYZER
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#38205F] mt-2">
            My Profile
          </h1>
          <p className="text-[#786A89] mt-2">
            Manage your student information and professional details.
          </p>
        </div>

        {message && (
          <div className="bg-green-50 text-green-700 p-4 rounded-xl mb-5 flex items-center gap-2">
            <FiCheckCircle /> {message}
          </div>
        )}

        <div className="bg-white border border-[#E9DDFB] rounded-2xl p-6 sm:p-8 shadow-sm mb-6">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#EC4899] flex items-center justify-center text-white text-3xl font-bold">
              {initial}
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#38205F]">
                {name || "Student Name"}
              </h2>
              <p className="text-sm text-[#9688A6]">
                {email || "Email not added"}
              </p>
              <span className="inline-block mt-2 px-3 py-1 rounded-full bg-[#F1EAFE] text-[#7C3AED] text-xs font-semibold">
                Student Account
              </span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSave}>
          <div className="bg-white border border-[#E9DDFB] rounded-2xl p-6 sm:p-8 shadow-sm mb-6">

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#F1EAFE] text-[#7C3AED] flex items-center justify-center">
                <FiUser size={20} />
              </div>
              <h2 className="text-xl font-bold text-[#38205F]">
                Personal Information
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Field label="Full Name" icon={<FiUser />}>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                />
              </Field>

              <Field label="Email Address" icon={<FiMail />}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                />
              </Field>

              <Field label="College Name" icon={<FiBookOpen />}>
                <input
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  placeholder="Enter your college"
                />
              </Field>

              <Field label="Degree / Branch" icon={<FiBookOpen />}>
                <input
                  value={degree}
                  onChange={(e) => setDegree(e.target.value)}
                  placeholder="Enter your degree"
                />
              </Field>
            </div>
          </div>

          <div className="bg-white border border-[#E9DDFB] rounded-2xl p-6 sm:p-8 shadow-sm mb-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-[#FCE7F3] text-[#DB2777] flex items-center justify-center">
                <FiCode size={20} />
              </div>
              <h2 className="text-xl font-bold text-[#38205F]">
                Technical Skills
              </h2>
            </div>

            <label className="block text-sm font-semibold mb-2 text-[#49345F]">
              Your Skills
            </label>
            <textarea
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              rows="4"
              placeholder="Python, Java, HTML, CSS..."
              className="w-full border border-[#E9DDFB] rounded-xl p-4 outline-none focus:border-purple-400 resize-y"
            />
            <p className="text-xs text-[#A496B8] mt-2">
              Separate skills using commas.
            </p>
          </div>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-white px-7 py-3 rounded-xl font-semibold shadow-lg hover:opacity-90"
          >
            <FiSave /> Save Profile
          </button>
        </form>

        <footer className="text-center py-8 text-xs text-[#A496B8]">
          AI Resume Analyzer • Student Profile
        </footer>

      </div>
    </div>
  );
}

function Field({ label, icon, children }) {
  return (
    <div>
      <label className="flex items-center gap-2 text-sm font-semibold mb-2 text-[#49345F]">
        {icon} {label}
      </label>
      {React.cloneElement(children, {
        className:
          "w-full border border-[#E9DDFB] rounded-xl px-4 py-3 outline-none focus:border-purple-400 text-sm",
      })}
    </div>
  );
}

export default Profile;
