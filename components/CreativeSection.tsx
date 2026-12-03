
"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const artworks = [
  { id: 1, title: "Shree Krishna", category: "Painting", image: "/artwork/krishna.png", link: "https://www.instagram.com/art.ofwork/p/DAl4MJOolD5/" },
  { id: 2, title: "Ganpati Bappa", category: "Painting", image: "/artwork/art2.png", link: "https://www.instagram.com/art.ofwork/p/C94KmHMoM8A/" },
  { id: 3, title: "Artwork 03", category: "Painting", image: "/artwork/art3.png", link: "https://www.instagram.com/art.ofwork/p/DE7yoieojKC/" },
  { id: 4, title: "Artwork 04", category: "Painting", image: "/artwork/art4.png", link: "https://www.instagram.com/art.ofwork/p/DNBWBulIj3t/" },
  { id: 5, title: "Artwork 05", category: "Painting", image: "/artwork/art5.png", link: "https://www.instagram.com/art.ofwork/p/DG6DSQCIueY/" },
  { id: 6, title: "Artwork 06", category: "Painting", image: "/artwork/art6.png", link: "https://www.instagram.com/art.ofwork/p/DLwbOYSo6F3/" },
  { id: 7, title: "Artwork 07", category: "Painting", image: "/artwork/art7.png", link: "https://www.instagram.com/art.ofwork/p/C-fM_0hoFJs/" },
  { id: 8, title: "Artwork 08", category: "Painting", image: "/artwork/art8.png", link: "https://www.instagram.com/art.ofwork/p/DLnWdC_oqY6/" },
  { id: 9, title: "Artwork 09", category: "Painting", image: "/artwork/art9.png", link: "https://www.instagram.com/art.ofwork/p/C99UPA-oHpn/" },
  { id: 10, title: "Artwork 10", category: "Painting", image: "/artwork/art10.png", link: "https://www.instagram.com/art.ofwork/p/DH-_9guIH25/" },
  { id: 11, title: "Artwork 11", category: "Painting", image: "/artwork/art11.png", link: "https://www.instagram.com/art.ofwork/p/C95I-I8o0bC/" },
  { id: 12, title: "Artwork 12", category: "Painting", image: "/artwork/art12.png", link: "https://www.instagram.com/art.ofwork/p/C95I-I8o0bC/" },
  { id: 13, title: "Mandala Art 01", category: "Mandala", image: "/artwork/art13.png", link: "https://www.instagram.com/art.ofwork/reel/C-KfiN2oG-8/" },
  { id: 14, title: "Mandala Art 02", category: "Mandala", image: "/artwork/art14.png", link: "https://www.instagram.com/art.ofwork/p/DLhrCPnoGON/" },
  { id: 15, title: "Clay Ganpati 01", category: "Clay Art", image: "/artwork/art15.png", link: "https://www.instagram.com/art.ofwork/p/DKe0LSiTn2Y/" },
  { id: 16, title: "Clay Ganpati 02", category: "Clay Art", image: "/artwork/art16.png", link: "https://www.instagram.com/art.ofwork/p/DBGTV2KIcYV/" },
];

const categories = ["All", "Painting", "Mandala", "Clay Art"];

export default function CreativeSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredArtworks =
    activeCategory === "All"
      ? artworks
      : artworks.filter((art) => art.category === activeCategory);

  const ArtworkCards = ({ duplicate = false }: { duplicate?: boolean }) => (
    <div
      className="flex shrink-0 gap-4 pr-4"
      aria-hidden={duplicate ? true : undefined}
    >
      {filteredArtworks.map((art) => (
        <a
          key={`${duplicate ? "duplicate-" : ""}${art.id}`}
          href={art.link}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={duplicate ? -1 : 0}
          className="group relative block w-40 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400 hover:shadow-lg dark:border-white/10 dark:bg-white/5 sm:w-48"
        >
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={art.image}
              alt={art.title}
              fill
              sizes="192px"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

            <div className="absolute bottom-2 left-2 right-2">
              <p className="text-[10px] font-medium text-cyan-300">
                {art.category}
              </p>
              <h3 className="truncate text-xs font-semibold text-white">
                {art.title}
              </h3>
            </div>
          </div>
        </a>
      ))}
    </div>
  );

  return (
    <section
      id="creative"
      className="relative overflow-hidden bg-slate-50 px-5 py-12 text-slate-900 transition-colors duration-500 dark:bg-[#080f1c] dark:text-white md:px-10 md:py-14"
    >
      {/* Subtle background accents */}
      <div className="pointer-events-none absolute -left-20 top-10 h-48 w-48 rounded-full bg-cyan-400/10 blur-[90px]" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-48 w-48 rounded-full bg-teal-400/10 blur-[90px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-7 text-center"
        >
          <span className="mb-3 inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-medium tracking-wider text-cyan-700 dark:text-cyan-300">
            ✦ MY CREATIVE SIDE
          </span>

          <h2 className="text-3xl font-bold md:text-5xl">
            Beyond the{" "}
            <span className="bg-gradient-to-r from-cyan-500 to-teal-500 bg-clip-text text-transparent">
              Code
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600 dark:text-gray-400">
            Creativity is not limited to coding. I love expressing my
            imagination through sketches, colors, clay art and artwork.
          </p>
        </motion.div>

        {/* Category Filters */}
        <div className="mb-6 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-5 py-2 text-xs font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "border-cyan-500 bg-cyan-500 text-white dark:border-cyan-400 dark:bg-cyan-400 dark:text-[#080f1c]"
                  : "border-slate-300 bg-white text-slate-600 hover:border-cyan-400 hover:text-cyan-600 dark:border-white/10 dark:bg-white/5 dark:text-gray-300 dark:hover:text-cyan-300"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Auto-moving Gallery */}
        <div className="group relative overflow-hidden">

          {/* Left fade */}
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-8 bg-gradient-to-r from-slate-50 to-transparent dark:from-[#080f1c]" />

          {/* Right fade */}
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-8 bg-gradient-to-l from-slate-50 to-transparent dark:from-[#080f1c]" />

          <div className="creative-marquee flex w-max">
            <ArtworkCards />
            <ArtworkCards duplicate />
          </div>
        </div>

        <p className="mt-3 text-center text-[11px] text-slate-400 dark:text-gray-500">
          Hover to pause · Click to explore
        </p>
      </div>
    </section>
  );
}
