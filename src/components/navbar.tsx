import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { FaLinkedinIn } from "react-icons/fa"
import { FaGithub } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";


const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 2);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`w-full fixed top-0 left-0 z-50 transition-colors duration-300 h-16 ${scrolled ? "backdrop-blur-2xl" : "bg-transparent"
        } text-white`}
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center h-fulls">
        <ul className="flex gap-6 text-md">
          <li><a href="#home" className="hover:text-cyan-400 font-outfit">Home</a></li>
          <li><a href="#about" className="hover:text-cyan-400 font-outfit">About Me</a></li>
          <li><a href="#technologies" className="hover:text-cyan-400 font-outfit">Stack</a></li>
          <li><a href="#projects" className="hover:text-cyan-400 font-outfit">Projects</a></li>
        </ul>
        <div className="flex gap-4">
          <a href="https://www.linkedin.com/in/tu-perfil" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#0077B5]">
            <button className="relative flex items-center border border-white rounded-full p-2 overflow-hidden group">
              <span className="absolute inset-0 rounded-full bg-[#0076b55e] scale-0 group-hover:scale-100 transition-transform duration-300 origin-center z-0"></span>
              <FaLinkedinIn size={24} className="relative z-10" />
            </button>
          </a>
          <a href="https://www.github.com/tu-perfil" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#4064c0]">
            <button className="relative flex items-center border border-white rounded-full p-2 overflow-hidden group">
              <span className="absolute inset-0 rounded-full bg-[#4064c064] scale-0 group-hover:scale-100 transition-transform duration-300 origin-center z-0"></span>
              <FaGithub size={24} className="relative z-10" />
            </button>
          </a>
          <a href="https://www.instagram.com/tu-perfil" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#E1306C]">
            <button className="relative flex items-center border border-white rounded-full p-2 overflow-hidden group">
              <span className="absolute inset-0 rounded-full bg-[#e1306b47] scale-0 group-hover:scale-100 transition-transform duration-300 origin-center z-0"></span>
              <FaInstagram size={24} className="relative z-10" />
            </button>
          </a>
          <button className="relative flex items-center border border-white py-2 px-4 text-sm overflow-hidden font-poppins
  transition-colors duration-300
  before:content-[''] before:absolute before:left-0 before:top-0 before:h-full before:w-0
  before:bg-white before:transition-all before:duration-300
  hover:before:w-full hover:text-gray-900"
          >
            <span className="relative z-10">Connect with me!</span>
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar
