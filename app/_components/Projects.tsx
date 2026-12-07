"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionTitle from "./SectionTitle";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import { Button } from "@/components/ui/button";

const visibility = (i: number) => {
  if (i < 3) return "";
  if (i < 4) return "hidden md:block";
  if (i < 6) return "hidden lg:block";
  return "hidden";
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Projects by Abubeker",
  itemListElement: projects.map((project, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "CreativeWork",
      name: project.title,
      description: project.description,
      ...(project.liveLink && { url: project.liveLink }),
    },
  })),
};

const Projects = () => {
  return (
    <section id="experience" className="py-20 bg-background w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-16 items-center">
        <div className="text-center">
          <SectionTitle title="Experience" subtitle="Professional" />
          <motion.p
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-muted-foreground mt-4 max-w-2xl mx-auto"
          >
            Projects I&apos;ve built or contributed to.
          </motion.p>
        </div>

        <ul className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <li key={project.title} className={visibility(i)}>
              <ProjectCard project={project} minimal />
            </li>
          ))}
        </ul>

        <Button asChild className="rounded-xs gap-2">
          <Link href="/projects">
            All Projects
            <ArrowRight />
          </Link>
        </Button>
      </div>
    </section>
  );
};

export default Projects;
