import Link from "next/link";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { siteConfig } from "@/config/data";

export function Footer() {
  return (
    <footer className="w-full py-12 px-6 border-t border-[rgba(216,225,240,0.1)] mt-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="text-center md:text-left space-y-2">
          <h3 className="font-serif text-2xl font-bold text-foreground tracking-wide uppercase">{siteConfig.personal.fullName}</h3>
          <p className="text-sm text-muted">{siteConfig.personal.headline}</p>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center space-x-6 text-muted">
            <Link href={siteConfig.social.github} target="_blank" className="hover:text-foreground transition-colors">
              <span className="sr-only">GitHub</span>
              <FaGithub className="w-5 h-5" />
            </Link>
            <Link href={siteConfig.social.linkedin} target="_blank" className="hover:text-foreground transition-colors">
              <span className="sr-only">LinkedIn</span>
              <FaLinkedin className="w-5 h-5" />
            </Link>
            <Link href={siteConfig.social.instagram} target="_blank" className="hover:text-foreground transition-colors">
              <span className="sr-only">Instagram</span>
              <FaInstagram className="w-5 h-5" />
            </Link>
            <Link href={`mailto:${siteConfig.personal.email}`} className="hover:text-foreground transition-colors">
              <span className="sr-only">Email</span>
              <Mail className="w-5 h-5" />
            </Link>
          </div>
          <p className="text-xs text-muted/60 flex items-center gap-2">
            © {new Date().getFullYear()} {siteConfig.personal.fullName}. All rights reserved. 
            <span className="inline-block w-2 h-2 rounded-full bg-[var(--color-accent)]/20 shadow-[0_0_8px_var(--color-accent)] animate-pulse" title="The Oratrice Mecanique d'Analyse Cardinale is watching."></span>
          </p>
        </div>
      </div>
    </footer>
  );
}
