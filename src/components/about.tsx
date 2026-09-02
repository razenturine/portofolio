"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/data";
import { Code2, Compass, Layers, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const STATS = [
  { label: "Projects", value: "20+", icon: Layers },
  { label: "Technologies", value: "15+", icon: Code2 },
  { label: "Achievements", value: "5", icon: Sparkles },
  { label: "Years Exp.", value: "3+", icon: Compass },
];

export function About() {
  return (
    <section id="about" className="w-full py-32 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left: Text Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
                Beyond The Surface.
              </h2>
              <div className="h-0.5 w-24 bg-gradient-to-r from-[var(--color-accent)] to-transparent" />
            </div>

            <div className="space-y-6 text-muted font-light leading-relaxed text-lg">
              {siteConfig.about.paragraphs.map((paragraph, i) => (
                <p key={i}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Right: Stats Grid */}
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {STATS.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={cn(
                  "glass p-6 md:p-8 rounded-2xl flex flex-col justify-between aspect-square group relative overflow-hidden",
                  "hover:border-silver/30 hover:bg-surface transition-all duration-500"
                )}
              >
                {/* Decorative radial gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent)]/0 to-[var(--color-accent)]/0 group-hover:from-[var(--color-accent)]/10 group-hover:to-transparent transition-all duration-500" />
                
                <stat.icon className="w-8 h-8 text-[var(--color-accent)] mb-4" />
                <div>
                  <h3 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-2">
                    {stat.value}
                  </h3>
                  <p className="text-sm font-medium text-muted uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
