function ATSGauge() {

  const score = 92;

  return (

    <div className="bg-slate-900 rounded-3xl p-8 shadow-xl">

      <h2 className="text-2xl font-bold mb-8">
        🎯 ATS Score
      </h2>

      <div className="flex justify-center">

        <div className="relative w-56 h-56">

          <svg className="w-full h-full -rotate-90">

            <circle
              cx="112"
              cy="112"
              r="90"
              stroke="#334155"
              strokeWidth="16"
              fill="none"
            />

            <circle
              cx="112"
              cy="112"
              r="90"
              stroke="url(#gradient)"
              strokeWidth="16"
              fill="none"
              strokeLinecap="round"
              strokeDasharray="565"
              strokeDashoffset={565 - (565 * score) / 100}
            />

            <defs>

              <linearGradient id="gradient">

                <stop offset="0%" stopColor="#06B6D4"/>

                <stop offset="100%" stopColor="#8B5CF6"/>

              </linearGradient>

            </defs>

          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">

            <h1 className="text-6xl font-bold">
              {score}%
            </h1>

            <p className="text-slate-400">
              Excellent
            </p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default ATSGauge;