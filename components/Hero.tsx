"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import Particles from "./Particles";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-black text-white px-6 overflow-hidden">
    {/* Particles */}
  <Particles />
    {/* Cyan Glow */}
    <div className="absolute top-40 left-1/3 w-[500px] h-[500px] bg-cyan-500/25 rounded-full blur-[150px]" />

    {/* Purple Glow */}
    <div className="absolute bottom-20 right-1/3 w-[500px] h-[500px] bg-purple-500/25 rounded-full blur-[150px]" />  
        <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center max-w-4xl"
      >
        <p className="text-cyan-400 text-lg mb-4">
          👋 Hello, I'm
        </p>

        <h1 className="text-6xl md:text-7xl font-bold mb-6">
          Sai <span className="text-purple-500">Jana</span>
        </h1>

        <div className="text-2xl md:text-3xl text-gray-300 mb-8 h-12">
          <TypeAnimation
            sequence={[
              "Full Stack Developer",
              2000,
              "Java Developer",
              2000,
              "Spring Boot Engineer",
              2000,
              "React Enthusiast",
              2000,
            ]}
            speed={50}
            repeat={Infinity}
          />
        </div>

        <p className="text-gray-400 text-lg leading-8 max-w-2xl mx-auto">
          Passionate about building scalable applications using Java,
          Spring Boot, React, and modern web technologies.
          I love solving problems and creating beautiful user experiences.
        </p>

        <div className="mt-10 flex flex-col md:flex-row justify-center gap-4">
          <a
  href="#contact"
  className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-full font-semibold transition inline-block"
>
  Hire Me
</a>

          <a href="/resume/Sai_Jana_Resume.pdf" download className="border border-purple-500 hover:bg-purple-500 px-8 py-4 rounded-full font-semibold transition">
            Download Resume</a>
        </div>
      </motion.div>
    </section>
  );
}