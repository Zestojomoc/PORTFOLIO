"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Braces, Database, Server } from "lucide-react";
import Button from "@/components/ui/Button";

export default function Hero() {
  const introductionTechnologies = [
    { name: "Laravel", Icon: Braces },
    { name: "Python", Icon: Server },
    { name: "PostgreSQL", Icon: Database },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 20 },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.96 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 1.0, ease: "easeOut" as const },
    },
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative w-full flex flex-col items-center justify-center pt-24 pb-16 md:pt-32 md:pb-28 overflow-hidden bg-black scroll-mt-20"
    >
      {/* Architectural Ambient Radial Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06),transparent_65%)]"
      />

      {/* Background Vertical Grid Lines & Registration Crosshairs */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none hidden md:block max-w-7xl 2xl:max-w-[1400px] mx-auto px-6 md:px-12"
      >
        <div className="relative w-full h-full">
          <div className="absolute left-1/4 top-0 w-px h-full bg-neutral-900/50" />
          <div className="absolute left-2/4 top-0 w-px h-full bg-neutral-900/50" />
          <div className="absolute left-3/4 top-0 w-px h-full bg-neutral-900/50" />

          {/* Crosshair Registration Marks at Key Grid Intersections */}
          <span className="absolute left-1/4 top-28 -translate-x-1/2 -translate-y-1/2 font-mono text-[11px] leading-none text-neutral-700 select-none">
            +
          </span>
          <span className="absolute left-2/4 top-28 -translate-x-1/2 -translate-y-1/2 font-mono text-[11px] leading-none text-neutral-700 select-none">
            +
          </span>
          <span className="absolute left-3/4 top-28 -translate-x-1/2 -translate-y-1/2 font-mono text-[11px] leading-none text-neutral-700 select-none">
            +
          </span>
          <span className="absolute left-1/4 bottom-24 -translate-x-1/2 translate-y-1/2 font-mono text-[11px] leading-none text-neutral-700 select-none">
            +
          </span>
          <span className="absolute left-3/4 bottom-24 -translate-x-1/2 translate-y-1/2 font-mono text-[11px] leading-none text-neutral-700 select-none">
            +
          </span>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-7xl 2xl:max-w-[1400px] w-full mx-auto px-5 sm:px-6 md:px-12 z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-12 items-center">
          {/* Info Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-8 flex flex-col justify-center space-y-5 md:space-y-7 text-left order-1"
          >
            {/* Headline & Role */}
            <div className="space-y-3 md:space-y-4">
              <motion.h1
                variants={itemVariants}
                className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-display font-extrabold tracking-[-0.04em] md:tracking-tighter leading-[0.95] text-white"
              >
                <span className="block">RONNEL</span>
                <span className="block">
                  JOMOC JR.
                </span>
              </motion.h1>
              <motion.h2
                variants={itemVariants}
                className="text-lg sm:text-xl md:text-2xl font-sans font-light tracking-wide text-neutral-300"
              >
                Junior Full-Stack Web Developer
              </motion.h2>
            </div>

            {/* Bio */}
            <motion.p
              variants={itemVariants}
              className="text-sm md:text-base text-neutral-400 max-w-xl font-light leading-relaxed"
            >
              I&apos;m a junior full-stack web developer based in the Philippines. I build clean, responsive, and easy-to-use web applications for people, businesses, and projects using Laravel, Python, and PostgreSQL.
            </motion.p>

            {/* Core Tech Chips */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-2.5"
              aria-label="Core technologies"
            >
              {introductionTechnologies.map(({ name, Icon }) => (
                <span
                  key={name}
                  className="group inline-flex items-center gap-2 border border-neutral-800 bg-neutral-950/90 px-3.5 py-2 text-[10px] font-mono uppercase tracking-[0.16em] text-neutral-400 hover:border-neutral-500 hover:text-white hover:-translate-y-0.5 transition-all duration-300"
                >
                  <Icon
                    size={14}
                    aria-hidden="true"
                    className="text-neutral-500 group-hover:text-white transition-colors duration-300"
                  />
                  {name}
                </span>
              ))}
            </motion.div>

            {/* CTA Actions */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-1 md:pt-2 w-full sm:w-auto"
            >
              <Button variant="solid" onClick={() => scrollToSection("projects")} className="w-full sm:w-auto">
                View Projects
              </Button>
              <Button variant="outline" onClick={() => scrollToSection("connect")} className="w-full sm:w-auto">
                Let&apos;s Connect
              </Button>
            </motion.div>
          </motion.div>

          {/* Portrait Image Column — Gallery-Grade Architectural Frame */}
          <motion.div
            variants={imageVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-4 flex justify-center lg:justify-end order-2 pt-2 md:pt-0"
          >
            <div className="group relative w-full max-w-[230px] sm:max-w-[330px] md:max-w-[370px] aspect-[3/4]">
              {/* Offset Architectural Shadow Frame */}
              <div
                aria-hidden="true"
                className="absolute inset-0 border border-neutral-800/80 translate-x-3.5 translate-y-3.5 group-hover:translate-x-2 group-hover:translate-y-2 group-hover:border-neutral-600 transition-all duration-700 ease-out z-0 pointer-events-none rounded-sm hidden sm:block"
              />

              {/* Corner Bracket Reticles */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 -left-2 h-3.5 w-3.5 border-t border-l border-neutral-500 group-hover:border-white transition-colors duration-500 z-20"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 -right-2 h-3.5 w-3.5 border-t border-r border-neutral-500 group-hover:border-white transition-colors duration-500 z-20"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 -left-2 h-3.5 w-3.5 border-b border-l border-neutral-500 group-hover:border-white transition-colors duration-500 z-20"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 -right-2 h-3.5 w-3.5 border-b border-r border-neutral-500 group-hover:border-white transition-colors duration-500 z-20"
              />

              {/* Main Portrait Container */}
              <div className="relative w-full h-full bg-neutral-950 border border-neutral-800 group-hover:border-neutral-600 transition-colors duration-500 overflow-hidden rounded-sm z-10">
                <Image
                  src="/portrait.png"
                  alt="Ronnel P. Jomoc Jr."
                  fill
                  preload
                  className="object-cover object-top filter grayscale contrast-115 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-in-out"
                  sizes="(max-width: 640px) 230px, (max-width: 768px) 330px, 370px"
                />

                {/* Subtle Bottom Scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
                />

                {/* Monochrome Plate Caption */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 px-3.5 py-3 flex items-center justify-between gap-2 opacity-80 sm:opacity-0 sm:translate-y-1.5 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-500 ease-out">
                  <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.18em] text-neutral-200">
                    FIG. 01 — RONNEL JOMOC JR.
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>

      {/* Animated Scroll Indicator */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center space-y-2 pointer-events-none z-10">
        <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-600 font-mono">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-neutral-800"
        />
      </div>
    </section>
  );
}
