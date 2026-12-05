
"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  Palette,
  GraduationCap,
  Code2,
  Laptop,
  Terminal,
  Braces,
} from "lucide-react";

const floatingIcons = [
  { Icon: Code2, top: "12%", left: "2%", delay: 0 },
  { Icon: Laptop, top: "28%", right: "0%", delay: 1 },
  { Icon: Terminal, bottom: "22%", left: "0%", delay: 2 },
  { Icon: Braces, bottom: "12%", right: "3%", delay: 0.5 },
];

const AboutSection = () => {
  const reduceMotion = useReducedMotion();

  const reveal = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 25,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.7,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-16 text-slate-900 transition-colors duration-500 dark:bg-[#080f1c] dark:text-white sm:py-20 lg:py-28"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-cyan-500/[0.07] blur-[110px] sm:h-[400px] sm:w-[400px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-blue-600/[0.08] blur-[110px] sm:h-[400px] sm:w-[400px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* Section Heading */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-10 sm:mb-14 lg:mb-16"
        >
          <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-cyan-600 dark:text-cyan-400 sm:text-xs sm:tracking-[0.35em]">
            <span className="h-px w-8 bg-cyan-500 sm:w-10" />
            A LITTLE ABOUT ME
          </p>

          <h2 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-7xl">
            The person
            <br />
            behind the{" "}
            <span className="bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 bg-clip-text text-transparent">
              creativity.
            </span>
          </h2>
        </motion.div>

        {/* Main Layout */}
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-10 lg:gap-20">

          {/* LEFT - PROFILE IMAGE */}
          <motion.div
            initial={{
              opacity: 0,
              x: reduceMotion ? 0 : -30,
            }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reduceMotion ? 0 : 0.8 }}
            className="relative mx-auto flex min-h-[360px] w-full max-w-[440px] items-center justify-center sm:min-h-[450px]"
          >
            {/* Outer Ring */}
            <motion.div
              animate={reduceMotion ? {} : { rotate: 360 }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute h-[290px] w-[290px] rounded-full border border-dashed border-teal-500/40 sm:h-[370px] sm:w-[370px] lg:h-[410px] lg:w-[410px]"
            >
              <div className="absolute left-1/2 top-4 h-2.5 w-2.5 rounded-full bg-teal-500 shadow-lg shadow-teal-500/50 sm:h-3 sm:w-3" />
              <div className="absolute bottom-8 right-8 h-2 w-2 rounded-full bg-cyan-400" />
            </motion.div>

            {/* Inner Ring */}
            <motion.div
              animate={reduceMotion ? {} : { rotate: -360 }}
              transition={{
                duration: 28,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute h-[260px] w-[260px] rounded-full border border-teal-500/20 sm:h-[330px] sm:w-[330px]"
            />

            {/* Image Glow */}
            <div className="absolute h-[300px] w-[230px] rounded-full bg-gradient-to-tr from-teal-500/30 to-cyan-500/20 blur-3xl sm:h-[380px] sm:w-[300px]" />

            {/* Profile Image */}
            <motion.div
              animate={reduceMotion ? {} : { y: [0, -8, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative h-[290px] w-[220px] overflow-hidden rounded-[48%_48%_22px_22px] border-2 border-teal-500/60 shadow-2xl shadow-teal-500/20 sm:h-[370px] sm:w-[280px] lg:h-[400px] lg:w-[310px]"
            >
              <Image
                src="/Gemini_Generated_Image_byoxjbbyoxjbbyox.png"
                alt="Bhakti Jadhav"
                fill
                priority
                sizes="(max-width: 640px) 220px, (max-width: 1024px) 280px, 310px"
                className="object-cover object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#080f1c]/60 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-4 sm:bottom-6 sm:left-6">
                <p className="text-[10px] font-medium tracking-[0.2em] text-white/70 sm:text-xs">
                  SOFTWARE ENGINEER
                </p>
                <h3 className="mt-1 text-2xl font-bold text-white sm:mt-2 sm:text-3xl">
                  Bhakti Jadhav
                </h3>
              </div>
            </motion.div>

            {/* Floating Tech Icons */}
            {floatingIcons.map(
              ({ Icon, top, left, right, bottom, delay }, index) => (
                <motion.div
                  key={index}
                  style={{ top, left, right, bottom }}
                  animate={
                    reduceMotion
                      ? {}
                      : {
                          y: [0, -10, 0],
                          rotate: [0, 7, -7, 0],
                        }
                  }
                  transition={{
                    duration: 4,
                    delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute z-20 rounded-xl border border-teal-500/20 bg-white/90 p-2.5 shadow-lg backdrop-blur-md dark:bg-[#12243a]/90 sm:p-3.5"
                >
                  <Icon size={20} className="text-teal-500 sm:h-6 sm:w-6" />
                </motion.div>
              )
            )}

          </motion.div>

          {/* RIGHT - ABOUT CONTENT */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.15 },
              },
            }}
            className="pt-2 md:pt-0"
          >
            <motion.p
              variants={reveal}
              className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400 sm:text-sm"
            >
              Hello, I'm Bhakti!
            </motion.p>

            <motion.h3
              variants={reveal}
              className="mt-3 text-2xl font-bold leading-tight sm:mt-4 sm:text-3xl lg:text-4xl"
            >
              I love creating, exploring and bringing ideas to life.
            </motion.h3>

            <motion.p
              variants={reveal}
              className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400 sm:mt-5 sm:text-base sm:leading-8"
            >
              I'm a Computer Science graduate passionate about technology,
              creativity, and building meaningful digital experiences.
              I enjoy exploring new ideas and turning them into reality.
            </motion.p>

            {/* Education */}
            <motion.div
              variants={reveal}
              className="mt-6 flex items-start gap-3 border-b border-slate-200 pb-6 dark:border-white/10 sm:mt-7 sm:gap-4 sm:pb-7"
            >
              <div className="mt-1 shrink-0 text-cyan-500">
                <GraduationCap size={25} className="sm:h-7 sm:w-7" />
              </div>

              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 sm:text-xs">
                  Education
                </p>

                <h4 className="mt-2 text-sm font-bold sm:text-lg">
                  B.Tech – Computer Science Engineering
                </h4>

                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                  R. C. Patel Institute of Technology, Shirpur
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  2019 – 2023 · CGPA 8.20/10
                </p>
              </div>
            </motion.div>

            {/* Buttons */}
            <motion.div
              variants={reveal}
              className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-4"
            >
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/30 sm:w-auto sm:gap-3 sm:px-6"
              >
                <Download size={17} />
                View My Resume
              </a>

              <a
                href="#projects"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:border-cyan-500 hover:text-cyan-600 dark:border-white/10 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-cyan-400 sm:w-auto sm:border-0 sm:px-3"
              >
                Explore My Work
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
