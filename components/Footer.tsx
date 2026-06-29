import { FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-white py-8 border-t border-zinc-800">
      <div className="max-w-6xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between">

        <h2 className="text-xl font-bold text-cyan-400">
          {"Sai Jana"}
        </h2>

        <div className="flex gap-6 text-xl my-4 md:my-0">
          <FaGithub className="hover:text-cyan-400 cursor-pointer transition" />
          <FaLinkedin className="hover:text-cyan-400 cursor-pointer transition" />
        </div>

        <p className="text-gray-400 text-sm flex items-center gap-2">
          Built with <FaHeart className="text-red-500" />
          using Next.js & Tailwind CSS
        </p>

      </div>
    </footer>
  );
}