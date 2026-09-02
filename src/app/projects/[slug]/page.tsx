import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export default async function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  
  // Later: Fetch project details from Supabase using `slug`
  
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Navbar />
      
      <div className="w-full max-w-4xl mx-auto px-6 md:px-12 pt-32 pb-24">
        
        <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-muted hover:text-[var(--color-accent)] transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </Link>
        
        <div className="space-y-4 mb-12">
          <div className="flex items-center gap-4 text-sm">
            <span className="text-[var(--color-accent)] font-semibold uppercase tracking-widest">Web Development</span>
            <span className="text-muted">2025</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground leading-tight">
            Project: {slug}
          </h1>
          <p className="text-xl text-silver font-light max-w-2xl">
            This is a placeholder for the detailed case study page. Real data will be fetched from Supabase.
          </p>
        </div>
        
        <div className="w-full aspect-[21/9] bg-surface rounded-3xl mb-16 relative overflow-hidden border border-silver/10 flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent)]/10 to-transparent mix-blend-overlay"></div>
          <span className="text-muted font-serif text-2xl tracking-widest uppercase">Project Cover Image</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-2 space-y-12">
            
            <section>
              <h2 className="text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)] mb-4">01 — Overview</h2>
              <p className="text-muted leading-relaxed font-light">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
            </section>
            
            <section>
              <h2 className="text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)] mb-4">02 — The Problem</h2>
              <p className="text-muted leading-relaxed font-light">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
              </p>
            </section>
            
             <section>
              <h2 className="text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)] mb-4">03 — The Solution</h2>
              <p className="text-muted leading-relaxed font-light">
                Sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.
              </p>
            </section>

          </div>
          
          <div className="space-y-8">
            <div className="glass p-6 rounded-2xl border-silver/10 space-y-6">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-silver mb-3">Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {["Next.js", "React", "Supabase", "Tailwind"].map(tech => (
                    <span key={tech} className="text-xs font-medium px-2 py-1 rounded bg-background text-muted border border-silver/5">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="pt-6 border-t border-silver/10 space-y-3">
                 <Link 
                    href="#"
                    className="flex items-center justify-between px-4 py-3 text-sm font-medium text-foreground bg-[var(--color-accent)]/10 hover:bg-[var(--color-accent)] hover:text-[var(--color-background)] rounded-xl transition-colors border border-[var(--color-accent)]/20"
                  >
                    Live Demo
                    <ExternalLink className="w-4 h-4" />
                  </Link>
                  <Link 
                    href="#"
                    className="flex items-center justify-between px-4 py-3 text-sm font-medium text-foreground bg-surface hover:bg-silver/10 rounded-xl transition-colors border border-silver/10"
                  >
                    GitHub Repository
                    <FaGithub className="w-4 h-4" />
                  </Link>
              </div>
            </div>
          </div>
        </div>

      </div>

      <Footer />
    </main>
  );
}
