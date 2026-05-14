import { Bell, Menu, Moon, Search, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Navbar = ({ onMenuClick }) => {
  const [lightMode, setLightMode] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleString());
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date().toLocaleString()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("light-theme", lightMode);
  }, [lightMode]);

  const onLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <header className="glass mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
      <div className="flex items-center gap-2 rounded-xl bg-slate-900/60 px-3 py-2">
        <button onClick={onMenuClick} className="rounded p-1 hover:bg-cyan-500/20 md:hidden">
          <Menu size={16} />
        </button>
        <Search size={16} />
        <input className="bg-transparent text-sm outline-none" placeholder="Search zones..." />
      </div>
      <div className="flex items-center gap-4">
        <span className="text-xs text-slate-300">{currentTime}</span>
        <button onClick={() => setLightMode((v) => !v)} className="rounded-full p-2 hover:bg-cyan-500/20">
          {lightMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <Bell size={18} />
        <span className="hidden text-xs text-slate-300 md:block">{user?.email}</span>
        <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500" />
        <button onClick={onLogout} className="rounded-lg border border-cyan-400/30 px-2 py-1 text-xs hover:bg-cyan-500/20">
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;
