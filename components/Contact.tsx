"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-black text-white py-24 px-8"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-4">
          Get In <span className="text-cyan-400">Touch</span>
        </h2>

        <p className="text-gray-400 text-center mb-16">
          Let's connect and build something amazing together.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10"
        >

          <div className="grid md:grid-cols-2 gap-10">

            {/* Left Side */}
            <div>
              <h3 className="text-3xl font-bold mb-6">
                Contact Information
              </h3>

              <div className="space-y-6">

                <div className="flex items-center gap-4">
                  <FaEnvelope className="text-cyan-400 text-2xl" />
                  <span>saijana398@gmail.com</span>
                </div>

                <div className="flex items-center gap-4">
                  <FaLinkedin className="text-cyan-400 text-2xl" />
                  <span>linkedin.com/in/sai-jana</span>
                </div>

                <div className="flex items-center gap-4">
                  <FaGithub className="text-cyan-400 text-2xl" />
                  <span>github.com/sai-jana</span>
                </div>

              </div>
            </div>

            {/* Right Side */}
            <form className="space-y-6">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-4 rounded-xl bg-zinc-800 outline-none border border-zinc-700 focus:border-cyan-400"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-4 rounded-xl bg-zinc-800 outline-none border border-zinc-700 focus:border-cyan-400"
              />

              <textarea
                rows={5}
                placeholder="Your Message"
                className="w-full p-4 rounded-xl bg-zinc-800 outline-none border border-zinc-700 focus:border-cyan-400"
              />

              <button
                type="submit"
                className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-xl font-semibold transition"
              >
                Send Message
              </button>

            </form>

          </div>
        </motion.div>
      </div>
    </section>
  );
}