import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Letter({ text, buttonLabel, onNext }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => setDone(true), 400);
      }
    }, 28);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 z-10 relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-lg bg-white/5 border border-pink-400/20 rounded-xl p-8 backdrop-blur-sm max-h-96 overflow-auto"
      >
        <p className="font-serif text-base leading-loose text-pink-50 whitespace-pre-wrap">
          {displayed}
          {!done && (
            <span className="inline-block w-0.5 h-5 bg-pink-400 align-text-bottom animate-pulse ml-0.5" />
          )}
        </p>
      </motion.div>

      {done && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          onClick={onNext}
          className="mt-6 px-8 py-3 rounded-full border border-pink-400/40 text-pink-100 text-base tracking-wide hover:bg-pink-500/10 hover:border-pink-400 transition-all"
        >
          {buttonLabel}
        </motion.button>
      )}
    </div>
  );
}