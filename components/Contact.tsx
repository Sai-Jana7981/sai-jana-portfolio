"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    try {
        console.log(
      "Service ID:",
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
    );

    console.log(
      "Template ID:",
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
    );

    console.log(
      "Public Key:",
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
    );
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );

      setStatus("Message sent successfully! 🚀");

      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (error: any) {
  console.log("FULL ERROR:", error);

  if (error?.text) {
    console.log("TEXT:", error.text);
  }

  if (error?.message) {
    console.log("MESSAGE:", error.message);
  }

  setStatus(
    error?.text ||
    error?.message ||
    "Failed to send message ❌"
  );
}

    setLoading(false);
  };

  return (
    <section
      id="contact"
      className="min-h-screen bg-[#0a0a0a] text-white py-24 px-8"
    >
      <div className="max-w-3xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-4">
          Get In <span className="text-cyan-400">Touch</span>
        </h2>

        <p className="text-gray-400 text-center mb-12">
          Have an opportunity or project in mind? Let's connect!
        </p>

        <motion.form
          onSubmit={sendEmail}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full bg-zinc-900 p-4 rounded-2xl border border-zinc-800 focus:border-cyan-500 outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full bg-zinc-900 p-4 rounded-2xl border border-zinc-800 focus:border-cyan-500 outline-none"
          />

          <textarea
            name="message"
            rows={6}
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            required
            className="w-full bg-zinc-900 p-4 rounded-2xl border border-zinc-800 focus:border-cyan-500 outline-none"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-cyan-500 hover:bg-cyan-600 py-4 rounded-2xl font-semibold transition"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

          {status && (
            <p className="text-center text-green-400 mt-4">
              {status}
            </p>
          )}

        </motion.form>

      </div>
    </section>
  );
}