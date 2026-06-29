"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-[#0a0a0a] text-white py-24 px-8"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

       {/* Left Side - Image */}
        <div className="flex justify-center">
            <motion.div
                whileHover={{
                    scale: 1.05,
                }}
                animate={{
                      y: [0, -15, 0],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    }}
                className="w-80 h-80 rounded-3xl overflow-hidden
               border-2 border-cyan-500
               shadow-2xl shadow-cyan-500/20"
            >
        <Image
            src="/images/profile.jpg"
            alt="Sai Jana"
            width={400}
            height={400}
            className="w-full h-full object-cover"
        />
        </motion.div>
        </div>

        {/* Right Side - Content */}
        <div>
          <p className="text-cyan-400 mb-3 text-lg">About Me</p>

          <h2 className="text-5xl font-bold mb-8">
            Turning ideas into
            <span className="text-purple-500"> scalable solutions.</span>
          </h2>

          <p className="text-gray-400 leading-8 text-lg mb-8">
            I'm Sai Jana, a Full Stack Java Developer with experience in
            Java, Spring Boot, React, JavaScript, PostgreSQL, and modern web
            technologies.

            I enjoy building high-quality applications, solving challenging
            problems, and continuously learning new technologies.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6">

  <motion.div
    whileHover={{ y: -10, scale: 1.05 }}
    transition={{ duration: 0.2 }}
    className="bg-zinc-900 p-6 rounded-2xl text-center border border-transparent hover:border-cyan-500"
  >
    <h3 className="text-3xl font-bold text-cyan-400">9.4</h3>
    <p className="text-gray-400 mt-2">CGPA</p>
  </motion.div>

  <motion.div
    whileHover={{ y: -10, scale: 1.05 }}
    transition={{ duration: 0.2 }}
    className="bg-zinc-900 p-6 rounded-2xl text-center border border-transparent hover:border-purple-500"
  >
    <h3 className="text-3xl font-bold text-purple-400">1+</h3>
    <p className="text-gray-400 mt-2">Years Exp.</p>
  </motion.div>

  <motion.div
    whileHover={{ y: -10, scale: 1.05 }}
    transition={{ duration: 0.2 }}
    className="bg-zinc-900 p-6 rounded-2xl text-center border border-transparent hover:border-green-500"
  >
    <h3 className="text-3xl font-bold text-green-400">5+</h3>
    <p className="text-gray-400 mt-2">Projects</p>
  </motion.div>

</div>
        </div>
      </div>
    </section>
  );
}