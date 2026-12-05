
"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Instagram,
  Mail,
  Send,
  MapPin,
  Phone,
  ArrowUpRight,
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);

  const socialLinks = [
    {
      name: "GitHub",
      link: "https://github.com/jadhavbhakti1512",
      Icon: Github,
    },
    {
      name: "LinkedIn",
      link: "https://www.linkedin.com/in/bhakti-jadhav-88167920b/",
      Icon: Linkedin,
    },
    {
      name: "Instagram",
      link: "https://www.instagram.com/art.ofwork/",
      Icon: Instagram,
    },
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isSending) return;

    setIsSending(true);
    setStatus("Sending...");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("Message sent successfully!");
        setFormData({
          name: "",
          email: "",
          message: "",
        });
      } else {
        setStatus("Failed to send. Please try again.");
      }
    } catch {
      setStatus("Something went wrong. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.03] px-4 py-3 text-sm text-gray-900 dark:text-white placeholder-gray-400 outline-none transition-all focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10 disabled:opacity-60";

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gray-50 px-5 py-16 dark:bg-[#080f1c] sm:px-8 sm:py-20"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-teal-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center sm:mb-12"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[4px] text-teal-500">
            Get In Touch
          </p>

          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">
            Let's{" "}
            <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Connect
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-md text-sm text-gray-500 dark:text-gray-400">
            Have an idea or opportunity? Let's talk.
          </p>

          <div className="mx-auto mt-5 h-1 w-14 rounded-full bg-gradient-to-r from-teal-400 to-cyan-500" />
        </motion.div>

        {/* Main Layout */}
        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Availability */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-500/20 bg-teal-500/10 px-3 py-1.5 text-xs font-medium text-teal-600 dark:text-teal-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-teal-500" />
              Open to Opportunities
            </div>

            <h3 className="text-3xl font-bold leading-tight text-gray-900 dark:text-white sm:text-4xl">
              Let's Build
              <br />
              Something{" "}
              <span className="bg-gradient-to-r from-teal-400 to-cyan-500 bg-clip-text text-transparent">
                Great.
              </span>
            </h3>

            <p className="mt-4 max-w-sm text-sm leading-6 text-gray-600 dark:text-gray-400">
              I'm always open to new opportunities, collaborations and
              meaningful connections.
            </p>

            {/* Email, Phone & Location */}
            <div className="mt-7 space-y-3">

              {/* Email */}
              <a
                href="mailto:jadhavbhakti1512@gmail.com"
                className="group flex w-fit items-center gap-3 text-sm text-gray-600 transition-colors hover:text-teal-500 dark:text-gray-400 dark:hover:text-teal-400"
              >
                <Mail
                  size={17}
                  className="shrink-0 text-teal-500"
                />
                <span>jadhavbhakti1512@gmail.com</span>
                <ArrowUpRight
                  size={14}
                  className="opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                />
              </a>

              {/* Phone */}
              <a
                href="tel:+918805854457"
                className="flex w-fit items-center gap-3 text-sm text-gray-600 transition-colors hover:text-teal-500 dark:text-gray-400 dark:hover:text-teal-400"
              >
                <Phone
                  size={17}
                  className="shrink-0 text-teal-500"
                />
                <span>+91 8805854457</span>
              </a>

              {/* Location */}
              <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                <MapPin
                  size={17}
                  className="shrink-0 text-teal-500"
                />
                <span>Pune, Maharashtra, India</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-7">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Find me on
              </p>

              <div className="flex gap-3">
                {socialLinks.map(({ name, link, Icon }, index) => (
                  <motion.a
                    key={name}
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -4 }}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 transition-all hover:border-teal-500/50 hover:bg-teal-500/10 hover:text-teal-500 dark:border-white/10 dark:bg-white/[0.03] dark:text-gray-300"
                  >
                    <Icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-1 rounded-[26px] bg-gradient-to-br from-teal-500/20 to-cyan-500/20 blur-xl" />

            <div className="relative rounded-2xl border border-gray-200 bg-white p-5 shadow-xl shadow-gray-200/30 dark:border-white/10 dark:bg-[#101b2d] dark:shadow-black/20 sm:rounded-3xl sm:p-7">

              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  Send a Message
                </h3>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  I'll get back to you as soon as possible.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">

                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-gray-600 dark:text-gray-300"
                  >
                    Your Name
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    disabled={isSending}
                    className={inputClass}
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-gray-600 dark:text-gray-300"
                  >
                    Email Address
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    disabled={isSending}
                    className={inputClass}
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-gray-600 dark:text-gray-300"
                  >
                    Message
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Write your message..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    disabled={isSending}
                    rows={4}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: isSending ? 1 : 1.01 }}
                  whileTap={{ scale: isSending ? 1 : 0.98 }}
                  type="submit"
                  disabled={isSending}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-500/20 transition-all hover:shadow-teal-500/30 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSending ? "Sending..." : "Send Message"}
                  <Send size={16} />
                </motion.button>

                {/* Form Status */}
                {status && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    role="status"
                    aria-live="polite"
                    className={`text-center text-xs font-medium ${
                      status.includes("successfully")
                        ? "text-green-500"
                        : status.includes("Sending")
                        ? "text-teal-500"
                        : "text-red-500"
                    }`}
                  >
                    {status}
                  </motion.p>
                )}
              </form>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <div className="mt-12 border-t border-gray-200 pt-5 text-center dark:border-white/10">
          <p className="text-xs text-gray-500 dark:text-gray-500">
            Designed & Built with{" "}
            <span className="font-semibold text-teal-500">Passion</span>{" "}
            by Bhakti Jadhav
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
