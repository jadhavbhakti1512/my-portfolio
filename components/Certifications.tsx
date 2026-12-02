
"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Award,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const certifications = [
  {
    title: "Professional Data Engineer",
    subtitle: "Google Cloud",
    description:
      "Designing, building, and managing secure, reliable data systems and scalable data solutions.",
    link: "https://www.credly.com/badges/0640bc0e-58fe-4059-8b3d-a96c5343300e/public_url",
    image: "/GCP3.png",
    color: "from-blue-500 to-cyan-400",
    category: "Data Engineering",
  },
  {
    title: "Azure DP-203",
    subtitle: "Microsoft Azure",
    description:
      "Microsoft Certified: Azure Data Engineer Associate.",
    link: "https://learn.microsoft.com/en-gb/users/bhaktijadhav-1111/credentials/67f8b8dd261c1fc2",
    image: "/AZ.png",
    color: "from-sky-500 to-blue-600",
    category: "Cloud Computing",
  },
  {
    title: "Associate Cloud Engineer",
    subtitle: "Google Cloud",
    description:
      "Deploying, monitoring, and managing applications and infrastructure on Google Cloud.",
    link: "https://www.credly.com/badges/f90c03d0-35db-47c1-b4b7-fe104a4503b3/public_url",
    image: "/GCP1.png",
    color: "from-teal-400 to-emerald-500",
    category: "Cloud Engineering",
  },
  {
    title: "Cloud Digital Leader",
    subtitle: "Google Cloud",
    description:
      "Understanding cloud computing concepts, Google Cloud products, and business use cases.",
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
      className="relative py-24 md:py-32 px-6 overflow-hidden bg-gray-50 dark:bg-[#080f1c]"
    >
      {/* Background Glow */}
      <div className="absolute top-10 left-0 w-80 h-80 bg-teal-500/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500/10 blur-[120px] rounded-full" />

      {/* Floating particles */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-teal-500/40"
          style={{
            left: `${(i * 19 + 5) % 100}%`,
            top: `${(i * 27 + 8) % 100}%`,
          }}
          animate={{
            y: [0, -25, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 4 + (i % 3),
            repeat: Infinity,
            delay: i * 0.4,
          }}
        />
      ))}

      <div className="relative max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 text-teal-500 mb-4">
            <Sparkles size={18} />
            <span className="uppercase tracking-[5px] text-sm font-semibold">
              Achievements & Learning
            </span>
            <Sparkles size={18} />
          </div>

          <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white">
            My{" "}
            <span className="bg-gradient-to-r from-teal-400 via-cyan-500 to-blue-500 bg-clip-text text-transparent">
              Certifications
            </span>
          </h2>

          <p className="max-w-2xl mx-auto mt-5 text-gray-500 dark:text-gray-400 leading-7">
            Continuous learning is a part of my journey. Here are some
            professional certifications that reflect my dedication
            to technology and skill development.
          </p>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 85 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="h-1 bg-gradient-to-r from-teal-400 to-cyan-500 mx-auto mt-6 rounded-full"
          />
        </motion.div>

        {/* Certification Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">

          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              whileHover={{ y: -12 }}
              className="group relative"
            >

              {/* Gradient Border */}
              <div
                className={`absolute -inset-[1px] rounded-3xl bg-gradient-to-br ${cert.color} opacity-30 group-hover:opacity-100 blur-[1px] transition duration-500`}
              />

              {/* Main Card */}
              <div className="relative h-full flex flex-col rounded-3xl overflow-hidden bg-white dark:bg-[#101b2d] border border-gray-200 dark:border-white/10 shadow-lg group-hover:shadow-2xl group-hover:shadow-teal-500/10 transition-all duration-500">

                {/* Image Section */}
                <div className="relative h-52 overflow-hidden bg-gray-100 dark:bg-white/[0.04] flex items-center justify-center p-5">

                  <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-[0.07]`} />

                  <motion.div
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.4 }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-contain p-2"
                    />
                  </motion.div>

                  {/* Verified Badge */}
                  <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1.5 rounded-full bg-white dark:bg-gray-900 shadow-md text-teal-500 text-xs font-semibold">
                    <ShieldCheck size={15} />
                    Certified
                  </div>

                  {/* Bottom Category */}
                  <div className="absolute bottom-3 left-4">
                    <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white/90 dark:bg-gray-900/90 text-teal-600 dark:text-teal-400 backdrop-blur-md">
                      {cert.category}
                    </span>
                  </div>

                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">

                  <div className="flex items-center gap-2 text-teal-500 text-xs font-bold uppercase tracking-wider mb-3">
                    <Award size={16} />
                    {cert.subtitle}
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-snug mb-3 group-hover:text-teal-500 transition-colors">
                    {cert.title}
                  </h3>

                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-7 mb-6 flex-1">
                    {cert.description}
                  </p>

                  {/* Button */}
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`relative overflow-hidden flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r ${cert.color} text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all duration-300`}
                  >
                    <span>View Certificate</span>
                    <motion.span
                      className="inline-flex"
                      whileHover={{ x: 4, y: -3 }}
                    >
                      <ArrowUpRight size={18} />
                    </motion.span>
                  </a>

                </div>
              </div>
            </motion.div>
          ))}

        </div>

        {/* Bottom Achievement Text */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl border border-teal-500/20 bg-teal-500/5">
            <Award className="text-teal-500" size={25} />
            <p className="text-sm md:text-base text-gray-600 dark:text-gray-300">
              Learning Today, Leading Tomorrow.
              <span className="text-teal-500 font-bold ml-1">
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
