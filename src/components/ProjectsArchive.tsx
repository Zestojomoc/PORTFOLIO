import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

export default function ProjectsArchive() {
  const countLabel = `${String(PROJECTS.length).padStart(2, "0")} ${
    PROJECTS.length === 1 ? "WORK" : "WORKS"
  }`;

  return (
    <section className="relative w-full min-h-screen pt-32 pb-24 md:pt-36 md:pb-32 bg-black overflow-hidden">
      <div className="max-w-7xl 2xl:max-w-[1400px] w-full mx-auto px-6 md:px-12 relative">
        {/* Back to Home */}
        <div className="mb-10">
          <Link
            href="/#projects"
            data-cursor="BACK"
            className="group relative overflow-hidden inline-flex items-center gap-2.5 border border-white bg-white px-5 py-2.5 text-xs font-mono font-medium uppercase tracking-[0.2em] text-black transition-colors duration-300 hover:bg-transparent hover:text-white hover-target focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <ArrowLeft
              size={14}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Editorial Split Header */}
        <div className="mb-14 md:mb-20 pb-8 border-b border-neutral-900 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-neutral-500 font-mono mb-2 block">
              Project Archive
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-white uppercase leading-[0.95]">
              ALL PROJECTS
            </h1>
          </div>

          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-neutral-500">
            {countLabel}
          </span>
        </div>

        {/* All Projects List */}
        <div className="space-y-16 md:space-y-24">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.name} project={project} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
