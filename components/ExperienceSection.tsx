
"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  FiBriefcase,
  FiCalendar,
  FiMapPin,
} from "react-icons/fi";

const experience = {
  role: "Software Engineer",
  company: "Agivant Technology",
  location: "Baner, Pune",
  duration: "Aug 2023 – Jun 2025",
  project: "Ideal Living – Health & Wellness Platform",

  responsibilities: [
    "Developed and maintained 20+ WordPress and WooCommerce websites.",
    "Built responsive websites and handled customization, maintenance, and debugging.",
    "Performed functional, UI, API, and automation testing using Postman and Playwright.",
  ],

  technologies: [
    "WordPress",
    "WooCommerce",
    "PHP",
    "JavaScript",
    "HTML & CSS",
    "MySQL",
    "Postman",
    "Playwright",
  ],
};

const ExperienceSection = () => {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-neutral-100 px-4 py-14 dark:bg-[#080f1c] sm:px-8 sm:py-20"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-72 w-72 rounded-full bg-teal-500/10 blur-[110px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-5xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-9 text-center sm:mb-12"
        >
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[3px] text-teal-500 sm:mb-3 sm:text-xs sm:tracking-[4px]">
            My Journey
          </p>

          <h2 className="text-2xl font-extrabold leading-tight text-neutral-900 sm:text-4xl md:text-5xl dark:text-white">
            Professional{" "}
            <span className="bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-md text-xs text-neutral-500 sm:text-sm dark:text-gray-400">
            My professional journey in software development.
          </p>

          <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-gradient-to-r from-teal-400 to-cyan-500 sm:mt-5 sm:w-14" />
        </motion.div>

        {/* Experience Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="relative pl-7 sm:pl-14"
        >
          {/* Timeline Line */}
          <div className="absolute bottom-5 left-[11px] top-5 w-px bg-gradient-to-b from-teal-500 via-cyan-500 to-transparent sm:left-[21px]" />

          {/* Timeline Icon */}
          <div className="absolute left-0 top-6 z-10 flex h-6 w-6 items-center justify-center rounded-full border-2 border-teal-500 bg-neutral-100 shadow-[0_0_18px_rgba(20,184,166,0.25)] dark:bg-[#080f1c] sm:left-[5px] sm:h-9 sm:w-9">
            <FiBriefcase className="text-xs text-teal-500 sm:text-sm" />
          </div>

          {/* Experience Card */}
          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.25 }}
            className="group relative min-w-0 overflow-hidden rounded-xl border border-neutral-200 bg-white/80 p-4 shadow-lg shadow-neutral-900/[0.03] transition-all hover:border-teal-500/40 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-black/20 sm:rounded-2xl sm:p-7"
          >
            {/* Subtle Glow */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-teal-500/0 blur-[70px] transition-all duration-500 group-hover:bg-teal-500/10" />

            <div className="relative z-10 min-w-0">

              {/* Role and Duration */}
              <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                <div className="min-w-0">
                  <h3 className="break-words text-lg font-bold text-neutral-900 transition-colors group-hover:text-teal-600 dark:text-white dark:group-hover:text-teal-400 sm:text-2xl">
                    {experience.role}
                  </h3>

                  <p className="mt-1 text-sm font-semibold text-teal-600 dark:text-teal-400 sm:text-base">
                    {experience.company}
                  </p>

                  <div className="mt-3 flex flex-col gap-2 text-xs text-neutral-500 dark:text-gray-400 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4">
                    <span className="flex items-center gap-1.5">
                      <FiMapPin className="shrink-0 text-teal-500" />
                      {experience.location}
                    </span>

                    <span className="flex items-center gap-1.5">
                      <FiCalendar className="shrink-0 text-teal-500" />
                      {experience.duration}
                    </span>
                  </div>
                </div>

                <span className="w-fit shrink-0 rounded-full border border-teal-500/20 bg-teal-500/10 px-3 py-1 text-[9px] font-semibold uppercase tracking-wider text-teal-600 dark:text-teal-400 sm:text-[10px]">
                  2 Years Experience
                </span>
              </div>

              {/* Project */}
              <div className="mt-5 border-t border-neutral-200 pt-4 sm:mt-6 sm:pt-5 dark:border-white/10">
                <p className="mb-1.5 text-[9px] font-bold uppercase tracking-[2px] text-neutral-400 sm:text-[10px]">
                  Project
                </p>

                <p className="break-words text-sm font-semibold leading-relaxed text-neutral-800 dark:text-gray-200">
                  {experience.project}
                </p>
              </div>

              {/* Key Contributions */}
              <div className="mt-5 sm:mt-6">
                <h4 className="mb-3 text-[10px] font-bold uppercase tracking-[2px] text-neutral-500 sm:mb-4 sm:text-xs dark:text-gray-400">
                  Key Contributions
                </h4>

                <ul className="space-y-3 sm:space-y-3">
                  {experience.responsibilities.map((item, index) => (
                    <li
                      key={index}
                      className="flex min-w-0 items-start gap-2.5 text-xs leading-relaxed text-neutral-600 sm:gap-3 sm:text-sm dark:text-gray-400"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                      <span className="min-w-0">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="mt-5 border-t border-neutral-200 pt-4 sm:mt-6 sm:pt-5 dark:border-white/10">
                <h4 className="mb-3 text-[9px] font-bold uppercase tracking-[2px] text-neutral-400 sm:text-[10px]">
                  Tech Stack
                </h4>

                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {experience.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-teal-500/20 bg-teal-500/5 px-2 py-1 text-[10px] font-medium text-teal-700 transition-colors hover:border-teal-500/50 hover:bg-teal-500/10 sm:px-2.5 sm:text-[11px] dark:text-teal-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
