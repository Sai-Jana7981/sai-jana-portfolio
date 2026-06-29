"use client";

import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Personal Finance Tracker",
    tech: "Java, Spring Boot, PostgreSQL, REST API",
    description:
      "A full-stack application to manage income, expenses, savings, and financial reports with category-wise tracking.",
    github: "#",
    demo: "#",
  },

  {
    title: "Chain of Trust",
    tech: "Blockchain, Solidity, Ethereum, JavaScript",
    description:
      "A blockchain-based solution for brand protection and counterfeit product identification using smart contracts.",
    github: "#",
    demo: "#",
  },

  {
    title: "Sai_Jana Portfolio",
    tech: "Next.js, Tailwind CSS, Framer Motion",
    description:
      "A modern portfolio website with animations, responsive design, and interactive sections.",
    github: "#",
    demo: "#",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen bg-black text-white py-24 px-8"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-4">
          My <span className="text-cyan-400">Projects</span>
        </h2>

        <p className="text-gray-400 text-center mb-16">
          A few projects that showcase my skills and experience.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{
                y: -10,
              }}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-cyan-500 transition"
            >

              <h3 className="text-2xl font-bold mb-4">
                {project.title}
              </h3>

              <p className="text-cyan-400 text-sm mb-4">
                {project.tech}
              </p>

              <p className="text-gray-400 leading-7 mb-8">
                {project.description}
              </p>

              <div className="flex gap-4">

                <a
                  href={project.github}
                  className="flex items-center gap-2 bg-zinc-800 px-4 py-3 rounded-xl hover:bg-zinc-700 transition"
                >
                  <FaGithub />
                  GitHub
                </a>

                <a
                  href={project.demo}
                  className="flex items-center gap-2 bg-cyan-500 px-4 py-3 rounded-xl hover:bg-cyan-600 transition"
                >
                  <FaExternalLinkAlt />
                  Live
                </a>

              </div>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}