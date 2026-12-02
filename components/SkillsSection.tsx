
"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  SiReact, SiNextdotjs, SiNodedotjs, SiMysql,
  SiPython, SiPowerbi, SiGooglecloud, SiWordpress,
  SiPhp, SiShopify, SiTensorflow, SiPandas, SiNumpy,
} from "react-icons/si";

const skills = [
  { name: "React.js", icon: SiReact, color: "#61DBFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
  { name: "Node.js", icon: SiNodedotjs, color: "#68A063" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "Python", icon: SiPython, color: "#FFD43B" },
  { name: "Power BI", icon: SiPowerbi, color: "#F2C811" },
  { name: "GCP", icon: SiGooglecloud, color: "#4285F4" },
  { name: "WordPress", icon: SiWordpress, color: "#21759B" },
  { name: "PHP", icon: SiPhp, color: "#8892BE" },
  { name: "Shopify", icon: SiShopify, color: "#95BF47" },
  { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00" },
  { name: "Pandas", icon: SiPandas, color: "#E0AAFF" },
  { name: "NumPy", icon: SiNumpy, color: "#4DABCF" },
];

const SkillsSection = () => {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-neutral-100 px-5 py-16 dark:bg-[#080f1c] sm:px-8"
    >
      <div className="pointer-events-none absolute left-1/4 top-10 h-60 w-60 rounded-full bg-teal-500/10 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-5xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-teal-500">
            What I Work With
          </span>

          <h2 className="mt-2 text-3xl font-extrabold text-neutral-900 sm:text-4xl dark:text-white">
            My{" "}
            <span className="bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>

          <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-teal-500" />
        </motion.div>

        {/* Compact Skill Pills */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8, y: 15 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                whileHover={{ y: -5, scale: 1.06 }}
                className="group flex cursor-pointer items-center gap-2.5 rounded-xl border border-neutral-200 bg-white/80 px-4 py-3 shadow-sm transition-all duration-300 hover:border-teal-500/50 hover:bg-teal-500/5 hover:shadow-lg hover:shadow-teal-500/10 dark:border-gray-700 dark:bg-white/[0.04] dark:hover:bg-teal-500/10"
              >
                <Icon
                  size={23}
                  style={{ color: skill.color }}
                  className="transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
                />

                <span className="text-sm font-semibold text-neutral-700 transition-colors group-hover:text-teal-600 dark:text-gray-200 dark:group-hover:text-teal-400">
                  {skill.name}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Caption */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-8 text-center text-sm text-neutral-500 dark:text-gray-400"
        >
          Development <span className="mx-2 text-teal-500">✦</span>
          Cloud <span className="mx-2 text-teal-500">✦</span>
          Data & AI
        </motion.p>

      </div>
    </section>
  );
};

export default SkillsSection;
