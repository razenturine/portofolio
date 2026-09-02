"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { siteConfig } from "@/config/data";

export function Experience() {
  return (
    <section id="experience" className="w-full py-32 bg-surface/50 border-y border-[rgba(216,225,240,0.05)] relative">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <div className="text-center space-y-4 mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-serif font-bold text-foreground"
          >
            Professional Journey.
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-0.5 w-24 bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent mx-auto" 
          />
        </div>

        <div className="relative">
          {/* Vertical Timeline Line */}
          <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-px bg-silver/10 transform md:-translate-x-1/2 hidden sm:block" />

          <div className="relative border-l border-silver/20 ml-4 md:ml-0 md:border-none space-y-12 md:space-y-24">
            {siteConfig.experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? "md:flex-row-reverse" : ""
                  } gap-8 md:gap-16`}
                >
                  {/* Timeline Dot */}
                  <div className="hidden sm:flex absolute left-[27px] md:left-1/2 top-6 w-4 h-4 rounded-full bg-[var(--color-background)] border-2 border-[var(--color-accent)] transform -translate-x-1/2 -translate-y-1/2 z-10 shadow-[0_0_10px_var(--color-accent)]" />

                  {/* Content Card */}
                  <div className={`w-full sm:w-[calc(100%-60px)] md:w-[calc(50%-2rem)] flex flex-col ${isEven ? "md:items-end md:text-right" : "md:items-start md:text-left"}`}>
                    <div className="glass p-8 rounded-2xl hover:bg-surface hover:border-silver/20 transition-all duration-300 w-full relative group">
                      {/* Subtle hover accent */}
                      <div className={`absolute top-0 bottom-0 w-1 bg-gradient-to-b from-[var(--color-accent)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${isEven ? 'right-0 rounded-r-2xl' : 'left-0 rounded-l-2xl'}`} />
                      
                      <h3 className="text-2xl font-serif font-bold text-foreground mb-1 group-hover:text-[var(--color-accent)] transition-colors">
                        {exp.position}
                      </h3>
                      <h4 className="text-lg font-medium text-silver mb-4">
                        {exp.company}
                      </h4>
                      
                      <div className={`flex flex-col gap-2 mb-6 text-sm text-muted ${isEven ? 'md:items-end' : ''}`}>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-[var(--color-accent)]" />
                          <span>
                            {new Date(exp.start_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} 
                            {" - "} 
                            {exp.end_date === "Present" ? "Present" : new Date(exp.end_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-[var(--color-accent)]" />
                          <span>{exp.location}</span>
                        </div>
                      </div>

                      <p className="text-muted font-light leading-relaxed mb-6">
                        {exp.description}
                      </p>

                      <div className={`flex flex-wrap gap-2 ${isEven ? 'md:justify-end' : ''}`}>
                        {exp.technologies.map(tech => (
                          <span key={tech} className="text-xs font-medium px-2.5 py-1 rounded-sm bg-background/50 border border-silver/10 text-muted">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
