"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Mail, ArrowRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { siteConfig } from "@/config/data";

export function Hero() {
  return (
    <section id="home" className="relative w-full min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[var(--color-primary)] rounded-full blur-[120px] opacity-30"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[var(--color-accent)] rounded-full blur-[150px] opacity-10"></div>
        {/* Subtle grid or grain could go here */}
      </div>

      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10 relative">
        
        {/* Left: Typography & CTA */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col space-y-6 lg:pr-10"
        >
          <div className="space-y-2">
            <span className="text-[var(--color-accent)] font-semibold tracking-[0.2em] text-xs uppercase block">
              PORTFOLIO • 2026
            </span>
            <h2 className="text-sm font-medium text-muted tracking-wider">HELLO, I'M</h2>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-foreground leading-tight tracking-tight">
              {siteConfig.personal.firstName.toUpperCase()}
            </h1>
            <p className="text-xl md:text-2xl text-[var(--color-accent)] font-light mt-2 uppercase tracking-widest">
              {siteConfig.personal.headline}
            </p>
          </div>

          <p className="text-base md:text-lg text-muted max-w-md font-light leading-relaxed">
            I build digital experiences that combine technology, design, and purposeful interaction.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Link
              href="#projects"
              className="group relative inline-flex items-center justify-center px-8 py-3.5 text-sm font-semibold text-[var(--color-background)] bg-[var(--color-foreground)] rounded-full overflow-hidden transition-all hover:scale-105"
            >
              <span className="relative z-10 flex items-center gap-2">
                View My Work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            
            <Link
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3.5 text-sm font-semibold text-foreground border border-silver/20 rounded-full hover:bg-surface transition-all hover:border-silver/40"
            >
              Contact Me
            </Link>
          </div>

          {/* Contact / Quick Info */}
          <div className="flex flex-col gap-2 pt-6 text-sm text-silver font-medium">
            <span className="flex items-center gap-2"><Mail className="w-4 h-4 text-[var(--color-accent)]" /> {siteConfig.personal.email}</span>
            <span className="flex items-center gap-2"><span className="text-[var(--color-accent)] font-bold font-mono">#</span> {siteConfig.personal.phone}</span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6 pt-4 text-muted">
            <Link href={siteConfig.social.github} target="_blank" className="hover:text-[var(--color-accent)] transition-colors">
              <FaGithub className="w-5 h-5" />
            </Link>
            <Link href={siteConfig.social.linkedin} target="_blank" className="hover:text-[var(--color-accent)] transition-colors">
              <FaLinkedin className="w-5 h-5" />
            </Link>
            <Link href={siteConfig.social.instagram} target="_blank" className="hover:text-[var(--color-accent)] transition-colors">
              <FaInstagram className="w-5 h-5" />
            </Link>
            <Link href={`mailto:${siteConfig.personal.email}`} className="hover:text-[var(--color-accent)] transition-colors">
              <Mail className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>

        {/* Right: Furina Visual Composition */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="relative h-[500px] lg:h-[700px] w-full flex items-center justify-center"
        >
          {/* Depth background */}
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-background)] via-transparent to-transparent z-20"></div>
          
          {/* Soft spotlight */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-[var(--color-accent)] rounded-full blur-[100px] opacity-15 z-0 mix-blend-screen"></div>

          {/* Furina Asset (Placeholder path) */}
          <div className="relative z-10 w-full h-full flex items-center justify-center">
            {/* Holographic Panel 1: Profile */}
            <motion.div 
              animate={{ y: [0, -10, 0] }} 
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-[10%] -left-[10%] md:left-[5%] glass-strong p-4 rounded-xl border border-[var(--color-accent)]/30 shadow-[0_0_20px_rgba(109,216,255,0.15)] z-20 hidden md:block"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-surface border border-[var(--color-accent)]" />
                <div>
                  <h3 className="text-xs font-bold text-foreground uppercase">{siteConfig.personal.fullName}</h3>
                  <p className="text-[10px] text-[var(--color-accent)]">{siteConfig.personal.headline}</p>
                </div>
              </div>
              <div className="text-[9px] text-silver space-y-1">
                <p>Loc: {siteConfig.personal.location}</p>
                <p>Status: {siteConfig.personal.availableForHire ? "Available" : "Not Available"}</p>
              </div>
            </motion.div>

            {/* Holographic Panel 2: Cloud Arch */}
            <motion.div 
              animate={{ y: [0, 15, 0] }} 
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-[15%] -right-[5%] md:right-[5%] glass-strong p-4 rounded-xl border border-silver/20 shadow-[0_0_20px_rgba(216,225,240,0.1)] z-20 hidden md:block"
            >
              <h3 className="text-[10px] font-bold text-foreground mb-2 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] animate-pulse" />
                SMK TELKOM SIDOARJO (SIJA)
              </h3>
              <div className="flex items-center justify-between text-[9px] text-muted mb-2">
                <span>Cloud-Infrastructure</span>
                <ArrowRight className="w-3 h-3 text-[var(--color-accent)] mx-2" />
                <span>Front-end</span>
              </div>
              <div className="w-full h-[1px] bg-gradient-to-r from-[var(--color-accent)] to-transparent mb-1" />
              <p className="text-[9px] text-[var(--color-accent)] font-medium">Dynamic Educational Web Project 2024</p>
            </motion.div>

            {/* Main Image */}
            <img 
              src="/images/furina.png" 
              alt="Artistic composition" 
              className="object-contain w-full h-full max-h-[95%] drop-shadow-[0_0_30px_rgba(109,216,255,0.2)] relative z-10"
              onError={(e) => {
                // Fallback for empty state
                (e.target as HTMLImageElement).style.display = 'none';
                (e.target as HTMLImageElement).parentElement!.classList.add('glass-strong', 'rounded-3xl', 'border-dashed', 'border-[var(--color-accent)]');
                (e.target as HTMLImageElement).parentElement!.innerHTML = '<div class="text-center p-8"><p class="text-[var(--color-accent)] font-semibold mb-2">Image Placeholder</p><p class="text-sm text-muted">Upload your image to<br/><code>public/images/furina.png</code></p></div>';
              }}
            />
          </div>

          {/* Foreground details / Particles */}
          <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
            <motion.div 
              animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }} 
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute bottom-1/4 left-1/4 w-2 h-2 rounded-full bg-[var(--color-accent)] blur-[1px]"
            />
            <motion.div 
              animate={{ y: [0, -30, 0], opacity: [0.2, 0.5, 0.2] }} 
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute top-1/3 right-1/4 w-3 h-3 rounded-full bg-white blur-[2px]"
            />
            <motion.div 
              animate={{ y: [0, -15, 0], opacity: [0.1, 0.4, 0.1] }} 
              transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 2 }}
              className="absolute bottom-1/3 right-1/3 w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] blur-[1px]"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
