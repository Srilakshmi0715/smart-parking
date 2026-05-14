const zones = [
  { zone: "Zone A", vacant: 6, occupied: 24, traffic: "High", color: "bg-red-500" },
  { zone: "Zone B", vacant: 11, occupied: 16, traffic: "Medium", color: "bg-yellow-500" },
  { zone: "Zone C", vacant: 20, occupied: 8, traffic: "Low", color: "bg-green-500" },
];

const trafficStyle = {
  High: "bg-rose-500/20 text-rose-200 border-rose-400/50",
  Medium: "bg-amber-500/20 text-amber-100 border-amber-400/50",
  Low: "bg-emerald-500/20 text-emerald-100 border-emerald-400/50",
};

const ZoneGrid = () => (
  <section className="grid gap-4 md:grid-cols-3">
    {zones.map((z) => {
      const percent = Math.round((z.occupied / (z.occupied + z.vacant)) * 100);
      const circumference = 2 * Math.PI * 26;
      const strokeDashoffset = circumference - (percent / 100) * circumference;
      return (
        <article key={z.zone} className="glass neon rounded-2xl p-4">
          <div className="mb-3 flex items-center justify-between">
            <h4 className="font-semibold text-cyan-300">{z.zone}</h4>
            <span className={`rounded-full border px-2 py-1 text-xs ${trafficStyle[z.traffic]}`}>{z.traffic} Traffic</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-1 text-sm">
              <p>Available: <span className="font-semibold text-emerald-300">{z.vacant}</span></p>
              <p>Occupied: <span className="font-semibold text-rose-300">{z.occupied}</span></p>
            </div>
            <div className="relative h-16 w-16">
              <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90">
                <circle cx="32" cy="32" r="26" stroke="rgba(148,163,184,0.35)" strokeWidth="6" fill="transparent" />
                <circle
                  cx="32"
                  cy="32"
                  r="26"
                  stroke="url(#zoneGradient)"
                  strokeWidth="6"
                  fill="transparent"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                />
                <defs>
                  <linearGradient id="zoneGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold">{percent}%</span>
            </div>
          </div>
          <div className="mt-3 h-2 rounded bg-slate-700">
            <div className={`h-2 rounded ${z.color}`} style={{ width: `${percent}%` }} />
          </div>
        </article>
      );
    })}
  </section>
);

export default ZoneGrid;
