import { useState } from "react";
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

  return (
    <nav className="fixed top-0 left-0 w-full z-50 py-4 px-6 sm:px-12 bg-gradient-to-r from-indigo-900 via-blue-900 to-teal-900 shadow-2xl">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo + Marquee */}
        <div className="flex items-center gap-4 overflow-hidden whitespace-nowrap">
          <FaMosque className="w-7 h-7 text-yellow-400 drop-shadow-md" />
          <span className="font-extrabold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-blue-400 to-teal-400 drop-shadow-lg animate-marquee">
            ✨ মাদরাসাতুস সুন্নাহ ✨
          </span>
          <FaStar className="text-yellow-400 animate-spin-slow" />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          {links.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`relative px-4 py-2 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                  isActive
                    ? "bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 shadow-[0_0_14px_rgba(255,255,255,0.7)]"
                    : ""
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
        className={`md:hidden mt-4 transition-all duration-500 overflow-hidden ${
          open ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        } bg-gradient-to-r from-indigo-800 via-blue-800 to-teal-800 p-4`}
      >
        {links.map((link) => (
          <button
            key={link.id}
            onClick={() => scrollTo(link.id)}
            className="block w-full text-left py-2 text-white font-medium hover:scale-105 hover:shadow-lg transition-transform mb-2"
          >
            {link.name}
          </button>
        ))}
      </div>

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
          animation: marquee 15s linear infinite;
        }
      `}</style>
    </nav>
  );
}

