import { useState, useEffect } from "react";

export function Contact() {
  const [decor, setDecor] = useState(
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100 + "%",
      y: Math.random() * 100 + "%",
      size: Math.random() * 20 + 10,
      delay: Math.random() * 5,
      emoji: ["⭐", "🍃", "🌸", "✨"][Math.floor(Math.random() * 4)],
    }))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setDecor(prev =>
        prev.map(d => ({
          ...d,
          y: `${(parseFloat(d.y) + Math.random() * 0.5) % 100}%`,
          x: `${(parseFloat(d.x) + Math.random() * 0.5 - 0.25) % 100}%`,
        }))
      );
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative mt-16 p-10 rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-r from-green-50 via-lime-50 to-emerald-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700">
      
      {/* Floating Emojis */}
      {decor.map(d => (
        <span
          key={d.id}
          className="absolute text-xl sm:text-2xl animate-float opacity-80"
          style={{
            top: d.y,
            left: d.x,
            fontSize: d.size,
            animationDelay: `${d.delay}s`,
          }}
        >
          {d.emoji}
        </span>
      ))}

      {/* Form content */}
      <div className="relative z-10 max-w-2xl mx-auto">
        <h3 className="text-4xl sm:text-5xl font-extrabold text-green-800 dark:text-green-400 drop-shadow-md mb-6 tracking-wide animate-marquee">
          ✨ যোগাযোগ করুন ✨
        </h3>

        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="নাম"
            className="px-5 py-3 rounded-xl ring-1 ring-green-300 dark:ring-green-700 focus:outline-none focus:ring-2 focus:ring-green-400 transition shadow-sm placeholder-green-600 dark:placeholder-green-300"
          />
          <input
            type="email"
            placeholder="ইমেইল"
            className="px-5 py-3 rounded-xl ring-1 ring-green-300 dark:ring-green-700 focus:outline-none focus:ring-2 focus:ring-green-400 transition shadow-sm placeholder-green-600 dark:placeholder-green-300"
          />
          <textarea
            placeholder="বার্তা"
            className="px-5 py-3 rounded-xl ring-1 ring-green-300 dark:ring-green-700 focus:outline-none focus:ring-2 focus:ring-green-400 transition shadow-sm placeholder-green-600 dark:placeholder-green-300 h-36 resize-none"
          />
          <button
            type="submit"
            className="mt-2 px-6 py-3 bg-gradient-to-r from-green-400 via-lime-400 to-emerald-500 text-white font-semibold rounded-2xl shadow-lg hover:scale-105 transform transition-all duration-300"
          >
            পাঠান
          </button>
        </form>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0) scale(1); opacity: 0.7; }
          50% { transform: translateY(-15px) scale(1.2); opacity: 1; }
          100% { transform: translateY(0) scale(1); opacity: 0.7; }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          display: inline-block;
          animation: marquee 12s linear infinite;
        }
      `}</style>
    </section>
  );
}










