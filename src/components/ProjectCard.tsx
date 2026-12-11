"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";

interface ProjectCardProps {
  project: ProjectItem;
  idx: number;
  enableLayout?: boolean;
}

const revealViewport = { once: true, amount: 0.08 };

export default function ProjectCard({
  project,
  idx,
  enableLayout = false,
}: ProjectCardProps) {
  const isEven = idx % 2 === 0;
  const normalizedLink = project.link.trim();
  const isExternal = normalizedLink.startsWith("http");
  const isGitHub = normalizedLink.includes("github.com");
  const actionLabel = isGitHub ? "View Source Code" : "Visit Live Site";

  return (
    <motion.article
      layout={enableLayout}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={revealViewport}
      exit={
        enableLayout
          ? {
              opacity: 0,
              y: -16,
              transition: { duration: 0.25, ease: "easeIn" },
            }
          : undefined
      }
      transition={{
        duration: 0.65,
        ease: "easeOut",
        layout: enableLayout ? { duration: 0.4, ease: "easeInOut" } : undefined,
      }}
      className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center ${
        idx > 0 ? "border-t border-neutral-900/90 pt-16 md:pt-24" : ""
      }`}
    >
      {/* Browser / Viewport Showcase Frame */}
      <div
        className={`lg:col-span-7 relative order-1 ${
          isEven ? "lg:order-1" : "lg:order-2"
        }`}
      >
        <a
          href={normalizedLink}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          aria-label={`${actionLabel} — ${project.name}`}
          data-cursor="OPEN"
          className="group block w-full bg-neutral-950 border border-neutral-900 hover:border-neutral-600 rounded-sm overflow-hidden transition-colors duration-500 shadow-[0_24px_60px_rgba(0,0,0,0.7)] hover-target focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
        >
          {/* Minimal 32px Top Chrome Bar */}
          <div className="h-8 px-3.5 bg-[#080808] border-b border-neutral-900 group-hover:border-neutral-800 flex items-center justify-between gap-3 transition-colors duration-500">
            <div
              className="flex items-center gap-1.5 shrink-0"
              aria-hidden="true"
            >
              <span className="h-2 w-2 rounded-full bg-neutral-800 group-hover:bg-neutral-500 transition-colors duration-500" />
              <span className="h-2 w-2 rounded-full bg-neutral-800 group-hover:bg-neutral-600 transition-colors duration-500" />
              <span className="h-2 w-2 rounded-full bg-neutral-800 group-hover:bg-neutral-700 transition-colors duration-500" />
            </div>

            <span className="text-[10px] font-mono tracking-[0.06em] text-neutral-500 group-hover:text-neutral-300 truncate transition-colors duration-300">
              {project.hostLabel}
            </span>

            <span className="text-[10px] font-mono tracking-[0.16em] text-neutral-600 group-hover:text-neutral-400 shrink-0 transition-colors duration-300">
              {project.index}
            </span>
          </div>

          {/* Viewport Image */}
          <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] bg-neutral-950 overflow-hidden">
            <Image
              src={project.image}
              alt={project.name}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-500"
            />
          </div>
        </a>
      </div>

      {/* Typography & Metadata Column */}
      <div
        className={`lg:col-span-5 relative flex flex-col justify-center order-2 ${
          isEven ? "lg:order-2" : "lg:order-1"
        }`}
      >
        {/* Faint Oversized Background Editorial Index */}
        <span
          aria-hidden="true"
          className="pointer-events-none select-none font-display font-extrabold text-[5.5rem] sm:text-[7rem] md:text-[8rem] leading-none tracking-tighter text-white/[0.035] absolute -top-8 sm:-top-10 -right-1 sm:-right-2 z-0"
        >
          {project.index}
        </span>

        <div className="relative z-10">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-4">
            <span className="text-xs font-mono text-neutral-500">
              {project.index}
            </span>
            <span aria-hidden="true" className="h-px w-5 bg-neutral-800" />
            <span className="text-[11px] uppercase tracking-[0.18em] text-neutral-400 font-mono">
              {project.type}
            </span>
          </div>

          <h4 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold uppercase tracking-tight text-white mb-4 sm:mb-5">
            <a
              href={normalizedLink}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              data-cursor="OPEN"
              className="hover-target inline-flex items-center gap-2 hover:text-neutral-300 transition-colors duration-300"
            >
              {project.name}
            </a>
          </h4>

          <p className="text-neutral-400 text-sm md:text-base font-light leading-relaxed mb-6">
            {project.desc}
          </p>

          {/* Stack / Capability Chips */}
          <div className="flex flex-wrap gap-2 mb-7 md:mb-8">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center border border-neutral-800/90 bg-neutral-950 px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.14em] text-neutral-400"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action Link with Animated Arrow & Underline Reveal */}
          <div>
            <a
              href={normalizedLink}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              data-cursor="OPEN"
              className="group relative inline-flex items-center gap-2.5 pb-1.5 text-xs font-mono uppercase tracking-[0.2em] text-white hover-target"
            >
              <span>{actionLabel}</span>
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="transform transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-px w-full bg-neutral-800"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
