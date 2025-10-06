import { useState, useEffect } from 'react';
import { FaMosque } from 'react-icons/fa';

export function Header({ isDark, toggle }: { isDark: boolean; toggle: () => void }) {
  const [flowers, setFlowers] = useState<{ id: number; x: number; y: number; size: number; speed: number; rot: number }[]>([]);

  // Generate floating flowers
  useEffect(() => {
    const f = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 80,
      size: Math.random() * 6 + 4,
      speed: Math.random() * 0.3 + 0.1,
      rot: Math.random() * 360,
    }));
    setFlowers(f);

    const interval = setInterval(() => {
      setFlowers(prev =>
        prev.map(flower => ({
          ...flower,
          y: (flower.y + flower.speed) % 100,
          rot: (flower.rot + 1) % 360,
        }))
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <header className="relative overflow-hidden bg-gradient-to-b from-pink-100 via-purple-200 to-teal-100 rounded-b-3xl py-12">
      {/* Floating Flowers */}
      {flowers.map(flower => (
        <div
          key={flower.id}
          className="absolute bg-pink-400 rounded-full opacity-70"
          style={{
            width: flower.size,
            height: flower.size,
            left: `${flower.x}%`,
            top: `${flower.y}%`,
            transform: `rotate(${flower.rot}deg)`,
            boxShadow: '0 0 6px rgba(255,192,203,0.8)',
          }}
        ></div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4">
        {/* Floating Title */}
        <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-teal-400 animate-float drop-shadow-lg">
          ✨ মাদরাসাতুস সুন্নাহ ✨
        </h1>

        {/* Subtitle */}
        <p className="mt-2 text-lg font-medium bg-clip-text text-transparent bg-gradient-to-r from-teal-400 via-indigo-400 to-pink-400 flex items-center gap-2">
          মুহতামিম: <span className="font-semibold">মুফতি ইসমাঈল</span>
          <FaMosque className="inline w-5 h-5 text-teal-400 drop-shadow-md" />
        </p>

        {/* Floating Button */}
        <button
          onClick={toggle}
          className="mt-6 px-6 py-2 rounded-full bg-gradient-to-r from-pink-400 via-purple-400 to-teal-400 text-white font-semibold shadow-lg hover:scale-105 transition-transform"
        >
          {isDark ? '🌙 ডার্ক' : '☀️ লাইট'}
        </button>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </header>
  );
}
