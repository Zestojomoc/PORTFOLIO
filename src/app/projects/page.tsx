import type { Metadata } from "next";
import ProjectsArchive from "@/components/ProjectsArchive";

export const metadata: Metadata = {
  title: "Projects — Ronnel Jomoc Jr.",
  description:
    "Complete archive of web applications, structural monitoring systems, and developer utilities built by Ronnel Jomoc Jr.",
};

export default function ProjectsPage() {
  return <ProjectsArchive />;
}
