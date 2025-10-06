


 import { useState, useEffect } from "react";
import { FaMosque, FaBars, FaTimes, FaStar } from "react-icons/fa";

interface NavbarProps {
  activeSection: string;
  scrollTo: (id: string) => void;
}

export function Navbar({ activeSection, scrollTo }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const links = [
    { name: "হোম", id: "home" },
    { name: "আমাদের সম্পর্কে", id: "about" },
    { name: "ইভেন্ট", id: "events" },
    { name: "যোগাযোগ", id: "contact" },
  ];

  // Close menu on scroll (for mobile)
  useEffect(() => {
    const handleScroll = () => setOpen(false);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (id: string) => {
    scrollTo(id);
    setOpen(false); // Close mobile menu
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 py-4 px-6 sm:px-12 bg-gradient-to-r from-green-900 via-emerald-800 to-cyan-900 shadow-2xl backdrop-blur-md border-b border-green-700/30">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo + Marquee */}
        <div className="flex items-center gap-3 overflow-hidden whitespace-nowrap">
          <FaMosque className="w-7 h-7 text-lime-300 drop-shadow-md animate-pulse" />
          <span className="font-extrabold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-lime-300 via-emerald-300 to-cyan-300 drop-shadow-lg animate-marquee">
            🌙 মাদরাসাতুস সুন্নাহ 🌙
          </span>
          <FaStar className="text-yellow-300 animate-spin-slow" />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          {links.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleClick(link.id)}
                className={`relative px-4 py-2 font-semibold rounded-full transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-green-400 via-teal-400 to-cyan-400 text-white shadow-[0_0_15px_rgba(72,255,160,0.8)] scale-105"
                    : "text-white hover:text-green-300 hover:scale-105"
                }`}
              >
                {link.name}
              </button>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-white">
          {open ? <FaTimes className="w-6 h-6" /> : <FaBars className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-500 overflow-hidden ${
          open ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        } bg-gradient-to-b from-emerald-900 via-green-900 to-cyan-900 p-4 rounded-xl mt-2`}
      >
        {links.map((link) => (
          <button
            key={link.id}
            onClick={() => handleClick(link.id)}
            className={`block w-full text-left py-2 px-3 font-medium rounded-md text-white transition-all duration-300 ${
              activeSection === link.id
                ? "bg-gradient-to-r from-green-400 via-teal-400 to-cyan-400 text-black"
                : "hover:bg-green-700/50"
            }`}
          >
            {link.name}
          </button>
        ))}
      </div>

      {/* Animations */}
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 10s linear infinite;
        }

        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          display: inline-block;
          animation: marquee 18s linear infinite;
        }
      `}</style>
    </nav>
  );
}
     

