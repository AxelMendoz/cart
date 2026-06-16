import { useEffect, useRef } from "react";

export default function Particles() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const items = ["❤️", "💕", "✨", "🌸", "💫"];
    const particles = [];

    for (let i = 0; i < 20; i++) {
      const p = document.createElement("div");
      p.textContent = items[Math.floor(Math.random() * items.length)];
      p.style.cssText = `
        position: absolute;
        left: ${Math.random() * 100}%;
        font-size: ${Math.random() * 12 + 8}px;
        opacity: ${Math.random() * 0.4 + 0.15};
        animation: floatUp ${Math.random() * 14 + 10}s linear infinite;
        animation-delay: ${Math.random() * -20}s;
        pointer-events: none;
      `;
      container.appendChild(p);
      particles.push(p);
    }

    return () => particles.forEach((p) => p.remove());
  }, []);

  return (
    <>
      <style>{`
        @keyframes floatUp {
          0%   { transform: translateY(100vh) rotate(0deg); opacity: 0; }
          10%  { opacity: 0.6; }
          90%  { opacity: 0.4; }
          100% { transform: translateY(-60px) rotate(360deg); opacity: 0; }
        }
      `}</style>
      <div ref={containerRef} className="fixed inset-0 overflow-hidden pointer-events-none z-0" />
    </>
  );
}