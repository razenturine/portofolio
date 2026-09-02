"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { cn } from "@/lib/utils";

// Mock data until Supabase is integrated
const MOCK_PROJECTS = [
  {
    id: "1",
    title: "Opera of the Heavens",
    slug: "opera-heavens",
    description: "A theatrical booking platform built with Next.js and Supabase.",
    category: "Fullstack Web",
    year: "2025",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    github_url: "https://github.com",
    live_url: "https://example.com",
    thumbnail: "/images/project-1-placeholder.png",
  },
  {
    id: "2",
    title: "Hydro Analytics",
    slug: "hydro-analytics",
    description: "Real-time data visualization dashboard for aquatic research.",
    category: "Data Visualization",
    year: "2024",
    technologies: ["React", "D3.js", "Node.js", "PostgreSQL"],
    github_url: "https://github.com",
    live_url: "https://example.com",
    thumbnail: "/images/project-2-placeholder.png",
  },
  {
    id: "3",
    title: "Fontaine Design System",
    slug: "fontaine-design",
    description: "An elegant, accessible, and highly customizable UI component library.",
    category: "UI/UX & Frontend",
    year: "2024",
    technologies: ["Figma", "React", "Radix UI", "Framer Motion"],
    github_url: "https://github.com",
    live_url: "https://example.com",
    thumbnail: "/images/project-3-placeholder.png",
  },
];

export function Projects() {
  return (
    <section id="projects" className="w-full py-32 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-6 md:space-y-0">
          <div className="space-y-4">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-serif font-bold text-foreground"
            >
              Selected Works.
            </motion.h2>
            <motion.div 
              initial={{ opacity: 0, scaleX: 0 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-0.5 w-24 bg-gradient-to-r from-[var(--color-accent)] to-transparent" 
            />
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link href="/projects" className="group flex items-center gap-2 text-sm font-medium text-muted hover:text-[var(--color-accent)] transition-colors">
              View all projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {MOCK_PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className={cn(
                "group flex flex-col rounded-2xl bg-surface border border-silver/5 overflow-hidden",
                "hover:border-silver/20 hover:shadow-[0_0_40px_rgba(109,216,255,0.05)] transition-all duration-500",
                index === 0 ? "lg:col-span-2 lg:flex-row" : "" // First project is featured
              )}
            >
              {/* Thumbnail Container */}
              <Link 
                href={`/projects/${project.slug}`}
                className={cn(
                  "relative block overflow-hidden bg-background/50",
                  index === 0 ? "lg:w-3/5 min-h-[300px] lg:min-h-full" : "w-full aspect-[4/3]"
                )}
              >
                {/* Fallback image placeholder to prevent Next.js build errors */}
                <div className="absolute inset-0 flex items-center justify-center bg-surface">
                   <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent)]/5 to-transparent mix-blend-overlay"></div>
                   <span className="text-muted/50 font-serif text-xl tracking-widest uppercase">Project Preview</span>
                </div>
                
                {/* When actual images are ready, we will use this:
                <Image
                  src={project.thumbnail}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                */}
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-background)]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </Link>

              {/* Content */}
              <div className={cn(
                "flex flex-col justify-center p-6 md:p-8 lg:p-10",
                index === 0 ? "lg:w-2/5" : "w-full"
              )}>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
                    {project.category}
                  </span>
                  <span className="text-sm font-medium text-muted">
                    {project.year}
                  </span>
                </div>

                <Link href={`/projects/${project.slug}`}>
                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-3 group-hover:text-[var(--color-accent)] transition-colors">
                    {project.title}
                  </h3>
                </Link>

                <p className="text-muted font-light leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                  {project.technologies.map(tech => (
                    <span key={tech} className="text-xs font-medium px-2.5 py-1 rounded-sm bg-background border border-silver/10 text-muted">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-silver/5">
                  <Link 
                    href={`/projects/${project.slug}`}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-foreground bg-background rounded-full hover:bg-[var(--color-accent)] hover:text-[var(--color-background)] transition-colors"
                  >
                    Case Study
                  </Link>
                  <Link 
                    href={project.github_url}
                    target="_blank"
                    className="p-2 text-muted hover:text-foreground transition-colors bg-background rounded-full hover:bg-surface border border-silver/10"
                    aria-label="GitHub Repository"
                  >
                    <FaGithub className="w-4 h-4" />
                  </Link>
                  <Link 
                    href={project.live_url}
                    target="_blank"
                    className="p-2 text-muted hover:text-foreground transition-colors bg-background rounded-full hover:bg-surface border border-silver/10"
                    aria-label="Live Demo"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
