
"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  AiOutlineGithub,
  AiOutlineLinkedin,
  AiOutlineInstagram,
} from "react-icons/ai";
import { SiLeetcode } from "react-icons/si";
import {
  FiGlobe,
  FiMapPin,
  FiMail,
  FiPhone,
  FiArrowUp,
  FiHeart,
} from "react-icons/fi";

const Footer = () => {
  const socialLinks = [
    {
      icon: AiOutlineGithub,
      url: "https://github.com/jadhavbhakti1512",
      label: "GitHub",
    },
    {
      icon: AiOutlineLinkedin,
      url: "https://www.linkedin.com/in/bhakti-jadhav-88167920b/",
      label: "LinkedIn",
    },
    {
      icon: AiOutlineInstagram,
      url: "https://www.instagram.com/art.ofwork/?igsh=Z2J3ZWF4cWhyd3dy#",
      label: "Instagram",
    },
    {
      icon: SiLeetcode,
      url: "https://leetcode.com/u/bhakti_jadhav/",
      label: "LeetCode",
    },
    {
      icon: FiGlobe,
      url: "https://bhaktij.vercel.app/",
      label: "Portfolio",
    },
  ];

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About Me", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Certifications", href: "#certifications" },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-teal-500/20 bg-neutral-100 pt-14 pb-6 dark:bg-[#080f1c]">

      {/* Background Glow */}
      <div className="pointer-events-none absolute -top-32 left-1/4 h-64 w-64 rounded-full bg-teal-500/10 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-32 right-1/4 h-64 w-64 rounded-full bg-cyan-500/10 blur-[100px]" />

      {/* Animated Top Border */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1.2 }}
        viewport={{ once: true }}
        className="absolute left-0 top-0 h-[2px] w-full origin-left bg-gradient-to-r from-transparent via-teal-400 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">

        <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="mb-3 text-3xl font-extrabold tracking-tight">
              <span className="bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500 bg-clip-text text-transparent">
                Bhakti Jadhav
              </span>
            </h3>

            <p className="mb-4 text-sm font-medium text-neutral-700 dark:text-gray-300">
              Software Engineer
            </p>

            <p className="max-w-xs text-sm leading-7 text-neutral-500 dark:text-gray-400">
              Turning data into performance, from code to cloud.
              Building meaningful digital experiences through creativity
              and technology.
            </p>

            <div className="mt-5 flex items-center gap-2 text-sm text-teal-600 dark:text-teal-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-teal-500" />
              Available for opportunities
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="mb-6 text-lg font-bold text-neutral-800 dark:text-white">
              Quick Links
              <span className="mt-2 block h-1 w-10 rounded-full bg-teal-500" />
            </h4>

            <ul className="space-y-4">
              {quickLinks.map((link, index) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-neutral-500 transition-all duration-300 hover:translate-x-2 hover:text-teal-500 dark:text-gray-400 dark:hover:text-teal-400"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-500 opacity-0 transition-all group-hover:opacity-100" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="mb-6 text-lg font-bold text-neutral-800 dark:text-white">
              Contact Info
              <span className="mt-2 block h-1 w-10 rounded-full bg-teal-500" />
            </h4>

            <div className="space-y-5 text-sm">

              <div className="flex items-center gap-3 text-neutral-500 dark:text-gray-400">
                <FiMapPin className="h-5 w-5 shrink-0 text-teal-500" />
                Pune, India
              </div>

              <a
                href="mailto:jadhavbhakti1512@gmail.com"
                className="flex items-center gap-3 break-all text-neutral-500 transition-colors hover:text-teal-500 dark:text-gray-400 dark:hover:text-teal-400"
              >
                <FiMail className="h-5 w-5 shrink-0 text-teal-500" />
                jadhavbhakti1512@gmail.com
              </a>

              <a
                href="tel:+918805854457"
                className="flex items-center gap-3 text-neutral-500 transition-colors hover:text-teal-500 dark:text-gray-400 dark:hover:text-teal-400"
              >
                <FiPhone className="h-5 w-5 shrink-0 text-teal-500" />
                +91 8805854457
              </a>

            </div>
          </motion.div>

          {/* Social Connect */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="mb-6 text-lg font-bold text-neutral-800 dark:text-white">
              Let's Connect
              <span className="mt-2 block h-1 w-10 rounded-full bg-teal-500" />
            </h4>

            <p className="mb-5 text-sm leading-6 text-neutral-500 dark:text-gray-400">
              Feel free to connect with me on social platforms.
            </p>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;

                return (
                  <motion.a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    whileHover={{ y: -6, scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-300 bg-white text-neutral-600 shadow-sm transition-colors hover:border-teal-500 hover:bg-teal-500 hover:text-white dark:border-gray-700 dark:bg-white/5 dark:text-gray-300"
                  >
                    <Icon className="h-5 w-5" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

        </div>

        {/* Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-neutral-300 to-transparent dark:via-gray-700" />

        
        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-center gap-4 pt-6 text-center">

          <p className="text-xs text-neutral-500 dark:text-gray-400">
            © {new Date().getFullYear()} Bhakti Jadhav. All rights reserved.
          </p>

          <motion.a
            href="#home"
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-teal-500/30 bg-teal-500/10 text-teal-500 transition-all hover:bg-teal-500 hover:text-white"
          >
            <FiArrowUp className="h-5 w-5" />
          </motion.a>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
