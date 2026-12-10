import { useState } from "react";

function UploadResume() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a resume.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("https://ai-resume-analyzer-backend-nf2t.onrender.com/api/resume/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Upload Failed");
      }

      const data = await response.json();

      console.log("Response:", data);

      setResult(data);

    } catch (error) {
      console.error(error);
      alert("Upload Failed!");
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex justify-center items-center">
      <div className="bg-slate-800 p-10 rounded-xl shadow-xl w-[700px]">

        <h1 className="text-4xl font-bold text-white mb-8">
          AI Resume Analyzer
        </h1>

        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) => setFile(e.target.files[0])}
          className="text-white"
        />

        <br />
        <br />

        <button
          onClick={handleUpload}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
        >
          Upload Resume
        </button>

        {result && (
          <div className="mt-10 text-white">

            <h2 className="text-3xl font-bold text-green-400 mb-5">
              ATS Score : {result.atsScore}/100
            </h2>

            <div className="mb-6">
              <h3 className="text-2xl font-bold text-blue-400 mb-2">
                Skills Found
              </h3>

              <ul className="list-disc ml-6">
                {result.skillsFound?.map((skill, index) => (
                  <li key={index}>{skill}</li>
                ))}
              </ul>
            </div>

            <div className="mb-6">
              <h3 className="text-2xl font-bold text-red-400 mb-2">
                Missing Skills
              </h3>

              <ul className="list-disc ml-6">
                {result.missingSkills?.map((skill, index) => (
                  <li key={index}>{skill}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-yellow-400 mb-2">
                Suggestions
              </h3>

              <ul className="list-disc ml-6">
                {result.suggestions?.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default UploadResume;