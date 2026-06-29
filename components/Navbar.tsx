"use client";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaBars,
  FaTimes,
} from "react-icons/fa";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  useEffect(() => {
  const sections = document.querySelectorAll("section[id]");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    },
    {
      threshold: 0.5,
    }
  );

  sections.forEach((section) => observer.observe(section));

  return () => observer.disconnect();
}, []);
    return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/30 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          {"Sai Jana "}
        </h1>

        {/* Menu */}
        <ul className="hidden md:flex gap-8 text-gray-300">
          <li><a
    href="#about"
    className={`transition ${
      activeSection === "about"
        ? "text-cyan-400"
        : "hover:text-cyan-400"
    }`}
  >
    About
  </a></li>
          <li><a href="#skills" className={`transition ${
      activeSection === "skills"
        ? "text-cyan-400"
        : "hover:text-cyan-400"
    }`}
  >Skills</a></li>
          <li><a href="#experience" className={`transition ${
      activeSection === "experience"
        ? "text-cyan-400"
        : "hover:text-cyan-400"
    }`}
  >Experience</a></li>
          <li><a href="#projects" className={`transition ${
      activeSection === "projects"
        ? "text-cyan-400"
        : "hover:text-cyan-400"
    }`}
  >Projects</a></li>
          <li><a href="#education" className={`transition ${
      activeSection === "education"
        ? "text-cyan-400"
        : "hover:text-cyan-400"
    }`}
  >Education</a></li>
          <li><a href="#contact" className={`transition ${
      activeSection === "contact"
        ? "text-cyan-400"
        : "hover:text-cyan-400"
    }`}
  >Contact</a></li>
        </ul>

        {/* Desktop Social Icons */}
        <div className="hidden md:flex gap-4 text-xl">
           <a
  href="https://github.com/Sai-Jana7981"
  target="_blank"
  rel="noopener noreferrer"
>
                <FaGithub className="hover:text-cyan-400 transition" />
            </a>

            <a href="https://www.linkedin.com/in/saijana/" target="_blank" rel="noopener noreferrer">
                <FaLinkedin className="hover:text-cyan-400 transition" />
            </a>

            <a href="mailto:saijana398@gmail.com" >
                <FaEnvelope className="hover:text-cyan-400 transition" />
            </a>

        </div>
        {/* Mobile Menu Button */}
            <button className="md:hidden text-2xl" onClick={() => setMenuOpen(!menuOpen)}>
                {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-zinc-900 px-8 py-6 space-y-4 text-center">
        <a href="#about" className="block hover:text-cyan-400 transition"
  onClick={() => setMenuOpen(false)}>About</a>
        <a href="#skills" className="block hover:text-cyan-400 transition"
  onClick={() => setMenuOpen(false)}>Skills</a>
        <a href="#experience" className="block hover:text-cyan-400 transition"
  onClick={() => setMenuOpen(false)}>Experience</a>
        <a href="#projects" className="block hover:text-cyan-400 transition"
  onClick={() => setMenuOpen(false)}>Projects</a>
        <a href="#education" className="block hover:text-cyan-400 transition"
  onClick={() => setMenuOpen(false)}>Education</a>
        <a href="#contact" className="block hover:text-cyan-400 transition"
  onClick={() => setMenuOpen(false)}>Contact</a>
        </div>
        )}
    </nav>
  );
}