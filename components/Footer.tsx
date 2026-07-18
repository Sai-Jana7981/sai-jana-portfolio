import { FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 text-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-8">

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Logo */}
          <h2 className="text-2xl font-bold text-cyan-400 text-center md:text-left">
            Sai Jana
          </h2>

          {/* Social Icons */}
          <div className="flex items-center gap-5 text-2xl">
            <a
              href="https://github.com/Sai-Jana7981"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition duration-300 hover:scale-110"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/saijana/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition duration-300 hover:scale-110"
            >
              <FaLinkedin />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-gray-400 text-sm flex flex-wrap justify-center md:justify-end items-center gap-2 text-center">
            Built with
            <FaHeart className="text-red-500 animate-pulse" />
            using Next.js & Tailwind CSS
          </p>

        </div>

      </div>
    </footer>
  );
}