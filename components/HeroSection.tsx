
"use client";

import React from "react";
import Image from "next/image";
import { Link } from "react-scroll/modules";
import { HiArrowDown, HiArrowRight } from "react-icons/hi";
import { motion } from "framer-motion";
import { FiCode, FiDatabase, FiCloud } from "react-icons/fi";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-neutral-100 px-5 pt-24 pb-10 dark:bg-[#080f1c]"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-[-100px] top-20 h-72 w-72 rounded-full bg-teal-500/10 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-10 right-[-100px] h-80 w-80 rounded-full bg-cyan-500/10 blur-[110px]" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col-reverse items-center justify-center gap-14 md:flex-row md:gap-16">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full text-center md:w-3/5 md:text-left"
        >
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-2 text-sm font-medium text-teal-600 dark:text-teal-400"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-teal-500" />
            Welcome to my portfolio
          </motion.div>

          <h1 className="text-4xl font-extrabold leading-tight text-neutral-900 sm:text-5xl md:text-6xl lg:text-7xl dark:text-white">
            Hey, there!
            <motion.span
              animate={{ rotate: [0, 20, 0, -20, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="ml-2 inline-block origin-bottom"
            >
              👋🏻
            </motion.span>

            <br />

            I'm{" "}
            <span className="bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500 bg-clip-text text-transparent">
              Bhakti!
            </span>
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-neutral-600 sm:text-xl dark:text-gray-300">
            I'm a{" "}
            <span className="font-bold text-teal-600 dark:text-teal-400">
              Software Engineer
            </span>{" "}
            based in Pune, building scalable solutions that optimize
            performance and simplify workflows.
          </p>

          {/* Tech Tags */}
          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            {[
              { name: "Development", icon: FiCode },
              { name: "Database", icon: FiDatabase },
              { name: "Cloud", icon: FiCloud },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.15 }}
                  className="flex items-center gap-2 rounded-lg border border-neutral-300 bg-white/70 px-3 py-2 text-sm text-neutral-600 shadow-sm dark:border-gray-700 dark:bg-white/5 dark:text-gray-300"
                >
                  <Icon className="text-teal-500" />
                  {item.name}
                </motion.div>
              );
            })}
          </div>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4 md:justify-start">
            <Link
              to="projects"
              smooth={true}
              spy={true}
              offset={-80}
              duration={500}
              className="group flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-teal-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-teal-500/40"
            >
              Explore My Work
              <HiArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-teal-500/50 px-6 py-3.5 font-semibold text-teal-600 transition-all duration-300 hover:-translate-y-1 hover:bg-teal-500 hover:text-white dark:text-teal-400"
            >
              View Resume
            </a>
          </div>
        </motion.div>

        {/* Right Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="relative flex w-full justify-center md:w-2/5"
        >
          {/* Outer Animated Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute h-[280px] w-[280px] rounded-full border-2 border-dashed border-teal-500/40 sm:h-[340px] sm:w-[340px] md:h-[370px] md:w-[370px]"
          />

          {/* Profile Image Container */}
          <div className="relative h-[260px] w-[260px] overflow-hidden rounded-full border-[5px] border-teal-500/70 bg-gradient-to-br from-teal-400/20 to-cyan-500/20 shadow-[0_0_55px_rgba(20,184,166,0.2)] sm:h-[320px] sm:w-[320px] md:h-[350px] md:w-[350px]">
            <Image
              src="/headshot.png"
              alt="Bhakti Jadhav"
              fill
              priority
              sizes="(max-width: 768px) 260px, 350px"
              className="object-cover"
            />
          </div>

          {/* Floating Badge 1 */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute -left-1 top-12 rounded-xl border border-neutral-200 bg-white/90 p-3 shadow-lg dark:border-gray-700 dark:bg-[#142235]"
          >
            <FiCode className="h-6 w-6 text-teal-500" />
          </motion.div>

          {/* Floating Badge 2 */}
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 3.5, repeat: Infinity }}
            className="absolute -right-1 bottom-14 rounded-xl border border-neutral-200 bg-white/90 p-3 shadow-lg dark:border-gray-700 dark:bg-[#142235]"
          >
            <FiCloud className="h-6 w-6 text-cyan-500" />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Down */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="relative z-10 mt-16 flex justify-center"
      >
        <Link
          to="about"
          smooth={true}
          spy={true}
          offset={-80}
          duration={500}
          aria-label="Scroll to About section"
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-teal-500/40 text-teal-500 transition-all hover:bg-teal-500 hover:text-white"
        >
          <HiArrowDown size={23} />
        </Link>
      </motion.div>
    </section>
  );
};

export default HeroSection;
