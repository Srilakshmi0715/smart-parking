import { Download } from "lucide-react";
import AppShell from "../components/AppShell";

const Reports = () => (
  <AppShell>
    <div className="glass neon mb-4 rounded-2xl p-5">
      <h1 className="text-2xl font-bold text-cyan-300">Reports Center</h1>
      <p className="text-sm text-slate-300">Export smart parking insights for monthly reviews and project presentations.</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button className="rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 px-4 py-2 text-sm font-semibold">
          <span className="inline-flex items-center gap-2"><Download size={14} /> Download PDF</span>
        </button>
        <button className="rounded-xl border border-cyan-400/40 px-4 py-2 text-sm">
          <span className="inline-flex items-center gap-2"><Download size={14} /> Download Excel</span>
        </button>
      </div>
    </div>
    <div className="grid gap-4 lg:grid-cols-3">
      <article className="glass rounded-2xl p-4"><h3 className="text-cyan-300">Monthly Usage</h3><p className="mt-2 text-sm text-slate-300">Average occupancy rose by 11.2% compared to last month.</p></article>
      <article className="glass rounded-2xl p-4"><h3 className="text-cyan-300">Top Busiest Zones</h3><p className="mt-2 text-sm text-slate-300">Zone A leads peak-hour usage, followed by Zone B.</p></article>
      <article className="glass rounded-2xl p-4"><h3 className="text-cyan-300">Prediction Performance</h3><p className="mt-2 text-sm text-slate-300">CNN/LSTM ensemble keeps confidence above 97% across shifts.</p></article>
    </div>
  </AppShell>
);

export default Reports;
