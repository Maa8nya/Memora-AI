import { motion } from "framer-motion";

function SummaryCard({ title, summary }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-5 shadow-lg text-white"
    >
      <h2 className="text-xl font-semibold mb-2">{title}</h2>

      <p className="text-sm text-gray-300 mb-4">
        {summary}
      </p>

      <div className="flex justify-between items-center">
        <button className="bg-white/20 px-3 py-1 rounded-lg hover:bg-white/30 transition">
          ▶ Play
        </button>

        <button className="text-yellow-400 text-lg">
          ⭐
        </button>
      </div>
    </motion.div>
  );
}

export default SummaryCard;