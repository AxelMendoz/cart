import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Welcome({ onNext }) {
  const [opened, setOpened] = useState(false);
  const [ready, setReady] = useState(false);

  function handleOpen() {
    if (ready) { onNext(); return; }
    if (!opened) {
      setOpened(true);
      setTimeout(() => setReady(true), 1800);
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center z-10 relative">
      <motion.div
        animate={opened ? { scale: [1, 1.2, 1], y: [0, -12, -5] } : {}}
        transition={{ duration: 0.8 }}
        className="text-8xl mb-6 cursor-pointer select-none"
        style={{ filter: "drop-shadow(0 0 20px rgba(232,121,183,0.45))" }}
        onClick={handleOpen}
      >
        💌
      </motion.div>

      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.h1
            key="before"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="font-serif text-3xl md:text-4xl text-pink-100 mb-2 leading-snug"
          >
            Para la novia mas guapa del mundo mundiall ❤️
          </motion.h1>
        ) : (
          <motion.h1
            key="after"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-2xl md:text-3xl text-pink-100 mb-2 leading-snug"
          >
            ¿Quieres leer lo que hay adentro?
          </motion.h1>
        )}
      </AnimatePresence>

      <p className="text-pink-300 text-sm italic mb-8">
        {opened ? "Ya no hay vuelta atrás " : "Hay algo aquí dentro para ti..."}
      </p>

      <motion.button
        onClick={handleOpen}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        className="px-8 py-3 rounded-full border border-pink-400/40 text-pink-100 text-base tracking-wide transition-all hover:bg-pink-500/10 hover:border-pink-400"
      >
        {ready ? "Leer la carta 💌" : opened ? "Ups... 😌" : "No abrir"}
      </motion.button>
    </div>
  );
}