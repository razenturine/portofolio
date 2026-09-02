"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/data";

export function Skills() {
  return (
    <section id="skills" className="w-full py-32 bg-surface/50 border-y border-[rgba(216,225,240,0.05)] relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[var(--color-primary)] rounded-full blur-[150px] opacity-20 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center space-y-4 mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-serif font-bold text-foreground"
          >
            Technical Arsenal.
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-0.5 w-24 bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent mx-auto" 
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteConfig.skills.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group glass p-8 rounded-2xl hover:bg-surface hover:border-silver/20 transition-all duration-300 relative overflow-hidden"
            >
              {/* Subtle hover glow */}
              <div className="absolute -inset-px bg-gradient-to-br from-[var(--color-accent)]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />
              
              <div className="flex items-center space-x-4 mb-6 relative z-10">
                <div className="p-3 rounded-xl bg-background/50 border border-silver/10 group-hover:border-[var(--color-accent)]/30 group-hover:bg-[var(--color-accent)]/10 transition-colors duration-300">
                  <category.icon className="w-6 h-6 text-[var(--color-accent)] group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-foreground tracking-wide">
                  {category.name}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2 relative z-10">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-xs font-medium text-muted bg-background/50 border border-silver/10 rounded-md hover:text-foreground hover:border-silver/30 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
