import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import data from "../data";

const CATCHES_NEEDED = 3;

export default function MiniGame({ onCatch }) {
  const areaRef = useRef(null);
  const posRef = useRef({ x: 120, y: 100 });
  const velRef = useRef({ vx: 2.4, vy: 1.9 });
  const frameRef = useRef(null);
  const catchesRef = useRef(0);
  const [pos, setPos] = useState({ x: 120, y: 100 });
  const [catches, setCatches] = useState(0);
  const [missMsg, setMissMsg] = useState("");
  const [msgKey, setMsgKey] = useState(0);

  useEffect(() => {
    function tick() {
      const area = areaRef.current;
      if (!area) return;
      const W = area.offsetWidth - 56;
      const H = area.offsetHeight - 56;
      let { x, y } = posRef.current;
      let { vx, vy } = velRef.current;
      x += vx; y += vy;
      if (x <= 0) { x = 0; vx = Math.abs(vx); }
      if (x >= W) { x = W; vx = -Math.abs(vx); }
      if (y <= 0) { y = 0; vy = Math.abs(vy); }
      if (y >= H) { y = H; vy = -Math.abs(vy); }
      posRef.current = { x, y };
      velRef.current = { vx, vy };
      setPos({ x, y });
      frameRef.current = requestAnimationFrame(tick);
    }
    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  function handleHeartClick(e) {
    e.stopPropagation();
    const next = catchesRef.current + 1;
    catchesRef.current = next;
    setCatches(next);
    velRef.current = {
      vx: velRef.current.vx * 1.25,
      vy: velRef.current.vy * 1.25,
    };
    if (next >= CATCHES_NEEDED) {
      cancelAnimationFrame(frameRef.current);
      setTimeout(onCatch, 600);
    }
  }

  function handleAreaClick() {
    const msgs = data.missMsgs;
    setMissMsg(msgs[Math.floor(Math.random() * msgs.length)]);
    setMsgKey((k) => k + 1);
    setTimeout(() => setMissMsg(""), 1500);
  }

  const pct = (catches / CATCHES_NEEDED) * 100;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center z-10 relative">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-serif text-xl text-pink-100 mb-1"
      >
        Antes de terminar, tengo algo que decirte...
      </motion.h1>
      <p className="text-pink-300 text-sm italic mb-5">
        pero tendrás que atraparlo primero 
      </p>

      <div
        ref={areaRef}
        onClick={handleAreaClick}
        className="relative w-full max-w-md h-72 border border-pink-400/20 rounded-2xl bg-pink-500/5 overflow-hidden cursor-crosshair"
      >
        <div
          onClick={handleHeartClick}
          onTouchStart={(e) => { e.preventDefault(); handleHeartClick(e); }}
          style={{
            position: "absolute",
            left: pos.x,
            top: pos.y,
            fontSize: 44,
            cursor: "pointer",
            userSelect: "none",
            lineHeight: 1,
          }}
        >
          💗
        </div>

        <AnimatePresence>
          {missMsg && (
            <motion.p
              key={msgKey}
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 0, y: -40 }}
              transition={{ duration: 1.4 }}
              className="absolute left-1/2 -translate-x-1/2 top-1/3 text-pink-400 text-sm pointer-events-none whitespace-nowrap"
            >
              {missMsg}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div className="w-full max-w-md h-1 bg-pink-500/15 rounded-full mt-4 overflow-hidden">
        <motion.div
          animate={{ width: pct + "%" }}
          transition={{ type: "spring", stiffness: 120 }}
          className="h-full bg-gradient-to-r from-pink-500 to-pink-200 rounded-full"
        />
      </div>
      <p className="text-pink-300 text-xs mt-2">
        {catches >= CATCHES_NEEDED
          ? "¡Lo atrapaste! 💗"
          : `${catches}/${CATCHES_NEEDED} — sigue intentando ✨`}
      </p>
    </div>
  );
}