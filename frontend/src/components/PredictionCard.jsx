import { motion } from "framer-motion";

const PredictionCard = ({ prediction, confidence }) => (
  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass neon rounded-2xl p-5">
    <h3 className="mb-2 text-lg font-semibold text-cyan-300">Live Prediction</h3>
    <p className="text-2xl font-bold">{prediction || "Waiting..."}</p>
    <p className="mb-3 text-sm text-slate-300">Confidence: {confidence ?? 0}%</p>
    <div className="h-2 w-full rounded bg-slate-800">
      <div className="h-2 rounded bg-gradient-to-r from-teal-400 to-cyan-400" style={{ width: `${confidence || 0}%` }} />
    </div>
  </motion.div>
);

export default PredictionCard;
