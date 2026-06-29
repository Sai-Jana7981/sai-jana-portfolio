"use client";

import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/30 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          {"Sai Jana "}
        </h1>

        {/* Menu */}
        <ul className="hidden md:flex gap-8 text-gray-300">
          <li><a href="#about" className="hover:text-cyan-400 transition">About</a></li>
          <li><a href="#skills" className="hover:text-cyan-400 transition">Skills</a></li>
          <li><a href="#experience" className="hover:text-cyan-400 transition">Experience</a></li>
          <li><a href="#projects" className="hover:text-cyan-400 transition">Projects</a></li>
          <li><a href="#education" className="hover:text-cyan-400 transition">Education</a></li>
          <li><a href="#contact" className="hover:text-cyan-400 transition">Contact</a></li>
        </ul>

        {/* Social Icons */}
        <div className="flex gap-4 text-xl">
            <a href="https://github.com/Sai-Jana7981" target="_blank">
                <FaGithub className="hover:text-cyan-400 transition" />
            </a>

            <a href="https://www.linkedin.com/in/saijana/" target="_blank">
                <FaLinkedin className="hover:text-cyan-400 transition" />
            </a>

            <a href="mailto:saijana398@gmail.com">
                <FaEnvelope className="hover:text-cyan-400 transition" />
            </a>

        </div>
      </div>
    </nav>
  );
}