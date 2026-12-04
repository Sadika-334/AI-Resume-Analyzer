function RecentActivity() {
  return (
    <div className="grid lg:grid-cols-2 gap-8 mt-12">

      {/* Recent Activity */}

      <div className="bg-slate-900 rounded-3xl p-8 shadow-xl">

        <h2 className="text-2xl font-bold mb-6">
          📋 Recent Activity
        </h2>

        <div className="space-y-4">

          <div className="bg-slate-800 rounded-xl p-4">
            ✅ Resume Uploaded
            <p className="text-slate-400 text-sm mt-1">
              Today • 10:30 AM
            </p>
          </div>

          <div className="bg-slate-800 rounded-xl p-4">
            🎯 ATS Score Generated
            <p className="text-slate-400 text-sm mt-1">
              Today • 10:35 AM
            </p>
          </div>

          <div className="bg-slate-800 rounded-xl p-4">
            🤖 AI Suggestions Updated
            <p className="text-slate-400 text-sm mt-1">
              Today • 10:36 AM
            </p>
          </div>

        </div>

      </div>

      {/* Job Recommendations */}

      <div className="bg-slate-900 rounded-3xl p-8 shadow-xl">

        <h2 className="text-2xl font-bold mb-6">
          💼 Recommended Jobs
        </h2>

        <div className="space-y-4">

          <div className="bg-slate-800 rounded-xl p-4">
            <h3 className="font-bold text-cyan-400">
              Java Developer
            </h3>
            <p className="text-slate-400">
              TCS • Hyderabad
            </p>
          </div>

          <div className="bg-slate-800 rounded-xl p-4">
            <h3 className="font-bold text-green-400">
              React Developer
            </h3>
            <p className="text-slate-400">
              Infosys • Bangalore
            </p>
          </div>

          <div className="bg-slate-800 rounded-xl p-4">
            <h3 className="font-bold text-purple-400">
              Software Engineer
            </h3>
            <p className="text-slate-400">
              Wipro • Chennai
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default RecentActivity;