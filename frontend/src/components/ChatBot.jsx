import { useState } from "react";

function ChatBot() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 text-3xl shadow-2xl hover:scale-110 transition z-50"
      >
        🤖
      </button>

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-28 right-8 w-96 bg-slate-900 rounded-3xl shadow-2xl border border-slate-700 z-50">

          <div className="bg-gradient-to-r from-cyan-500 to-purple-600 p-5 rounded-t-3xl">
            <h2 className="text-xl font-bold text-white">
              AI Career Assistant
            </h2>
          </div>

          <div className="h-80 p-5 overflow-y-auto space-y-4">

            <div className="bg-slate-800 p-3 rounded-xl">
              👋 Hello! I'm your AI Career Assistant.
            </div>

            <div className="bg-slate-800 p-3 rounded-xl">
              Ask me anything about resumes, ATS, interviews or jobs.
            </div>

          </div>

          <div className="p-4 border-t border-slate-700">

            <input
              type="text"
              placeholder="Ask anything..."
              className="w-full bg-slate-800 rounded-xl p-3 outline-none"
            />

          </div>

        </div>
      )}
    </>
  );
}

export default ChatBot;