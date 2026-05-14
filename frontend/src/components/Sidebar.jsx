import { BarChart3, LayoutDashboard, LineChart, MapPinned, Settings, Sparkles } from "lucide-react";
import { NavLink } from "react-router-dom";

const navItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { name: "Parking Zones", icon: MapPinned, path: "/parking-zones" },
  { name: "Predictions", icon: Sparkles, path: "/prediction" },
  { name: "Analytics", icon: LineChart, path: "/analytics" },
  { name: "Reports", icon: BarChart3, path: "/reports" },
  { name: "Settings", icon: Settings, path: "/dashboard" },
];

const Sidebar = ({ onNavigate }) => (
  <aside className="glass neon w-full rounded-2xl p-4 md:w-64">
    <h2 className="mb-5 text-lg font-bold text-cyan-300">Smart City Parking</h2>
    <nav className="space-y-2">
      {navItems.map(({ name, icon: Icon, path }) => (
        <NavLink
          key={name}
          to={path}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-2 transition ${
              isActive ? "bg-cyan-500/25 text-cyan-200" : "hover:bg-cyan-500/20"
            }`
          }
          onClick={onNavigate}
        >
          <Icon size={16} />
          {name}
        </NavLink>
      ))}
    </nav>
  </aside>
);

export default Sidebar;
