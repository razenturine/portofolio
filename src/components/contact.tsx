"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    // For now we just simulate success.
    // In the future this will call Supabase.
    setStatus("success");
    
    // Reset after success
    setTimeout(() => {
      setStatus("idle");
      (e.target as HTMLFormElement).reset();
    }, 5000);
  };

  return (
    <section id="contact" className="w-full py-32 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[var(--color-primary)] rounded-full blur-[150px] opacity-10 pointer-events-none" />
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-[var(--color-accent)] rounded-full blur-[150px] opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
          >
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-foreground leading-tight mb-6">
              Let's Create Something <br/>
              <span className="text-[var(--color-accent)]">Worth Remembering.</span>
            </h2>
            <p className="text-lg text-muted font-light leading-relaxed mb-8 max-w-lg">
              Whether you have a groundbreaking project in mind or just want to discuss the intricacies of modern web architecture, my inbox is always open.
            </p>
            
            <div className="flex items-center gap-6">
              <div className="h-[1px] w-12 bg-[var(--color-accent)]" />
              <span className="text-sm uppercase tracking-widest font-semibold text-silver">Get in Touch</span>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass p-8 md:p-10 rounded-3xl flex flex-col gap-6 relative overflow-hidden group">
              {/* Subtle edge highlight */}
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent)]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs uppercase tracking-wider text-muted font-semibold ml-1">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="w-full bg-background/50 border border-silver/10 rounded-xl px-4 py-3 text-foreground placeholder:text-muted/40 focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] transition-all"
                    placeholder="John Doe"
                    disabled={status === "submitting"}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs uppercase tracking-wider text-muted font-semibold ml-1">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full bg-background/50 border border-silver/10 rounded-xl px-4 py-3 text-foreground placeholder:text-muted/40 focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] transition-all"
                    placeholder="john@example.com"
                    disabled={status === "submitting"}
                  />
                </div>
              </div>

              <div className="space-y-2 relative z-10">
                <label htmlFor="subject" className="text-xs uppercase tracking-wider text-muted font-semibold ml-1">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  className="w-full bg-background/50 border border-silver/10 rounded-xl px-4 py-3 text-foreground placeholder:text-muted/40 focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] transition-all"
                  placeholder="Project Inquiry"
                  disabled={status === "submitting"}
                />
              </div>

              <div className="space-y-2 relative z-10">
                <label htmlFor="message" className="text-xs uppercase tracking-wider text-muted font-semibold ml-1">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full bg-background/50 border border-silver/10 rounded-xl px-4 py-3 text-foreground placeholder:text-muted/40 focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] transition-all resize-none"
                  placeholder="Tell me about your project..."
                  disabled={status === "submitting"}
                />
              </div>

              {/* Status Messages */}
              {status === "success" && (
                <div className="relative z-10 flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-green-400">
                  <CheckCircle2 className="w-5 h-5" />
                  <p className="text-sm">Message sent successfully! I'll get back to you soon.</p>
                </div>
              )}

              {status === "error" && (
                <div className="relative z-10 flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400">
                  <AlertCircle className="w-5 h-5" />
                  <p className="text-sm">{errorMessage || "Something went wrong. Please try again."}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting" || status === "success"}
                className={cn(
                  "relative z-10 w-full md:w-auto md:self-end px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 mt-2",
                  "bg-foreground text-background hover:bg-[var(--color-accent)] hover:text-[var(--color-background)]",
                  "disabled:opacity-70 disabled:cursor-not-allowed"
                )}
              >
                {status === "idle" && (
                  <>
                    Send Message
                    <Send className="w-4 h-4" />
                  </>
                )}
                {status === "submitting" && (
                  <>
                    Sending...
                    <Loader2 className="w-4 h-4 animate-spin" />
                  </>
                )}
                {status === "success" && (
                  <>
                    Sent
                    <CheckCircle2 className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
