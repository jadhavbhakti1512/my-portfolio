
"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  FiBriefcase,
  FiCode,
  FiCheckCircle,
  FiCalendar,
  FiMapPin,
  FiLayers,
} from "react-icons/fi";

const experience = {
  role: "Software Engineer",
  company: "Agivant Technology",
  location: "Baner, Pune",
  duration: "August 2023 – June 2025",
  project: "Ideal Living – Health & Wellness E-commerce BI Platform",

  description:
    "Worked as a Software Engineer with approximately 2 years of professional experience in web development, WordPress customization, application maintenance, and software testing. Contributed to developing and maintaining websites while ensuring quality, performance, and responsive user experiences.",

  responsibilities: [
    "Developed and maintained 20+ WordPress and WooCommerce websites.",
    "Worked with UX Builder, Custom Post Types, Shortcodes, Hooks, and Filters.",
    "Developed and maintained responsive websites for desktop, tablet, and mobile devices.",
    "Performed manual, functional, UI, and regression testing.",
    "Identified, reported, and tracked bugs to ensure website quality and functionality.",
    "Performed API testing using Postman.",
    "Worked on automation testing using Playwright.",
    "Collaborated with developers and team members in an Agile environment.",
  ],

  technologies: [
    "WordPress",
    "WooCommerce",
    "PHP",
    "JavaScript",
    "HTML",
    "CSS",
    "MySQL",
    "Postman",
    "Playwright",
    "Git",
    "GitHub",
  ],
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut" as const,
    },
  },
};

const ExperienceSection = () => {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-neutral-100 px-5 py-20 dark:bg-[#080f1c]"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-teal-500/10 blur-[110px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-5xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-2 text-sm font-medium text-teal-600 dark:text-teal-400">
            <FiBriefcase />
            MY JOURNEY
          </div>

          <h2 className="text-3xl font-extrabold text-neutral-900 sm:text-4xl md:text-5xl dark:text-white">
            Professional{" "}
            <span className="bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-neutral-600 dark:text-gray-400">
            My professional journey, the experience I have gained, and the
            technologies I have worked with.
          </p>
        </motion.div>

        {/* Single Experience Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="relative"
        >
          {/* Timeline Line */}
          <div className="absolute bottom-8 left-[17px] top-8 w-px bg-gradient-to-b from-teal-500 via-cyan-500 to-transparent sm:left-[23px]" />

          <motion.div
            variants={itemVariants}
            className="relative pl-12 sm:pl-16"
          >
            {/* Timeline Icon */}
            <div className="absolute left-0 top-7 z-10 flex h-9 w-9 items-center justify-center rounded-full border-2 border-teal-500 bg-neutral-100 shadow-[0_0_18px_rgba(20,184,166,0.25)] dark:bg-[#080f1c] sm:left-[6px] sm:h-10 sm:w-10">
              <FiBriefcase className="h-4 w-4 text-teal-500" />
            </div>

            {/* Experience Card */}
            <motion.div
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25 }}
              className="group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white/70 p-5 shadow-lg shadow-neutral-900/[0.03] backdrop-blur-xl transition-all duration-300 hover:border-teal-500/40 hover:shadow-teal-500/10 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-black/20 sm:p-7"
            >
              {/* Hover Glow */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-teal-500/0 blur-[70px] transition-all duration-500 group-hover:bg-teal-500/10" />

              <div className="relative z-10">

                {/* Role and Duration */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="mb-3 inline-flex items-center gap-2 rounded-md bg-teal-500/10 px-3 py-1.5 text-xs font-semibold text-teal-600 dark:text-teal-400">
                      <FiCode />
                      PROFESSIONAL EXPERIENCE
                    </div>

                    <h3 className="text-xl font-bold text-neutral-900 transition-colors group-hover:text-teal-600 dark:text-white dark:group-hover:text-teal-400 sm:text-2xl">
                      {experience.role}
                    </h3>

                    <p className="mt-2 text-lg font-semibold text-teal-600 dark:text-teal-400">
                      {experience.company}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 self-start rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm text-neutral-600 dark:border-white/10 dark:bg-white/5 dark:text-gray-300">
                    <FiCalendar className="text-teal-500" />
                    {experience.duration}
                  </div>
                </div>

                {/* Location */}
                <div className="mt-4 flex items-center gap-2 text-sm text-neutral-500 dark:text-gray-400">
                  <FiMapPin className="text-teal-500" />
                  {experience.location}
                </div>

                {/* Project */}
                <div className="mt-6 rounded-xl border border-teal-500/20 bg-teal-500/5 p-4">
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                    <FiLayers />
                    PROJECT
                  </div>
                  <p className="text-sm font-semibold leading-relaxed text-neutral-800 dark:text-gray-200">
                    {experience.project}
                  </p>
                </div>

                {/* Description */}
                <p className="mt-6 text-sm leading-7 text-neutral-600 dark:text-gray-300 sm:text-base">
                  {experience.description}
                </p>

                {/* Responsibilities */}
                <div className="mt-7">
                  <h4 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-neutral-800 dark:text-gray-200">
                    <FiCheckCircle className="text-teal-500" />
                    Roles & Responsibilities
                  </h4>

                  <ul className="space-y-3">
                    {experience.responsibilities.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-sm leading-relaxed text-neutral-600 dark:text-gray-400"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="mt-7 border-t border-neutral-200 pt-5 dark:border-white/10">
                  <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-gray-400">
                    Technologies & Tools
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {experience.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-teal-500/20 bg-teal-500/5 px-3 py-1.5 text-xs font-medium text-teal-700 transition-all hover:border-teal-500/50 hover:bg-teal-500/10 dark:text-teal-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14 text-center"
        >
          <p className="text-sm text-neutral-500 dark:text-gray-400">
            Always learning. Always building. Always improving.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
