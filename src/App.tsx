import { useState, useEffect } from "react";
import { Container } from "./component/Container";
import { EventsSection } from "./component/EventsSection";
import { Contact } from "./component/Contact";

import Hero from "./Hero";
import { Navbar } from "./component/Navbar";

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const toggleDark = () => setIsDark(prev => !prev);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const handleScroll = () => {
      for (const sec of ["home", "about", "events", "contact"]) {
        const el = document.getElementById(sec);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 80 && rect.bottom >= 80) {
            setActiveSection(sec);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`${isDark ? "dark bg-slate-900" : "bg-gray-50"} min-h-screen transition-colors`}>
      {/* Navbar */}
      <Navbar activeSection={activeSection} scrollTo={scrollTo} />

      {/* Hero */}
      <Hero isDark={isDark} toggle={toggleDark} />

      {/* Main Content */}
      <Container>
        <EventsSection />
        <Contact />
      </Container>
    </div>
  );
}









