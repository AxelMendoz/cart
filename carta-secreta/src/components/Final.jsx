import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Confetti from "react-confetti";
import data from "../data";

export default function Final({ onReset }) {
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight });
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const handler = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", handler);
    const timer = setTimeout(() => setShowConfetti(false), 7000);
    return () => {
      window.removeEventListener("resize", handler);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center z-10 relative">
      {showConfetti && (
        <Confetti
          width={size.w}
          height={size.h}
          numberOfPieces={180}
          colors={["#e879b7", "#f9a8d4", "#fce7f3", "#c084fc", "#f0abfc", "#fff"]}
          recycle={false}
        />
      )}

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="font-serif text-2xl md:text-3xl text-pink-100 max-w-md leading-relaxed"
      >
        {data.finalMsg}
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="text-pink-400 text-lg italic mt-4"
      >
        {data.myName} ❤️ {data.herName}
      </motion.p>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        onClick={onReset}
        className="mt-8 px-8 py-3 rounded-full border border-pink-400/40 text-pink-100 text-base tracking-wide hover:bg-pink-500/10 hover:border-pink-400 transition-all"
      >
        Volver a empezar 🔄
      </motion.button>
    </div>
  );
}