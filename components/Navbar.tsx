
"use client";

import React, { useState, useEffect } from "react";
import { Link } from "react-scroll/modules";
import { useTheme } from "next-themes";
import { RiMoonFill, RiSunLine } from "react-icons/ri";
import { IoMdMenu, IoMdClose } from "react-icons/io";
import { motion, AnimatePresence } from "framer-motion";

interface NavItem {
  label: string;
  page?: string;
  href?: string;
}

const NAV_ITEMS: Array<NavItem> = [
  { label: "Home", page: "home" },
  { label: "About Me", page: "about" },
  { label: "Projects", page: "projects" },
  { label: "Experience", page: "experience" },
  { label: "Certifications", page: "certifications" },
  { label: "Resume", href: "/resume.pdf" },
];

export default function Navbar() {
  const { systemTheme, theme, setTheme } = useTheme();
  const currentTheme = theme === "system" ? systemTheme : theme;

  const [navbar, setNavbar] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = NAV_ITEMS
        .filter((item) => item.page)
        .map((item) => item.page as string);

      let current = "home";

      sections.forEach((section) => {
        const element = document.getElementById(section);

        if (element && window.scrollY >= element.offsetTop - 150) {
          current = section;
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? "border-teal-500/20 bg-white/90 shadow-lg shadow-black/5 backdrop-blur-xl dark:bg-[#080f1c]/90"
          : "border-neutral-200 bg-neutral-100/90 dark:border-gray-800 dark:bg-[#080f1c]/80"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">

        {/* Logo */}
        <Link
          to="home"
          smooth={true}
          duration={500}
          className="cursor-pointer"
          onClick={() => setNavbar(false)}
        >
          <motion.h2
            whileHover={{ scale: 1.04 }}
            className="text-2xl font-extrabold tracking-tight"
          >
            <span className="bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500 bg-clip-text text-transparent">
              Bhakti Jadhav
            </span>
            <span className="text-teal-500">.</span>
          </motion.h2>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) =>
            item.page ? (
              <Link
                key={item.label}
                to={item.page}
                spy={true}
                smooth={true}
                offset={-90}
                duration={500}
                onClick={() => setActiveSection(item.page!)}
                className={`relative cursor-pointer rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-300 ${
                  activeSection === item.page
                    ? "text-teal-600 dark:text-teal-400"
                    : "text-neutral-600 hover:text-teal-500 dark:text-gray-300 dark:hover:text-teal-400"
                }`}
              >
                {item.label}

                {activeSection === item.page && (
                  <motion.span
                    layoutId="navUnderline"
                    className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500"
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )}
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg px-3 py-2 text-sm font-medium text-neutral-600 transition-colors hover:text-teal-500 dark:text-gray-300 dark:hover:text-teal-400"
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3">

          {/* Theme Toggle */}
          {mounted && (
            <motion.button
              whileHover={{ rotate: 15, scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() =>
                setTheme(currentTheme === "dark" ? "light" : "dark")
              }
              aria-label="Toggle theme"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-teal-500/20 bg-teal-500/10 text-teal-600 transition-colors hover:bg-teal-500 hover:text-white dark:text-teal-400"
            >
              {currentTheme === "dark" ? (
                <RiSunLine size={21} />
              ) : (
                <RiMoonFill size={21} />
              )}
            </motion.button>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setNavbar(!navbar)}
            aria-label="Toggle navigation menu"
            aria-expanded={navbar}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-teal-500/20 bg-teal-500/10 text-teal-600 transition-colors hover:bg-teal-500 hover:text-white dark:text-teal-400 md:hidden"
          >
            {navbar ? (
              <IoMdClose size={25} />
            ) : (
              <IoMdMenu size={25} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {navbar && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-teal-500/10 bg-white/95 backdrop-blur-xl dark:bg-[#080f1c]/95 md:hidden"
          >
            <nav className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-5">
              {NAV_ITEMS.map((item, index) =>
                item.page ? (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.06 }}
                  >
                    <Link
                      to={item.page}
                      spy={true}
                      smooth={true}
                      offset={-90}
                      duration={500}
                      onClick={() => {
                        setActiveSection(item.page!);
                        setNavbar(false);
                      }}
                      className={`block cursor-pointer rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                        activeSection === item.page
                          ? "bg-teal-500/10 text-teal-600 dark:text-teal-400"
                          : "text-neutral-700 hover:bg-teal-500/10 hover:text-teal-500 dark:text-gray-300"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setNavbar(false)}
                    className="rounded-xl px-4 py-3 text-sm font-medium text-neutral-700 transition-colors hover:bg-teal-500/10 hover:text-teal-500 dark:text-gray-300"
                  >
                    {item.label}
                  </a>
                )
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
