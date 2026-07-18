"use client";

import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import Image from "next/image";

const projects = [
  {
    title: "Personal Finance Tracker",
    image: "/projects/finance.png",
    tech: ["Java", "Spring Boot", "PostgreSQL"],
    description:
      "A full-stack application to manage income, expenses, and savings.",
   github: "https://github.com/Sai-Jana7981",
demo: "https://finance-tracker-frontend-ruby.vercel.app",
  },

  {
    title: "Chain of Trust",
    image: "/projects/blockchain.png",
    tech: ["Solidity", "Ethereum", "JavaScript"],
    description:
      "A blockchain solution for counterfeit product identification.",
    github: "https://github.com/Sai-Jana7981",
demo: "",
  },

  {
  title: "Sai Jana Portfolio",
  image: "/projects/portfolio.png",
  tech: ["Next.js", "Tailwind", "Framer Motion"],
  description:
    "My personal portfolio with animations and responsive design.",
  github: "https://github.com/Sai-Jana7981/sai-jana-portfolio",
  demo: "https://sai-jana-portfolio.vercel.app",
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
             transition={{
  duration: 0.6,
  delay: index * 0.2,
}}
              whileHover={{
  y: -12,
  scale: 1.02,
}}
              className="
  bg-zinc-900
  border border-zinc-800
  rounded-3xl
  overflow-hidden
  p-8
  hover:border-cyan-500
  hover:shadow-2xl
  hover:shadow-cyan-500/20
  transition-all duration-500
"
            >
            <div className="relative h-48 mb-6 overflow-hidden rounded-2xl">
  <Image
    src={project.image}
    alt={project.title}
    fill
    sizes="(max-width: 768px) 100vw,
           (max-width: 1024px) 50vw,
           33vw"
    className="object-cover transition duration-500 hover:scale-110"
  />
</div>
              <h3 className="text-2xl font-bold mb-4">
                {project.title}
              </h3>

              <div className="flex flex-wrap gap-2 mb-4">
  {project.tech.map((item) => (
    <span
      key={item}
      className="px-3 py-1 text-sm bg-cyan-500/20 text-cyan-300 rounded-full"
    >
      {item}
    </span>
  ))}
</div>

              <p className="text-gray-400 leading-7 mb-8">
                {project.description}
              </p>

              <div className="flex gap-4">

                <a
  href={project.github}
  target="_blank"
  rel="noopener noreferrer"
className="flex items-center gap-2 bg-zinc-800 px-4 py-3 rounded-xl hover:bg-zinc-700 hover:scale-105 transition-all duration-300">
                  <FaGithub />
                  GitHub
                </a>
<a
  href={project.demo}
  target="_blank"
  rel="noopener noreferrer"
className="flex items-center gap-2 bg-cyan-500 px-4 py-3 rounded-xl hover:bg-cyan-600 hover:scale-105 transition-all duration-300">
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