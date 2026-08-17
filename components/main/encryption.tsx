"use client";

import { motion } from "framer-motion";
import { useState } from "react";

import { slideInFromTop, slideInFromLeft, slideInFromRight } from "@/lib/motion";

export const Encryption = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;

    const mailtoLink = `mailto:hs73329@gmail.com?subject=${encodeURIComponent(
      subject || `Message from ${name}`
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    )}`;

    window.location.href = mailtoLink;
    setStatus("sent");

    setTimeout(() => {
      setStatus("idle");
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 3000);
  };

  return (
    <div
      id="contact"
      className="flex flex-col relative items-center justify-center min-h-screen w-full h-full py-20"
    >
      {/* Title */}
      <div className="absolute w-auto h-auto top-0 z-[5] pt-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={slideInFromTop}
          className="text-[40px] font-medium text-center text-gray-200"
        >
          Contact{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
            Me
          </span>
        </motion.div>
      </div>

      {/* Contact Form */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={slideInFromLeft(0.4)}
        className="relative z-[30] w-full max-w-xl px-6 mt-20 pointer-events-auto"
      >
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 bg-[#0a0a1a]/70 backdrop-blur-md border border-[#7042F88B] rounded-2xl p-8 shadow-[0_0_40px_rgba(112,66,248,0.15)]"
        >
          {/* Name */}
          <div className="flex flex-col gap-1">
            <label className="text-gray-400 text-sm font-medium">Name</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Your full name"
              className="bg-[#0d0d2b] border border-[#7042F855] rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#7042F8] transition-colors"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1">
            <label className="text-gray-400 text-sm font-medium">Email</label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              className="bg-[#0d0d2b] border border-[#7042F855] rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#7042F8] transition-colors"
            />
          </div>

          {/* Subject */}
          <div className="flex flex-col gap-1">
            <label className="text-gray-400 text-sm font-medium">Subject</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="What is this about?"
              className="bg-[#0d0d2b] border border-[#7042F855] rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#7042F8] transition-colors"
            />
          </div>

          {/* Message */}
          <div className="flex flex-col gap-1">
            <label className="text-gray-400 text-sm font-medium">Message</label>
            <textarea
              name="message"
              required
              value={formData.message}
              onChange={handleChange}
              rows={5}
              placeholder="Write your message here..."
              className="bg-[#0d0d2b] border border-[#7042F855] rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#7042F8] transition-colors resize-none"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={status === "sending" || status === "sent"}
            className="mt-2 py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 transition-all duration-300 shadow-[0_0_20px_rgba(112,66,248,0.4)] hover:shadow-[0_0_30px_rgba(112,66,248,0.6)] disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {status === "sent" ? "✓ Message Sent!" : "Send Message"}
          </button>
        </form>

        {/* Direct email hint */}
        <motion.p
          variants={slideInFromRight(0.6)}
          className="text-center text-gray-500 text-sm mt-4"
        >
          Or reach me directly at{" "}
          <a
            href="mailto:hs73329@gmail.com"
            className="text-[#b49bff] hover:underline"
          >
            hs73329@gmail.com
          </a>
        </motion.p>
      </motion.div>

      {/* Animated background video */}
      <div className="w-full flex items-start justify-center absolute inset-0 -z-10 pointer-events-none">
        <video
          loop
          muted
          autoPlay
          playsInline
          preload="false"
          className="w-full h-full object-cover opacity-40 pointer-events-none"
        >
          <source src="/videos/encryption-bg.webm" type="video/webm" />
        </video>
      </div>
    </div>
  );
};
