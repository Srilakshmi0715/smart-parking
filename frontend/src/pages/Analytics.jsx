import {
  Bar,
  BarChart,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useEffect, useState } from "react";
import AppShell from "../components/AppShell";
import { fetchPredictionHistory } from "../services/api";

const hourly = Array.from({ length: 8 }).map((_, i) => ({ hour: `${i * 3}:00`, load: 30 + i * 8 }));
const occupancy = [{ name: "Occupied", value: 96 }, { name: "Vacant", value: 54 }];
const model = [{ name: "ANN", v: 0.97 }, { name: "DNN", v: 0.97 }, { name: "CNN", v: 1 }, { name: "LSTM", v: 0.94 }, { name: "GRU", v: 0.93 }];

const Analytics = () => {
  const [history, setHistory] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(true);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const items = await fetchPredictionHistory();
        setHistory(items);
      } catch {
        setHistory([]);
      } finally {
        setLoadingHistory(false);
      }
    };
    loadHistory();
  }, []);

  return (
    <AppShell>
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="glass rounded-2xl p-4 lg:col-span-2">
              <h3 className="mb-2 text-cyan-300">Occupancy Heatmap (Hour x Day)</h3>
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: 35 }).map((_, idx) => {
                  const intensity = ((idx * 7) % 100) / 100;
                  return (
                    <div
                      key={idx}
                      className="h-6 rounded"
                      style={{ backgroundColor: `rgba(34, 211, 238, ${0.12 + intensity * 0.65})` }}
                    />
                  );
                })}
              </div>
            </div>
            <div className="glass rounded-2xl p-4">
              <h3 className="mb-2 text-cyan-300">Traffic Over Time</h3>
              <div className="h-56"><ResponsiveContainer><LineChart data={hourly}><XAxis dataKey="hour" /><YAxis /><Tooltip /><Line dataKey="load" stroke="#22d3ee" strokeWidth={3} /></LineChart></ResponsiveContainer></div>
            </div>
            <div className="glass rounded-2xl p-4">
              <h3 className="mb-2 text-cyan-300">Occupied vs Vacant</h3>
              <div className="h-56"><ResponsiveContainer><PieChart><Pie data={occupancy} dataKey="value">{occupancy.map((_, i) => <Cell key={i} fill={i === 0 ? "#ef4444" : "#22c55e"} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div>
            </div>
            <div className="glass rounded-2xl p-4 lg:col-span-2">
              <h3 className="mb-2 text-cyan-300">Model Comparison</h3>
              <div className="h-56"><ResponsiveContainer><BarChart data={model}><XAxis dataKey="name" /><YAxis domain={[0.9, 1.02]} /><Tooltip /><Bar dataKey="v" radius={[8, 8, 0, 0]}>{model.map((m) => <Cell key={m.name} fill={m.name === "CNN" ? "#22d3ee" : "#8b5cf6"} />)}</Bar></BarChart></ResponsiveContainer></div>
            </div>
            <div className="glass rounded-2xl p-4 lg:col-span-2">
              <h3 className="mb-2 text-cyan-300">Prediction History (MongoDB)</h3>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead>
                    <tr className="text-slate-300">
                      <th className="pb-2">Time</th>
                      <th className="pb-2">Features</th>
                      <th className="pb-2">Prediction</th>
                      <th className="pb-2">Confidence</th>
                      <th className="pb-2">Source</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loadingHistory ? (
                      <tr><td colSpan={5} className="py-4 text-slate-400">Loading history...</td></tr>
                    ) : history.length ? (
                      history.slice(0, 8).map((row) => (
                        <tr key={row._id} className="border-t border-slate-700/50">
                          <td className="py-2">{new Date(row.createdAt).toLocaleString()}</td>
                          <td className="py-2">{Array.isArray(row.features) ? row.features.join(", ") : "-"}</td>
                          <td className="py-2">{row.prediction}</td>
                          <td className="py-2">{row.confidence}%</td>
                          <td className="py-2">{row.source || "cnn"}</td>
                        </tr>
                      ))
                    ) : (
                      <tr><td colSpan={5} className="py-4 text-slate-400">No history yet. Run prediction to populate table.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
    </AppShell>
  );
};

export default Analytics;
