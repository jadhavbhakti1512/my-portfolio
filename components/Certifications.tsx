
"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Award,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const certifications = [
  {
    title: "Professional Data Engineer",
    subtitle: "Google Cloud",
    description: "Building secure, reliable, and scalable data solutions.",
    link: "https://www.credly.com/badges/0640bc0e-58fe-4059-8b3d-a96c5343300e/public_url",
    image: "/GCP3.png",
    color: "from-blue-500 to-cyan-400",
    category: "Data Engineering",
  },
  {
    title: "Azure DP-203",
    subtitle: "Microsoft Azure",
    description: "Microsoft Certified: Azure Data Engineer Associate.",
    link: "https://learn.microsoft.com/en-gb/users/bhaktijadhav-1111/credentials/67f8b8dd261c1fc2",
    image: "/AZ.png",
    color: "from-sky-500 to-blue-600",
    category: "Cloud Computing",
  },
  {
    title: "Associate Cloud Engineer",
    subtitle: "Google Cloud",
    description: "Deploying and managing applications on Google Cloud.",
    link: "https://www.credly.com/badges/f90c03d0-35db-47c1-b4b7-fe104a4503b3/public_url",
    image: "/GCP1.png",
    color: "from-teal-400 to-emerald-500",
    category: "Cloud Engineering",
  },
  {
    title: "Cloud Digital Leader",
    subtitle: "Google Cloud",
    description: "Cloud concepts, products, and business use cases.",
    link: "https://www.credly.com/badges/93b51362-125e-421f-91a5-883eae2b90d9/public_url",
    image: "/GCP2.png",
    color: "from-orange-400 to-yellow-500",
    category: "Cloud Fundamentals",
  },
];

const Certifications = () => {
  return (
    <section
      id="certifications"
      className="relative overflow-hidden bg-gray-50 px-3 py-14 dark:bg-[#080f1c] sm:px-5 md:py-20"
    >
      {/* Background Glow */}
      <div className="absolute left-0 top-10 h-72 w-72 rounded-full bg-teal-500/10 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-9 text-center md:mb-11"
        >
          <div className="mb-3 flex items-center justify-center gap-2 text-teal-500">
            <Sparkles size={15} />
            <span className="text-[10px] font-semibold uppercase tracking-[3px] sm:text-xs">
              Achievements & Learning
            </span>
            <Sparkles size={15} />
          </div>

          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl md:text-5xl">
            My{" "}
            <span className="bg-gradient-to-r from-teal-400 via-cyan-500 to-blue-500 bg-clip-text text-transparent">
              Certifications
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-xs leading-5 text-gray-500 dark:text-gray-400 sm:text-sm">
            Professional certifications that reflect my continuous learning
            and passion for technology.
          </p>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-teal-400 to-cyan-500" />
        </motion.div>

        {/* Horizontal Cards */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">

          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="group relative"
            >
              {/* Gradient Border */}
              <div
                className={`absolute -inset-[1px] rounded-2xl bg-gradient-to-r ${cert.color} opacity-25 blur-[1px] transition duration-500 group-hover:opacity-90`}
              />

              {/* Main Card */}
              <div className="relative flex min-h-[170px] items-center gap-2.5 overflow-hidden rounded-2xl border border-gray-200 bg-white p-2 dark:border-white/10 dark:bg-[#101b2d] sm:min-h-[190px] sm:gap-4 sm:p-3">

                {/* Large Certificate Image */}
                <div className="relative h-[155px] w-[53%] shrink-0 overflow-hidden rounded-xl bg-gray-100 p-1.5 dark:bg-white/[0.05] sm:h-[175px] sm:w-[55%] sm:p-2 md:h-[190px]">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-[0.08]`}
                  />

                  <motion.div
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.3 }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      sizes="(max-width: 640px) 53vw, 28vw"
                      className="object-contain"
                    />
                  </motion.div>

                  <div className="absolute right-1.5 top-1.5 rounded-full bg-white p-1 shadow dark:bg-gray-900">
                    <ShieldCheck size={13} className="text-teal-500" />
                  </div>
                </div>

                {/* Compact Details */}
                <div className="flex min-w-0 flex-1 flex-col justify-center py-1">

                  <div className="mb-1.5 flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-teal-500 sm:text-[10px]">
                    <Award size={12} />
                    <span className="truncate">{cert.subtitle}</span>
                  </div>

                  <h3 className="text-xs font-bold leading-snug text-gray-900 transition-colors group-hover:text-teal-500 dark:text-white sm:text-sm md:text-base">
                    {cert.title}
                  </h3>

                  <span className="mt-1.5 w-fit rounded-full bg-teal-500/10 px-2 py-0.5 text-[8px] font-semibold text-teal-600 dark:text-teal-400 sm:text-[9px]">
                    {cert.category}
                  </span>

                  <p className="mt-1.5 line-clamp-2 text-[9px] leading-relaxed text-gray-500 dark:text-gray-400 sm:text-[10px]">
                    {cert.description}
                  </p>

                  {/* Small Button */}
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-2 inline-flex w-fit items-center gap-1 rounded-md bg-gradient-to-r ${cert.color} px-2.5 py-1.5 text-[9px] font-semibold text-white shadow-sm transition-all hover:scale-105 sm:text-[10px]`}
                  >
                    View Certificate
                    <ArrowUpRight size={12} />
                  </a>

                </div>
              </div>
            </motion.div>
          ))}

        </div>

        {/* Bottom Text */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 text-center"
        >
          <p className="inline-flex items-center gap-2 text-[10px] text-gray-500 dark:text-gray-400 sm:text-xs">
            <Award size={15} className="text-teal-500" />
            Learning Today, Leading Tomorrow.
            <span className="font-bold text-teal-500">Always Growing!</span>
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default Certifications;
