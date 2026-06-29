"use client";

import { motion } from "framer-motion";

const particles = Array.from({ length: 20 }, (_, i) => ({
  x: (i * 80) % 1400,
  y: 50 + ((i * 120) % 700),
  duration: 3 + (i % 5),
}));

export default function Particles() {
  return (
    <>
      {particles.map((particle, index) => (
        <motion.div
          key={index}
          className="absolute w-2 h-2 bg-cyan-400 rounded-full opacity-70"
          initial={{
            x: particle.x,
            y: particle.y,
          }}
          animate={{
            y: [particle.y, particle.y - 80, particle.y],
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </>
  );
}