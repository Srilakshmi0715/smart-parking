import { motion } from "framer-motion";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const stats = [
  ["Total Slots", "150"],
  ["Occupied Slots", "96"],
  ["Vacant Slots", "54"],
  ["Prediction Accuracy", "99.8%"],
];

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [email, setEmail] = useState("admin@smartcity.ai");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");

  const onSubmit = (event) => {
    event.preventDefault();
    setError("");
    try {
      login({ email, password });
      const target = location.state?.from || "/dashboard";
      navigate(target, { replace: true });
    } catch (err) {
      setError(err.message || "Failed to login");
    }
  };

  const onDemoAccess = () => {
    login({ email: "demo@smartcity.ai", password: "demo123" });
    navigate("/dashboard", { replace: true });
  };

  return (
    <main className="relative min-h-screen overflow-hidden px-6 py-10">
      <div className="absolute left-20 top-20 h-44 w-44 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="absolute bottom-16 right-24 h-52 w-52 rounded-full bg-purple-500/20 blur-3xl" />
      <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <h1 className="text-4xl font-bold text-cyan-300">Parallel Deep Learning Real-Time Smart Parking Prediction</h1>
          <p className="max-w-3xl text-slate-300">
            AI-powered smart city parking prediction using CNN, IoT, and real-time analytics.
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {stats.map(([label, value]) => (
              <div key={label} className="glass rounded-2xl p-4">
                <p className="text-sm text-slate-300">{label}</p>
                <p className="text-2xl font-bold">{value}</p>
              </div>
            ))}
          </div>
          <button onClick={onDemoAccess} className="inline-block rounded-xl border border-cyan-400 px-5 py-2">
            Instant Demo Access
          </button>
        </div>

        <form onSubmit={onSubmit} className="glass neon h-fit rounded-3xl p-6">
          <h2 className="mb-1 text-2xl font-semibold text-cyan-300">Secure Login</h2>
          <p className="mb-5 text-sm text-slate-300">Access the smart parking operations center.</p>
          <label className="mb-2 block text-sm">Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} className="mb-4 w-full rounded-xl bg-slate-900/70 p-3 outline-none ring-cyan-400/50 focus:ring" />
          <label className="mb-2 block text-sm">Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mb-4 w-full rounded-xl bg-slate-900/70 p-3 outline-none ring-cyan-400/50 focus:ring" />
          {error ? <p className="mb-3 text-sm text-rose-300">{error}</p> : null}
          <button type="submit" className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 px-4 py-3 font-semibold">Sign In</button>
          <p className="mt-3 text-xs text-slate-300">Demo credentials are prefilled. Click Sign In.</p>
        </form>
      </motion.section>
    </main>
  );
};

export default Login;
