import AppShell from "../components/AppShell";
import ZoneGrid from "../components/ZoneGrid";

const ParkingZones = () => (
  <AppShell>
    <div className="glass neon mb-4 rounded-2xl p-5">
      <h1 className="text-2xl font-bold text-cyan-300">Parking Zones</h1>
      <p className="text-sm text-slate-300">
        Live zone occupancy, traffic badges, and intelligent slot utilization summary.
      </p>
    </div>
    <ZoneGrid />
  </AppShell>
);

export default ParkingZones;
