import { motion } from "framer-motion";
import data from "../data";

export default function Stats({ onNext }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center z-10 relative">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-serif text-2xl text-pink-100 mb-1"
      >
        Algunas estadísticas importantes 📊
      </motion.h1>
      <p className="text-pink-300 text-sm italic mb-8">Datos reales, 100% verificados</p>

      <div className="grid grid-cols-2 gap-4 max-w-md w-full mb-8">
        {data.stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
            whileHover={{ y: -4, scale: 1.02 }}
            className="bg-pink-500/10 border border-pink-400/20 rounded-xl p-5 text-center cursor-default"
          >
            <span className="block font-serif text-2xl text-pink-400 font-medium mb-2">
              {s.num}
            </span>
            <span className="text-xs text-pink-300 leading-snug">{s.label}</span>
          </motion.div>
        ))}
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        onClick={onNext}
        className="px-8 py-3 rounded-full border border-pink-400/40 text-pink-100 text-base tracking-wide hover:bg-pink-500/10 hover:border-pink-400 transition-all"
      >
        Tengo un secreto para ti...
      </motion.button>
    </div>
  );
}