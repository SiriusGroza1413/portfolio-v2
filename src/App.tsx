/// <reference types="vite-plugin-svgr/client" />
import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";
import Navbar from './components/navbar';
import About from './sections/about';
import Home from './sections/home';
import Projects from './sections/projects';
import Technologies from "./sections/technologies";

function App() {
  const [showArrow, setShowArrow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowArrow(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    const homeSection = document.getElementById("home");
    if (homeSection) {
      homeSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="font-sans bg-gray-900 text-white">
      <Navbar />
      <main>
        <Home />
        <About />
        <Technologies />
        <Projects />
      </main>
      {/* Flecha flotante */}
      {showArrow && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-[999] bg-cyan-500 hover:bg-cyan-400 text-white p-3 rounded-full shadow-lg transition-all duration-300"
          aria-label="Volver arriba"
        >
          <FaArrowUp size={22} />
        </button>
      )}
    </div>
  );
}

export default App;
