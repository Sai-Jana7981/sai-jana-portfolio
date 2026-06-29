"use client";

import { motion } from "framer-motion";

const education = [
  {
    degree: "B.Tech in Information Technology",
    institute: "Aditya Institute of Technology and Management, Tekkali",
    duration: "2021 - 2025",
    score: "CGPA: 9.4",
  },
  {
    degree: "Intermediate (MPC)",
    institute: "A.P. Model School, Kurupam",
    duration: "2019 - 2021",
    score: "970 / 1000",
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="min-h-screen bg-[#0f0f0f] text-white py-24 px-8"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-4">
          My <span className="text-purple-500">Education</span>
        </h2>

        <p className="text-gray-400 text-center mb-16">
          My academic journey and achievements.
        </p>

        <div className="space-y-8 max-w-5xl mx-auto">
          {education.map((item, index) => (
            <motion.div
  key={item.degree}
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  whileHover={{
    y: -10,
    scale: 1.02,
  }}
  transition={{
    delay: index * 0.2,
    duration: 0.3,
  }}
  className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-purple-500 hover:shadow-xl hover:shadow-purple-500/20"
>
              <h3 className="text-2xl font-bold">
                {item.degree}
              </h3>

              <p className="text-cyan-400 mt-2">
                {item.institute}
              </p>

              <div className="flex flex-col md:flex-row md:justify-between mt-4 text-gray-400">
                <span>{item.duration}</span>
                <span className="font-semibold text-green-400">
                  {item.score}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}