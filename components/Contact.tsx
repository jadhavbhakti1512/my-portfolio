
"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Instagram,
  Mail,
  Send,
  MessageCircle,
  Sparkles,
  ArrowUpRight,
  MapPin,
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
      username: "Explore my projects",
      link: "https://github.com/",
      Icon: Github,
    },
    {
      name: "LinkedIn",
      username: "Let's connect professionally",
      link: "https://www.linkedin.com/in/bhakti-jadhav-88167920b/",
      Icon: Linkedin,
    },
    {
      name: "Instagram",
      username: "Connect with me",
      link: "https://www.instagram.com/",
      Icon: Instagram,
    },
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isSending) return;

    setIsSending(true);
    setStatus("Sending your message...");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("Message sent successfully! Thank you 😊");
        setFormData({
          name: "",
          email: "",
          message: "",
        });
      } else {
        setStatus("Failed to send message. Please try again.");
      }
    } catch (error) {
      setStatus("Something went wrong. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 px-6 overflow-hidden bg-gray-50 dark:bg-[#080f1c]"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-teal-500/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-500/10 blur-[120px] rounded-full" />

      {/* Floating Particles */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-teal-500/40"
          style={{
            left: `${(i * 19 + 5) % 100}%`,
            top: `${(i * 23 + 10) % 100}%`,
          }}
          animate={{
            y: [0, -25, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 4 + (i % 3),
            repeat: Infinity,
            delay: i * 0.3,
          }}
        />
      ))}

      <div className="relative max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex justify-center items-center gap-2 text-teal-500 mb-4">
            <Sparkles size={18} />
            <span className="uppercase tracking-[5px] text-sm font-semibold">
              Get In Touch
            </span>
            <Sparkles size={18} />
          </div>

          <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white">
            Let's{" "}
            <span className="bg-gradient-to-r from-teal-400 via-cyan-500 to-blue-500 bg-clip-text text-transparent">
              Connect
            </span>
          </h2>

          <p className="text-gray-500 dark:text-gray-400 mt-5 max-w-xl mx-auto leading-7">
            Have an exciting project, an opportunity, or just want
            to say hello? I'd love to hear from you!
          </p>

          <div className="w-20 h-1 bg-gradient-to-r from-teal-400 to-cyan-500 mx-auto mt-6 rounded-full" />
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal-500/30 bg-teal-500/10 text-teal-500 text-sm mb-7">
              <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
              Open to Opportunities
            </div>

            <h3 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white leading-tight mb-6">
              Let's Build
              <br />
              Something
              <br />
              <span className="bg-gradient-to-r from-teal-400 to-cyan-500 bg-clip-text text-transparent">
                Amazing Together.
              </span>
            </h3>

            <p className="text-gray-600 dark:text-gray-400 leading-8 mb-9 max-w-lg">
              I'm always excited to connect with new people,
              collaborate on interesting projects, and explore
              opportunities that help me grow as a Software Engineer.
              Feel free to reach out!
            </p>

            {/* Contact Details */}
            <div className="flex items-center gap-4 mb-8 p-4 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-white/[0.03]">
              <div className="w-12 h-12 rounded-xl bg-teal-500/10 flex items-center justify-center">
                <Mail className="text-teal-500" size={23} />
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Email Me</p>
                <p className="font-semibold text-gray-900 dark:text-white break-all">
                  jadhavbhakti1512@gmail.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 mb-10 p-4 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-white/[0.03]">
              <div className="w-12 h-12 rounded-xl bg-teal-500/10 flex items-center justify-center">
                <MapPin className="text-teal-500" size={23} />
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Location</p>
                <p className="font-semibold text-gray-900 dark:text-white">
                  Pune, Maharashtra, India
                </p>
              </div>
            </div>

            {/* Social Links */}
            <h4 className="font-bold text-gray-900 dark:text-white mb-5">
              Find Me On
            </h4>

            <div className="flex flex-wrap gap-4">
              {socialLinks.map(({ name, username, link, Icon }, index) => (
                <motion.a
                  key={name}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={{ y: -7, scale: 1.05 }}
                  className="group p-4 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-white/[0.03] hover:border-teal-500/60 hover:shadow-xl hover:shadow-teal-500/10 transition-all"
                  aria-label={name}
                >
                  <Icon
                    size={25}
                    className="text-gray-600 dark:text-gray-300 group-hover:text-teal-500 transition-colors"
                  />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* RIGHT SIDE - CONTACT FORM */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Glow */}
            <div className="absolute -inset-2 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 rounded-[30px] blur-xl" />

            <div className="relative p-7 md:p-10 rounded-[28px] border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#101b2d] shadow-2xl">

              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center">
                  <MessageCircle className="text-white" size={24} />
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    Send Me a Message
                  </h3>
                  <p className="text-sm text-gray-500">
                    I'll get back to you soon!
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">

                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    disabled={isSending}
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-white/[0.03] text-gray-900 dark:text-white placeholder-gray-400 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    disabled={isSending}
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-white/[0.03] text-gray-900 dark:text-white placeholder-gray-400 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Your Message
                  </label>
                  <textarea
                    name="message"
                    placeholder="Tell me about your project or opportunity..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    disabled={isSending}
                    rows={5}
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-white/[0.03] text-gray-900 dark:text-white placeholder-gray-400 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all resize-none"
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: isSending ? 1 : 1.02 }}
                  whileTap={{ scale: isSending ? 1 : 0.97 }}
                  type="submit"
                  disabled={isSending}
                  className="w-full flex items-center justify-center gap-3 py-4 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-bold shadow-lg shadow-teal-500/20 hover:shadow-teal-500/40 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSending ? "Sending..." : "Send Message"}
                  <Send size={19} />
                </motion.button>

                {/* Status */}
                {status && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    role="status"
                    aria-live="polite"
                    className={`text-center text-sm font-medium ${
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

        {/* Bottom Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mt-20"
        >
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Designed & Built with
            <span className="text-teal-500 font-bold"> Passion </span>
            by Bhakti Jadhav
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;
