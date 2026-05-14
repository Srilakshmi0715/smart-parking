import { Car, CircleParking, ParkingCircle, ShieldCheck } from "lucide-react";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import AppShell from "../components/AppShell";
import ParkingCard from "../components/ParkingCard";
import ZoneGrid from "../components/ZoneGrid";

const forecast = Array.from({ length: 15 }).map((_, i) => ({
  minute: `${i + 1}m`,
  value: 75 + Math.round(Math.sin(i / 2) * 12) + i,
}));

const Dashboard = () => (
  <AppShell>
        <div className="glass neon mb-4 rounded-2xl p-5">
          <h1 className="text-2xl font-bold text-cyan-300">Smart City Operations Dashboard</h1>
          <p className="text-sm text-slate-300">
            Real-time occupancy monitoring, deep-learning predictions, and zone intelligence in one view.
          </p>
        </div>
        <div className="mb-4 grid gap-4 md:grid-cols-4">
          <ParkingCard title="Total Parking Slots" value={150} icon={ParkingCircle} gradient="bg-gradient-to-r from-purple-600 to-indigo-600" />
          <ParkingCard title="Vacant Slots" value={54} icon={CircleParking} gradient="bg-gradient-to-r from-teal-600 to-cyan-600" />
          <ParkingCard title="Occupied Slots" value={96} icon={Car} gradient="bg-gradient-to-r from-red-600 to-rose-600" />
          <ParkingCard title="Reserved Slots" value={23} icon={ShieldCheck} gradient="bg-gradient-to-r from-violet-600 to-fuchsia-600" />
        </div>
        <ZoneGrid />
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <div className="glass rounded-2xl p-4">
            <div className="mb-2 flex items-center justify-between">
              <h3 className="font-semibold text-cyan-300">Real-Time Prediction (Next 15 Minutes)</h3>
              <span className="rounded-full border border-cyan-400/30 px-2 py-1 text-xs text-cyan-200">Powered by Parallel Deep Learning</span>
            </div>
            <div className="h-64">
              <ResponsiveContainer>
                <LineChart data={forecast}>
                  <XAxis dataKey="minute" />
                  <YAxis />
                  <Tooltip />
                  <Line dataKey="value" stroke="#22d3ee" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="text-sm text-slate-300">LSTM confidence: <span className="text-emerald-300">98.7%</span></p>
          </div>
          <div className="glass rounded-2xl p-4">
            <h3 className="mb-3 font-semibold text-cyan-300">Smart City Map</h3>
            <div className="relative h-64 overflow-hidden rounded-2xl border border-cyan-400/20 bg-slate-900/50">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.15),transparent_40%),radial-gradient(circle_at_70%_65%,rgba(239,68,68,0.15),transparent_40%)]" />
              <div className="absolute left-[20%] top-[30%] h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.9)]" />
              <div className="absolute left-[48%] top-[54%] h-3 w-3 rounded-full bg-rose-400 shadow-[0_0_14px_rgba(251,113,133,0.9)]" />
              <div className="absolute left-[70%] top-[35%] h-3 w-3 rounded-full bg-blue-400 shadow-[0_0_14px_rgba(96,165,250,0.9)]" />
              <div className="absolute bottom-3 left-3 flex gap-3 text-xs">
                <span className="text-emerald-300">Vacant</span>
                <span className="text-rose-300">Occupied</span>
                <span className="text-blue-300">Predicted</span>
              </div>
            </div>
          </div>
        </div>
  </AppShell>
);

export default Dashboard;
