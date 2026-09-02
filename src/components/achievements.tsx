"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/data";

export function Achievements() {
  return (
    <section id="achievements" className="w-full py-32 relative">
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
              Milestones.
            </motion.h2>
            <motion.div 
              initial={{ opacity: 0, scaleX: 0 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-0.5 w-24 bg-gradient-to-r from-[var(--color-accent)] to-transparent" 
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.achievements.map((achieve, index) => (
            <motion.div
              key={achieve.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-8 rounded-2xl flex flex-col h-full group hover:bg-surface hover:border-[var(--color-accent)]/20 transition-all duration-300 relative overflow-hidden"
            >
               {/* Decorative gradient */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-accent)]/10 blur-[50px] group-hover:bg-[var(--color-accent)]/20 transition-all duration-500 rounded-bl-full pointer-events-none" />
              
              <div className="flex justify-between items-start mb-6 relative z-10">
                <div className="p-3 bg-background/50 rounded-xl border border-silver/10 text-[var(--color-accent)]">
                  <Award className="w-6 h-6" />
                </div>
                <span className="text-sm font-semibold text-muted bg-background/50 px-3 py-1 rounded-full border border-silver/10">
                  {achieve.year}
                </span>
              </div>
              
              <h3 className="text-xl font-serif font-bold text-foreground mb-2 relative z-10 group-hover:text-[var(--color-accent)] transition-colors">
                {achieve.title}
              </h3>
              <p className="text-sm text-silver font-medium mb-4 relative z-10">
                {achieve.organization}
              </p>
              
              <p className="text-muted font-light text-sm mb-8 flex-grow relative z-10">
                {achieve.description}
              </p>
              
              {achieve.certificate_url && (
                <Link 
                  href={achieve.certificate_url}
                  target="_blank"
                  className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-[var(--color-accent)] hover:text-foreground transition-colors relative z-10 w-max"
                >
                  View Credential <ExternalLink className="w-4 h-4" />
                </Link>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
