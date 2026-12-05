
"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Award,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const certifications = [
  {
    title: "Professional Data Engineer",
    link: "https://www.credly.com/badges/0640bc0e-58fe-4059-8b3d-a96c5343300e/public_url",
    image: "/GCP3.png",
    color: "from-blue-500 to-cyan-400",
    category: "Data Engineering",
  },
  {
    title: "Azure DP-203",
    link: "https://learn.microsoft.com/en-gb/users/bhaktijadhav-1111/credentials/67f8b8dd261c1fc2",
    image: "/AZ.png",
    color: "from-sky-500 to-blue-600",
    category: "Cloud Computing",
  },
  {
    title: "Associate Cloud Engineer",
    link: "https://www.credly.com/badges/f90c03d0-35db-47c1-b4b7-fe104a4503b3/public_url",
    image: "/GCP1.png",
    color: "from-teal-400 to-emerald-500",
    category: "Cloud Engineering",
  },
  {
    title: "Cloud Digital Leader",
    link: "https://www.credly.com/badges/93b51362-125e-421f-91a5-883eae2b90d9/public_url",
    image: "/GCP2.png",
    color: "from-orange-400 to-yellow-500",
    category: "Cloud Fundamentals",
  },
];

const Certifications = () => {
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
        duration: reduceMotion ? 0 : 0.65,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section
      id="certifications"
      className="relative overflow-hidden bg-gray-50 px-5 py-16 transition-colors duration-500 dark:bg-[#080f1c] sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-teal-500/[0.07] blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-20 -right-32 h-72 w-72 rounded-full bg-blue-500/[0.08] blur-[110px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-12 text-center sm:mb-16"
        >
          <p className="mb-4 flex items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-teal-600 dark:text-teal-400 sm:text-xs sm:tracking-[0.35em]">
            <Sparkles size={15} />
            Achievements & Learning
            <Sparkles size={15} />
          </p>

          <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-5xl lg:text-6xl">
            My{" "}
            <span className="bg-gradient-to-r from-teal-400 via-cyan-500 to-blue-500 bg-clip-text text-transparent">
              Certifications
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500 dark:text-gray-400 sm:text-base">
            Professional certifications that reflect my continuous learning
            and passion for technology.
          </p>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 70 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mx-auto mt-6 h-1 rounded-full bg-gradient-to-r from-teal-400 to-cyan-500"
          />
        </motion.div>

        {/* Certification Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 35,
              }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reduceMotion ? 0 : 0.6,
                delay: reduceMotion ? 0 : index * 0.12,
              }}
              whileHover={reduceMotion ? {} : { y: -7 }}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white p-3 shadow-sm transition-all duration-300 hover:border-teal-500/40 hover:shadow-xl hover:shadow-teal-500/10 dark:border-white/10 dark:bg-[#101b2d]"
            >
              {/* Larger Certificate Image */}
              <div className="relative flex h-64 items-center justify-center overflow-hidden rounded-xl bg-gray-100 p-2 dark:bg-white/[0.04] sm:h-72 lg:h-64 xl:h-72">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-[0.07]`}
                />

                <motion.div
                  whileHover={reduceMotion ? {} : { scale: 1.04 }}
                  transition={{ duration: 0.4 }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-contain"
                  />
                </motion.div>

                {/* Verified Badge */}
                <div className="absolute right-2 top-2 flex items-center gap-1 rounded-full border border-teal-500/10 bg-white/95 px-2 py-1 text-[9px] font-semibold text-teal-600 shadow-sm dark:bg-[#101b2d] dark:text-teal-400">
                  <ShieldCheck size={12} />
                  Verified
                </div>

                {/* Category */}
                <span className="absolute bottom-2 left-2 rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-medium text-teal-700 shadow-sm backdrop-blur-md dark:bg-[#101b2d]/90 dark:text-teal-400">
                  {cert.category}
                </span>
              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col px-3 pb-2 pt-4">
                <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-teal-500">
                  <Award size={14} />
                  {cert.subtitle}
                </div>

                <h3 className="mb-4 flex-1 text-base font-bold leading-snug text-gray-900 transition-colors group-hover:text-teal-500 dark:text-white sm:text-lg">
                  {cert.title}
                </h3>

                {/* Small Uniform Button */}
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex w-fit items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-teal-500 to-cyan-500 px-3 py-1.5 text-[11px] font-semibold text-white shadow-sm shadow-teal-500/20 transition-all duration-300 hover:scale-[1.03] hover:shadow-md hover:shadow-teal-500/30"
                >
                  View Certificate
                  <ArrowUpRight
                    size={13}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Text */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12 text-center sm:mt-16"
        >
          <div className="inline-flex items-center gap-3 rounded-xl border border-teal-500/20 bg-teal-500/5 px-4 py-3 sm:px-6 sm:py-4">
            <Award size={22} className="shrink-0 text-teal-500" />

            <p className="text-xs text-gray-600 dark:text-gray-300 sm:text-sm">
              Learning Today, Leading Tomorrow.
              <span className="ml-1 font-bold text-teal-500">
                Always Growing!
              </span>
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Certifications;
