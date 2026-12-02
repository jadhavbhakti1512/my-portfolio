
"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Code2,
  GraduationCap,
  MapPin,
  ArrowUpRight,
  Download,
  Sparkles,
  Laptop,
  Terminal,
  Braces,
} from "lucide-react";

const floatingIcons = [
  { Icon: Code2, top: "8%", left: "8%", delay: 0 },
  { Icon: Laptop, top: "25%", right: "2%", delay: 1 },
  { Icon: Terminal, bottom: "15%", left: "5%", delay: 2 },
  { Icon: Braces, bottom: "8%", right: "10%", delay: 0.5 },
];

const AboutSection = () => {
  return (
    <section
      id="about"
      className="relative py-24 md:py-32 overflow-hidden bg-white dark:bg-[#080f1c]"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-teal-500/10 rounded-full blur-[130px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[130px]" />

      {/* Moving Background Particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-teal-500/40"
          style={{
            left: `${(i * 17 + 7) % 100}%`,
            top: `${(i * 23 + 10) % 100}%`,
          }}
          animate={{
            y: [0, -35, 0],
            opacity: [0.2, 1, 0.2],
            scale: [1, 1.7, 1],
          }}
          transition={{
            duration: 4 + (i % 3),
            repeat: Infinity,
            delay: i * 0.3,
          }}
        />
      ))}

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-2 text-teal-500 mb-4">
            <Sparkles size={17} />
            <span className="uppercase tracking-[5px] text-sm font-semibold">
              Discover My Journey
            </span>
            <Sparkles size={17} />
          </div>

          <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white">
            About{" "}
            <span className="bg-gradient-to-r from-teal-400 via-cyan-500 to-blue-500 bg-clip-text text-transparent">
              Me
            </span>
          </h2>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 90 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="h-1 bg-gradient-to-r from-teal-400 to-cyan-500 mx-auto mt-6 rounded-full"
          />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-teal-500/30 bg-teal-500/10 text-teal-500 mb-7"
            >
              <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
              Software Engineer | Pune, India
            </motion.div>

            <h3 className="text-3xl md:text-5xl font-bold leading-tight text-gray-900 dark:text-white mb-7">
              Hello, I'm
              <br />
              <span className="bg-gradient-to-r from-teal-400 via-cyan-500 to-blue-500 bg-clip-text text-transparent">
                Bhakti Jadhav
              </span>
              <br />
              <span className="text-2xl md:text-3xl text-gray-700 dark:text-gray-300">
                Building Ideas Into Reality.
              </span>
            </h3>

            <p className="text-gray-600 dark:text-gray-400 leading-8 mb-5">
              I am a passionate and self-motivated Software Engineer
              based in Pune, with a strong interest in creating modern,
              responsive, and user-friendly web applications.
            </p>

            <p className="text-gray-600 dark:text-gray-400 leading-8 mb-5">
              I graduated with a B.Tech in Computer Science from
              RCPIT, Shirpur, in 2023. Since then, I have been
              continuously learning, exploring new technologies,
              and developing my technical skills.
            </p>

            <p className="text-gray-600 dark:text-gray-400 leading-8 mb-8">
              I enjoy working with React.js, Next.js, JavaScript,
              PHP, WordPress, and modern web technologies.
              My goal is to keep growing, solve real-world problems,
              and build meaningful digital experiences.
            </p>

            {/* Information Cards */}
            <div className="grid grid-cols-2 gap-4 mb-9">

              <motion.div
                whileHover={{ y: -7, scale: 1.03 }}
                className="group p-5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-white/[0.03] hover:border-teal-500/60 transition-all"
              >
                <GraduationCap
                  size={28}
                  className="text-teal-500 mb-3 group-hover:rotate-12 transition-transform"
                />
                <h4 className="font-bold text-gray-900 dark:text-white">
                  Education
                </h4>
                <p className="text-sm text-gray-500 mt-1">
                  B.Tech Computer Science
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -7, scale: 1.03 }}
                className="group p-5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-white/[0.03] hover:border-teal-500/60 transition-all"
              >
                <MapPin
                  size={28}
                  className="text-teal-500 mb-3 group-hover:-translate-y-1 transition-transform"
                />
                <h4 className="font-bold text-gray-900 dark:text-white">
                  Location
                </h4>
                <p className="text-sm text-gray-500 mt-1">
                  Pune, Maharashtra
                </p>
              </motion.div>

            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4">

              <motion.a
                whileHover={{ scale: 1.06, y: -3 }}
                whileTap={{ scale: 0.95 }}
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-semibold shadow-lg shadow-teal-500/20"
              >
                <Download size={19} />
                View Resume
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.06, y: -3 }}
                whileTap={{ scale: 0.95 }}
                href="#projects"
                className="flex items-center gap-2 px-7 py-3.5 rounded-xl border border-teal-500 text-teal-500 font-semibold hover:bg-teal-500 hover:text-white transition-all"
              >
                My Projects
                <ArrowUpRight size={19} />
              </motion.a>

            </div>
          </motion.div>

          {/* RIGHT IMAGE AREA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative flex justify-center items-center min-h-[500px]"
          >

            {/* Rotating Outer Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute w-[350px] h-[350px] md:w-[470px] md:h-[470px] rounded-full border border-dashed border-teal-500/40"
            >
              <div className="absolute top-10 left-1/2 w-4 h-4 bg-teal-500 rounded-full shadow-lg shadow-teal-500/50" />
              <div className="absolute bottom-10 right-10 w-3 h-3 bg-cyan-400 rounded-full" />
            </motion.div>

            {/* Inner Ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute w-[310px] h-[310px] md:w-[400px] md:h-[400px] rounded-full border-2 border-teal-500/20"
            />

            {/* Image Glow */}
            <div className="absolute w-[270px] h-[350px] md:w-[350px] md:h-[420px] rounded-full bg-gradient-to-tr from-teal-500/30 to-cyan-500/20 blur-3xl" />

            {/* Profile Image */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-[260px] h-[340px] md:w-[340px] md:h-[420px] rounded-[48%_48%_25px_25px] overflow-hidden border-2 border-teal-500/60 shadow-2xl shadow-teal-500/20"
            >
              <Image
                src="/Gemini_Generated_Image_byoxjbbyoxjbbyox.png"
                alt="Bhakti Jadhav"
                fill
                priority
                sizes="(max-width: 768px) 260px, 340px"
                className="object-cover object-center"
              />
            </motion.div>

            {/* Floating Tech Icons */}
            {floatingIcons.map(({ Icon, top, left, right, bottom, delay }, i) => (
              <motion.div
                key={i}
                style={{ top, left, right, bottom }}
                animate={{
                  y: [0, -18, 0],
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 4,
                  delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute z-20 p-4 rounded-2xl bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border border-teal-500/30 shadow-xl shadow-teal-500/10"
              >
                <Icon size={27} className="text-teal-500" />
              </motion.div>
            ))}

            {/* Floating Experience Badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute bottom-5 right-0 md:right-5 z-30 p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-teal-500/10 flex items-center justify-center">
                  <Code2 className="text-teal-500" size={25} />
                </div>
                <div>
                  <p className="font-bold text-gray-900 dark:text-white">
                    Developer
                  </p>
                  <p className="text-xs text-gray-500">
                    Always Learning
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Top Badge */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute top-5 right-0 md:right-5 z-30 px-4 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-xl"
            >
              <p className="font-bold text-lg">2023</p>
              <p className="text-xs">Graduate</p>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
