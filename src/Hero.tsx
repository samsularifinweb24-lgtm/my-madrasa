// Hero.tsx
import { useState, useEffect } from "react";
import { FaMosque,  } from "react-icons/fa";

interface HeroProps {
  isDark: boolean;
  toggle: () => void;
}

export default function Hero({ isDark, toggle }: HeroProps) {
  const [decor, setDecor] = useState<{ id: number; x: number; y: number; size: number; speed: number; rot: number; type: string }[]>([]);

  useEffect(() => {
    const f = Array.from({ length: 35 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 6 + 4,
      speed: Math.random() * 0.3 + 0.1,
      rot: Math.random() * 360,
      type: Math.random() > 0.5 ? "star" : "flower",
    }));
    setDecor(f);

    const interval = setInterval(() => {
      setDecor(prev =>
        prev.map(d => ({
          ...d,
          y: (d.y + d.speed) % 100,
          rot: (d.rot + 1) % 360,
        }))
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <header className="relative overflow-hidden bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 py-32">
      {/* Floating stars and flowers */}
      {decor.map(d => (
        <div
          key={d.id}
          className={`absolute ${d.type === "star" ? "bg-yellow-400" : "bg-pink-400"} opacity-70 rounded-full`}
          style={{
            width: d.size,
            height: d.size,
            left: `${d.x}%`,
            top: `${d.y}%`,
            transform: `rotate(${d.rot}deg)`,
            boxShadow: "0 0 6px rgba(255,255,255,0.6)",
          }}
        />
      ))}

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4">
       
        <h1 className="text-5xl sm:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 animate-float drop-shadow-2xl">
          ✨ মাদরাসাতুস সুন্নাহ ✨
        </h1>
        <p className="mt-4 text-lg font-medium text-white flex items-center gap-2">
          মুহতামিম: <span className="font-semibold text-teal-300">মুফতি ইসমাঈল</span>
          <FaMosque className="inline w-5 h-5 text-teal-400 drop-shadow-md" />
        </p>

        <button
          onClick={toggle}
          className="mt-6 px-6 py-3 bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 text-white font-semibold shadow-xl hover:scale-105 transition-transform"
        >
          {isDark ? "🌙 ডার্ক" : "☀️ লাইট"}
        </button>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </header>
  );
}






