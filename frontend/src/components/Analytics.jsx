function Analytics() {
  return (
    <div className="mt-12">

      <h2 className="text-3xl font-bold mb-8">
        📊 Analytics
      </h2>

      <div className="grid lg:grid-cols-4 gap-8">

        <div className="bg-slate-900 rounded-3xl p-8 shadow-xl hover:scale-105 transition">
          <h3 className="text-slate-400">Resumes Analyzed</h3>
          <h1 className="text-5xl font-bold text-cyan-400 mt-4">24</h1>
        </div>

        <div className="bg-slate-900 rounded-3xl p-8 shadow-xl hover:scale-105 transition">
          <h3 className="text-slate-400">Jobs Applied</h3>
          <h1 className="text-5xl font-bold text-green-400 mt-4">12</h1>
        </div>

        <div className="bg-slate-900 rounded-3xl p-8 shadow-xl hover:scale-105 transition">
          <h3 className="text-slate-400">Interviews</h3>
          <h1 className="text-5xl font-bold text-orange-400 mt-4">5</h1>
        </div>

        <div className="bg-slate-900 rounded-3xl p-8 shadow-xl hover:scale-105 transition">
          <h3 className="text-slate-400">Profile Complete</h3>
          <h1 className="text-5xl font-bold text-purple-400 mt-4">96%</h1>
        </div>

      </div>

    </div>
  );
}

export default Analytics;