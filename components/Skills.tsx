"use client";

import { motion } from "framer-motion";
import {
  FaJava,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGitAlt,
  FaDocker,
} from "react-icons/fa";
import { SiSpringboot, SiPostgresql, SiTailwindcss } from "react-icons/si";

const skills = [
  { name: "Java", icon: <FaJava size={40} /> },
  { name: "Spring Boot", icon: <SiSpringboot size={40} /> },
  { name: "React", icon: <FaReact size={40} /> },
  { name: "JavaScript", icon: <FaJs size={40} /> },
  { name: "PostgreSQL", icon: <SiPostgresql size={40} /> },
  { name: "Docker", icon: <FaDocker size={40} /> },
  { name: "Git", icon: <FaGitAlt size={40} /> },
  { name: "HTML5", icon: <FaHtml5 size={40} /> },
  { name: "CSS3", icon: <FaCss3Alt size={40} /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss size={40} /> },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="min-h-screen bg-black text-white py-24 px-8"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-4">
          My <span className="text-cyan-400">Skills</span>
        </h2>

        <p className="text-gray-400 text-center mb-16">
          Technologies I use to build scalable and modern applications.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              whileHover={{
                scale: 1.08,
                rotate: 2,
              }}
              className="bg-zinc-900 rounded-3xl p-8 flex flex-col items-center justify-center gap-4 border border-zinc-800 hover:border-cyan-500 cursor-pointer transition"
            >
              <div className="text-cyan-400">{skill.icon}</div>

              <h3 className="font-semibold">{skill.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}