import { motion } from "framer-motion";

const ParkingCard = ({ title, value, icon: Icon, gradient }) => (
  <motion.article whileHover={{ y: -4 }} className={`rounded-2xl p-4 text-white shadow-xl ${gradient}`}>
    <div className="mb-3 flex items-center justify-between">
      <h3 className="text-sm">{title}</h3>
      <Icon size={18} />
    </div>
    <p className="text-3xl font-bold">{value}</p>
  </motion.article>
);

export default ParkingCard;
