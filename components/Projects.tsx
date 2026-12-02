
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  BsArrowUpRightSquare,
  BsGithub,
} from "react-icons/bs";
import { FiExternalLink, FiCode } from "react-icons/fi";

const projects = [
  {
    name: "Rotten Fruit Detector",
    number: "01",
    category: "AI / Machine Learning",
    description:
      "An AI/ML project that classifies fresh vs rotten fruits using CNN and ResNet models with ~92% accuracy. Built end-to-end: data preprocessing, model training, FastAPI backend, and React frontend. Deployed with Docker on cloud for real-time predictions.",
    image: "/Gemini_Generated_Image_vy1ryxvy1ryxvy1r.png",
    technologies: ["Python", "CNN", "ResNet", "FastAPI", "React", "Docker"],
    demoLink: "https://your-demo-link.com",
    githubLink: "https://github.com/jadhavbhakti1512/rotten-fruit-classifier",
  },
  {
    name: "Systel Project",
    number: "02",
    category: "Web Development",
    description:
      "A modern web application developed with Next.js and Tailwind CSS, featuring responsive design, dynamic routing, and optimized performance. Deployed on Vercel for live usage and testing.",
    image: "/systel.png",
    technologies: ["Next.js", "React", "Tailwind CSS", "JavaScript", "Vercel"],
    demoLink: "https://systel.vercel.app/",
    githubLink: "https://github.com/yourusername/systel-project",
  },
  {
    name: "Portfolio Website",
    number: "03",
    category: "Personal Project",
    description:
      "My personal portfolio showcasing projects, skills, and experience. Built with Next.js, Tailwind CSS, and React, featuring smooth scrolling, responsive design, and interactive elements. Deployed on Vercel for live access.",
    image: "/portfolio.png",
    technologies: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "Vercel"],
    demoLink: "https://bhaktij.vercel.app/",
    githubLink: "https://github.com/jadhavbhakti1512/portfolio",
  },
];

const ProjectsSection = () => {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-neutral-100 px-5 py-20 dark:bg-[#080f1c] sm:px-8"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-[-100px] top-20 h-72 w-72 rounded-full bg-teal-500/10 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-10 right-[-100px] h-72 w-72 rounded-full bg-cyan-500/10 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <span className="mb-3 inline-block rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-2 text-sm font-medium text-teal-600 dark:text-teal-400">
            My Recent Work
          </span>

          <h2 className="text-4xl font-extrabold text-neutral-900 sm:text-5xl dark:text-white">
            Featured{" "}
            <span className="bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500" />

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-neutral-600 dark:text-gray-400">
            A collection of projects where I combine creativity,
            technology, and problem-solving to build meaningful solutions.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="space-y-24">
          {projects.map((project, idx) => (
            <motion.div
              key={project.number}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              viewport={{ once: true, amount: 0.15 }}
              className={`group relative grid items-center gap-8 rounded-3xl border border-neutral-200 bg-white/70 p-5 shadow-lg shadow-black/5 transition-all duration-500 hover:border-teal-500/40 hover:shadow-xl hover:shadow-teal-500/10 dark:border-gray-800 dark:bg-white/[0.03] md:grid-cols-2 md:gap-12 md:p-8 ${
                idx % 2 !== 0 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              {/* Project Image */}
              <Link
                href={project.demoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block overflow-hidden rounded-2xl border border-neutral-200 dark:border-gray-700"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-30" />

                  <div className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-black/40 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
                    {project.category}
                  </div>

                  <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-teal-600 shadow-lg transition-transform group-hover:rotate-45">
                    <FiExternalLink size={20} />
                  </div>
                </div>
              </Link>

              {/* Project Details */}
              <div className="relative">
                <div className="mb-4 flex items-center gap-3">
                  <span className="text-5xl font-black text-teal-500/20">
                    {project.number}
                  </span>

                  <span className="h-px flex-1 bg-gradient-to-r from-teal-500/50 to-transparent" />
                </div>

                <h3 className="mb-4 text-2xl font-extrabold text-neutral-900 transition-colors group-hover:text-teal-600 sm:text-3xl dark:text-white dark:group-hover:text-teal-400">
                  {project.name}
                </h3>

                <p className="mb-6 text-base leading-7 text-neutral-600 dark:text-gray-400">
                  {project.description}
                </p>

                {/* Technology Tags */}
                <div className="mb-7 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-teal-500/20 bg-teal-500/5 px-3 py-1.5 text-xs font-medium text-teal-700 transition-colors hover:border-teal-500 hover:bg-teal-500/10 dark:text-teal-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-teal-500/40"
                  >
                    Live Demo
                    <BsArrowUpRightSquare size={17} />
                  </Link>

                  <Link
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 px-5 py-3 text-sm font-semibold text-neutral-700 transition-all duration-300 hover:-translate-y-1 hover:border-teal-500 hover:text-teal-500 dark:border-gray-700 dark:text-gray-300 dark:hover:text-teal-400"
                  >
                    <BsGithub size={18} />
                    Source Code
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProjectsSection;
