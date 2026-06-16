import { motion } from "framer-motion";

export default function SecretReveal({ onOpen }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-[#0d0a14]/95 z-50 flex flex-col items-center justify-center gap-6 px-6 text-center"
    >
      <motion.div
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ repeat: Infinity, duration: 1 }}
        className="text-7xl"
      >
        💌
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="font-serif text-2xl md:text-3xl text-pink-100 max-w-sm"
      >
        Felicidades. Has desbloqueado una carta secreta.
      </motion.h1>

      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        onClick={onOpen}
        className="px-8 py-3 rounded-full border border-pink-400/40 text-pink-100 text-base tracking-wide hover:bg-pink-500/10 hover:border-pink-400 transition-all"
      >
        📩 Abrir carta
      </motion.button>
    </motion.div>
  );
}