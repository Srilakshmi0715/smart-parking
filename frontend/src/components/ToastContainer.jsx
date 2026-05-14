import { AnimatePresence, motion } from "framer-motion";

const styleByType = {
  success: "border-emerald-400/40 bg-emerald-500/20",
  warning: "border-amber-400/40 bg-amber-500/20",
  info: "border-cyan-400/40 bg-cyan-500/20",
  error: "border-rose-400/40 bg-rose-500/20",
};

const ToastContainer = ({ toasts }) => (
  <div className="pointer-events-none fixed right-4 top-4 z-50 flex w-80 flex-col gap-3">
    <AnimatePresence>
      {toasts.map((toast) => (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          className={`glass pointer-events-auto rounded-xl border p-3 text-sm ${styleByType[toast.type] || styleByType.info}`}
        >
          <p className="font-semibold">{toast.message}</p>
        </motion.div>
      ))}
    </AnimatePresence>
  </div>
);

export default ToastContainer;
