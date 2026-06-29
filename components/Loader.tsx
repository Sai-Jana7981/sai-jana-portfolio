"use client";

import { motion } from "framer-motion";

export default function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center"
    >
      <motion.h1
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-6xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent"
      >
        Sai Jana
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-4 text-gray-400 text-xl"
      >
        Full Stack Java Developer
      </motion.p>

      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 250 }}
        transition={{ duration: 1.8 }}
        className="h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mt-10"
      />
    </motion.div>
  );
}