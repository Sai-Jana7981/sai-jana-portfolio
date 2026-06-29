"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    role: "Associate Software Engineer",
    company: "Pennant Technologies",
    duration: "Jan 2025 - Apr 2026",
    description:
      "Developed and maintained enterprise web applications using Java, Spring Boot, JSP, Servlets, HTML, CSS, JavaScript, and Bootstrap. Worked in Agile teams and improved application performance.",
  },

  {
    role: "Web Development Intern",
    company: "Vertebrate IT and Business Solutions",
    duration: "Jul 2024 - Dec 2024",
    description:
      "Built responsive web applications, collaborated with developers, optimized websites, and gained practical experience in both frontend and backend technologies.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="min-h-screen bg-[#0a0a0a] text-white py-24 px-8"
    >
      <div className="max-w-5xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-4">
          My <span className="text-purple-500">Experience</span>
        </h2>

        <p className="text-gray-400 text-center mb-16">
          My professional journey and growth as a developer.
        </p>

        <div className="relative border-l-2 border-cyan-500 ml-6">

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="mb-16 ml-10 relative"
            >

              {/* Timeline Dot */}
              <div className="absolute -left-[49px] top-2 w-6 h-6 bg-cyan-500 rounded-full border-4 border-black"></div>

              <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800 hover:border-cyan-500 transition">

                <span className="text-cyan-400 text-sm">
                  {exp.duration}
                </span>

                <h3 className="text-2xl font-bold mt-2">
                  {exp.role}
                </h3>

                <h4 className="text-purple-400 mt-1">
                  {exp.company}
                </h4>

                <p className="text-gray-400 mt-4 leading-7">
                  {exp.description}
                </p>

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}