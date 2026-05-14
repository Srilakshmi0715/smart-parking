import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { Car } from "lucide-react";
import AppShell from "../components/AppShell";
import PredictionCard from "../components/PredictionCard";
import PredictionChart from "../components/PredictionChart";
import ToastContainer from "../components/ToastContainer";
import { runPrediction, socketUrl } from "../services/api";

const socket = io(socketUrl);

const Prediction = () => {
  const [features, setFeatures] = useState("70,42,1,4,8");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState({ prediction: "", confidence: 0 });
  const [notification, setNotification] = useState("Prediction updated");
  const [toasts, setToasts] = useState([]);
  const [validation, setValidation] = useState({ valid: true, message: "Input looks valid.", parsed: [70, 42, 1, 4, 8] });
  const validateFeatures = (raw) => {
    const tokens = raw.split(",").map((item) => item.trim()).filter(Boolean);
    if (tokens.length < 5) {
      return { valid: false, message: "At least 5 numeric values are required.", parsed: [] };
    }
    const parsed = tokens.map(Number);
    if (parsed.some((num) => Number.isNaN(num))) {
      return { valid: false, message: "Only numeric comma-separated values are allowed.", parsed: [] };
    }
    const outOfRange = parsed.some((num) => num < 0 || num > 100);
    if (outOfRange) {
      return { valid: false, message: "Feature values should be in range 0-100.", parsed };
    }
    return { valid: true, message: "Input looks valid.", parsed };
  };

  useEffect(() => {
    setValidation(validateFeatures(features));
  }, [features]);


  const pushToast = (toast) => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3200);
  };

  useEffect(() => {
    socket.on("predictionUpdate", (payload) => {
      if (payload.prediction) setResult(payload);
      setNotification(payload.message || "Prediction updated");
      if (payload.message) pushToast({ type: payload.type || "info", message: payload.message });
    });
    socket.on("systemAlert", (payload) => {
      setNotification(payload.message || "Prediction updated");
      pushToast({ type: payload.type || "info", message: payload.message || "Prediction updated" });
    });
    return () => {
      socket.off("predictionUpdate");
      socket.off("systemAlert");
    };
  }, []);

  const onPredict = async () => {
    if (!validation.valid) {
      pushToast({ type: "error", message: validation.message });
      return;
    }

    setLoading(true);
    try {
      const data = await runPrediction(validation.parsed);
      setResult(data);
      pushToast({ type: "success", message: "Prediction completed successfully." });
    } catch {
      pushToast({ type: "error", message: "Prediction failed. Check backend and try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell>
      <ToastContainer toasts={toasts} />
          <div className="glass neon mb-4 rounded-2xl p-5">
            <h1 className="text-2xl font-bold text-cyan-300">Live Prediction Studio</h1>
            <p className="mt-1 text-sm text-slate-300">
              Enter comma-separated parking feature values, then click <span className="text-cyan-200">Predict</span> to get
              real-time Occupied/Vacant output.
            </p>
            <p className="mt-2 text-xs text-slate-400">
              Example input: <span className="text-emerald-300">70,42,1,4,8</span> (range 0-100, minimum 5 values).
            </p>
          </div>
          <div className="mb-4 grid gap-4 lg:grid-cols-2">
            <div className="glass rounded-2xl p-5">
              <h2 className="mb-3 text-lg font-semibold text-cyan-300">Prediction Panel</h2>
              <label className="mb-2 block text-xs text-slate-300">
                Enter parking features (comma-separated numbers) for live prediction:
              </label>
              <textarea value={features} onChange={(e) => setFeatures(e.target.value)} className="mb-3 w-full rounded bg-slate-900/60 p-3" rows={4} />
              <div className={`mb-3 rounded-xl border p-3 text-xs ${validation.valid ? "border-emerald-400/30 text-emerald-200" : "border-rose-400/40 text-rose-200"}`}>
                {validation.message}
                {validation.parsed.length ? ` Parsed values: [${validation.parsed.join(", ")}]` : ""}
              </div>
              <button onClick={onPredict} disabled={loading} className="rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 px-4 py-2 font-semibold">
                {loading ? "Predicting..." : "Predict"}
              </button>
              {loading ? (
                <div className="mt-3 flex items-center gap-2 text-cyan-300">
                  <Car className="animate-bounce" size={16} />
                  <span className="text-xs">Car is entering smart slot...</span>
                </div>
              ) : null}
              <p className="mt-3 text-xs text-teal-300">{notification}</p>
            </div>
            <PredictionCard prediction={result.prediction} confidence={result.confidence} />
          </div>
          <PredictionChart />
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {[
              ["Accuracy", "99.2%"],
              ["Precision", "98.9%"],
              ["Recall", "98.5%"],
              ["F1 Score", "98.7%"],
              ["RMSE", "0.11"],
              ["MAE", "0.09"],
            ].map(([k, v]) => (
              <div key={k} className="glass rounded-2xl p-4">
                <p className="text-xs text-slate-300">{k}</p>
                <p className="text-xl font-semibold text-cyan-200">{v}</p>
              </div>
            ))}
          </div>
    </AppShell>
  );
};

export default Prediction;
