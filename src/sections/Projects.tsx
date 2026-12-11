"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

const FEATURED_COUNT = 3;

export default function Projects() {
  const featuredProjects = PROJECTS.slice(0, FEATURED_COUNT);
  const totalCount = String(PROJECTS.length).padStart(2, "0");
  const featuredCount = String(featuredProjects.length).padStart(2, "0");

  return (
    <section
      id="projects"
      className="relative w-full py-20 md:py-28 bg-black border-t border-neutral-900 overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl 2xl:max-w-[1400px] w-full mx-auto px-6 md:px-12 relative">
        {/* Editorial Split Header */}
        <div className="mb-14 md:mb-20 pb-8 border-b border-neutral-900 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-neutral-500 font-mono mb-2 block">
              Selected Work
            </span>
            <h3 className="text-3xl md:text-4xl font-display font-bold tracking-tight text-white uppercase">
              PROJECTS
            </h3>
          </div>

          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-neutral-500">
            {featuredCount} OF {totalCount} FEATURED
          </span>
        </div>

        {/* Featured 3 Projects */}
        <div className="space-y-16 md:space-y-24">
          {featuredProjects.map((project, idx) => (
            <ProjectCard key={project.name} project={project} idx={idx} />
          ))}
        </div>

        {/* Explore All Projects CTA */}
        <div className="mt-16 md:mt-24 pt-12 border-t border-neutral-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <p className="text-sm text-neutral-400 font-light max-w-md leading-relaxed">
            Want to see more? Browse the complete archive of {PROJECTS.length} web
            applications, monitoring systems, and developer utilities.
          </p>

          <Link
            href="/projects"
            data-cursor="VIEW"
            className="group relative overflow-hidden inline-flex items-center justify-center gap-3 px-8 py-4 text-xs font-mono uppercase tracking-widest border border-neutral-800 text-white hover:text-black hover:border-white transition-colors duration-500 hover-target focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white shrink-0"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0"
            />
            <span className="relative z-10 inline-flex items-center gap-3">
              <span>Explore All Projects</span>
              <span className="text-[10px] opacity-60">({totalCount})</span>
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
