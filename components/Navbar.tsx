
"use client";

import React, { useState, useEffect } from "react";
import { Link } from "react-scroll/modules";
import { useTheme } from "next-themes";
import { RiMoonFill, RiSunLine } from "react-icons/ri";
import { IoMdMenu, IoMdClose } from "react-icons/io";
import { motion, AnimatePresence } from "framer-motion";

import {
  Home,
  UserRound,
  Code2,
  BriefcaseBusiness,
  GraduationCap,
  Sparkles,
  Mail,
  FileText,
  Wrench,
} from "lucide-react";

interface NavItem {
  label: string;
  page: string;
  icon: React.ElementType;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", page: "home", icon: Home },
  { label: "About", page: "about", icon: UserRound },
  { label: "Skills", page: "skills", icon: Wrench },
  { label: "Projects", page: "projects", icon: Code2 },
  { label: "Experience", page: "experience", icon: BriefcaseBusiness },
  { label: "Certificates", page: "certifications", icon: GraduationCap },
  { label: "Creative", page: "creative", icon: Sparkles },
  { label: "Contact", page: "contact", icon: Mail },
];

export default function Navbar() {
  const { systemTheme, theme, setTheme } = useTheme();
  const currentTheme = theme === "system" ? systemTheme : theme;
  const isDark = currentTheme === "dark";

  const [navbar, setNavbar] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      setScrolled(window.scrollY > 25);

      let current = "home";

      NAV_ITEMS.forEach((item) => {
        const element = document.getElementById(item.page);

        if (element && element.getBoundingClientRect().top <= 160) {
          current = item.page;
        }
      });

      setActiveSection(current);
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setNavbar(false);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("keydown", handleEscape);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMenu = () => setNavbar(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-teal-500/15 bg-white/85 shadow-lg shadow-black/5 backdrop-blur-2xl dark:bg-[#080f1c]/90"
            : "border-b border-transparent bg-white/60 backdrop-blur-xl dark:bg-[#080f1c]/65"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* Logo */}
          <Link
            to="home"
            smooth
            duration={500}
            offset={-80}
            onClick={closeMenu}
            className="group flex shrink-0 cursor-pointer items-center gap-2"
          >
            <motion.div
              whileHover={{ rotate: -6, scale: 1.06 }}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-blue-500 shadow-lg shadow-teal-500/20"
            >
              <span className="text-lg font-black text-white">B</span>
            </motion.div>

            <div className="flex flex-col leading-none">
              <span className="text-[16px] font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-lg">
                Bhakti Jadhav<span className="text-teal-500">.</span>
              </span>

              <span className="mt-1 text-[9px] font-semibold uppercase tracking-[2.5px] text-gray-500 dark:text-gray-400">
                Software Engineer
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-0.5 xl:flex">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                to={item.page}
                spy
                smooth
                offset={-85}
                duration={500}
                onClick={() => setActiveSection(item.page)}
                className={`relative cursor-pointer rounded-full px-2.5 py-2 text-[12px] font-semibold transition-all duration-300 2xl:px-3 2xl:text-[13px] ${
                  activeSection === item.page
                    ? "text-teal-600 dark:text-teal-400"
                    : "text-gray-600 hover:text-teal-600 dark:text-gray-300 dark:hover:text-teal-400"
                }`}
              >
                {item.label}

                {activeSection === item.page && (
                  <motion.span
                    layoutId="desktopNavActive"
                    className="absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-teal-400 to-cyan-500"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 30,
                    }}
                  />
                )}
              </Link>
            ))}

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 flex items-center gap-1.5 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-teal-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-teal-500/30"
            >
              <FileText size={15} />
              Resume
            </a>
          </nav>

          {/* Right Controls */}
          <div className="flex shrink-0 items-center gap-2">

            {/* Theme Toggle */}
            {mounted && (
              <motion.button
                whileHover={{ scale: 1.08, rotate: 8 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setTheme(isDark ? "light" : "dark")}
                aria-label="Toggle theme"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-teal-500/20 bg-teal-500/10 text-teal-600 transition-all hover:bg-teal-500 hover:text-white dark:text-teal-400"
              >
                {isDark ? (
                  <RiSunLine size={20} />
                ) : (
                  <RiMoonFill size={19} />
                )}
              </motion.button>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setNavbar((prev) => !prev)}
              aria-label={navbar ? "Close menu" : "Open menu"}
              aria-expanded={navbar}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-teal-500/20 bg-teal-500/10 text-teal-600 transition-all hover:bg-teal-500 hover:text-white dark:text-teal-400 xl:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={navbar ? "close" : "menu"}
                  initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                  transition={{ duration: 0.15 }}
                >
                  {navbar ? <IoMdClose size={23} /> : <IoMdMenu size={23} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {navbar && (
            <motion.div
              initial={{ opacity: 0, y: -12, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -12, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="overflow-hidden border-t border-teal-500/15 bg-white/95 shadow-xl shadow-black/5 backdrop-blur-2xl dark:bg-[#080f1c]/[0.97] xl:hidden"
            >
              <nav className="mx-auto max-w-2xl px-4 pb-5 pt-4 sm:px-6">
                <p className="mb-3 px-2 text-[10px] font-bold uppercase tracking-[2.5px] text-gray-400 dark:text-gray-500">
                  Navigation
                </p>

                <div className="grid grid-cols-2 gap-2">
                  {NAV_ITEMS.map((item, index) => {
                    const Icon = item.icon;
                    const active = activeSection === item.page;

                    return (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.035 }}
                      >
                        <Link
                          to={item.page}
                          spy
                          smooth
                          offset={-75}
                          duration={500}
                          onClick={() => {
                            setActiveSection(item.page);
                            closeMenu();
                          }}
                          className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-3 text-[13px] font-semibold transition-all duration-200 ${
                            active
                              ? "border-teal-500/30 bg-teal-500/10 text-teal-600 dark:text-teal-400"
                              : "border-gray-200/80 bg-gray-50/70 text-gray-700 hover:border-teal-500/30 hover:bg-teal-500/5 dark:border-white/5 dark:bg-white/[0.03] dark:text-gray-300"
                          }`}
                        >
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                              active
                                ? "bg-teal-500/15 text-teal-600 dark:text-teal-400"
                                : "bg-gray-200/70 text-gray-500 dark:bg-white/5 dark:text-gray-400"
                            }`}
                          >
                            <Icon size={17} />
                          </span>

                          {item.label}

                          {active && (
                            <span className="ml-auto h-1.5 w-1.5 rounded-full bg-teal-500" />
                          )}
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Mobile Resume Button */}
                <motion.a
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-teal-500/20 transition-all hover:shadow-teal-500/30"
                >
                  <FileText size={18} />
                  View My Resume
                </motion.a>

                <div className="mt-4 flex items-center justify-center gap-2">
                  <span className="h-px w-8 bg-teal-500/30" />
                  <p className="text-[10px] font-medium tracking-widest text-gray-400 dark:text-gray-500">
                    BHAKTI JADHAV · PORTFOLIO
                  </p>
                  <span className="h-px w-8 bg-teal-500/30" />
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Menu Backdrop */}
      <AnimatePresence>
        {navbar && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMenu}
            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-[2px] xl:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}
