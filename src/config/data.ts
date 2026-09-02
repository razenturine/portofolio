// =========================================================================
// PORTFOLIO CONTENT CONFIGURATION
// =========================================================================
// Anda dapat mengubah semua konten website di file ini.
// Perubahan akan otomatis diperbarui di seluruh halaman website.
// =========================================================================

import { MonitorSmartphone, Server, Database, Cloud, PenTool } from "lucide-react";

export const siteConfig = {
  // 1. INFORMASI PERSONAL UTAMA
  personal: {
    firstName: "Razzan",
    fullName: "Razzan Brilliant Nafis",
    headline: "Cloud & UI/UX Architect",
    roleDescription: "Developer • Designer • Cloud Enthusiast",
    email: "razzcihuyyy@gmail.com",
    phone: "+62 855-5550-1985",
    location: "Sidoarjo, Indonesia",
    availableForHire: true,
  },

  // 2. LINK SOSIAL MEDIA
  social: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
  },

  // 3. TENTANG SAYA (About Section)
  about: {
    paragraphs: [
      "I am a Cloud & UI/UX Architect with a deep appreciation for the theatricality of digital experiences. Currently rooted in SMK Telkom Sidoarjo (SIJA), I have been taking on freelance projects since 2017.",
      "My focus lies at the intersection of robust cloud engineering and refined aesthetics. Whether it's architecting a scalable cloud backend or crafting a pixel-perfect user interface, I approach every project with the precision of an engineer and the eye of an artist.",
      "I believe that writing code is only half the work; the other half is understanding human interaction and visual storytelling. I don't just build websites; I construct digital stages where functionality and beauty perform in perfect harmony."
    ],
  },

  // 4. PENGALAMAN (Experience Section)
  experiences: [
    {
      id: "1",
      company: "Freelance",
      position: "Cloud & UI/UX Architect",
      start_date: "2017-01-01",
      end_date: "Present",
      location: "Remote",
      description: "Designing scalable cloud infrastructures and pixel-perfect user interfaces for various clients. Combining analytical architecture with creative visual storytelling.",
      technologies: ["Figma", "Next.js", "Azure", "UI/UX", "User Research"],
    },
    {
      id: "2",
      company: "SMK Telkom Sidoarjo (SIJA)",
      position: "System Information, Network & Application",
      start_date: "2022-07-01",
      end_date: "Present",
      location: "Sidoarjo, Indonesia",
      description: "Deepening expertise in cloud infrastructure, networking, and dynamic educational web projects. Active in competitive tech environments.",
      technologies: ["Cloud Architecture", "Cyber Security", "Linux", "Networking"],
    }
  ],

  // 5. PENCAPAIAN / SERTIFIKAT (Achievements Section)
  achievements: [
    {
      id: "1",
      title: "UI/UX INFORVATION 2025",
      organization: "Design Competition",
      year: "2025",
      description: "Awarded for exceptional user interface and experience design architecture.",
      certificate_url: "#",
    },
    {
      id: "2",
      title: "CEE ENGLISH",
      organization: "Language Proficiency",
      year: "2024",
      description: "Certified proficiency in professional technical communication.",
      certificate_url: "#",
    },
    {
      id: "3",
      title: "AZURE AI FUNDAMENTALS",
      organization: "Microsoft",
      year: "2023",
      description: "Demonstrated foundational knowledge of machine learning and AI concepts on Azure.",
      certificate_url: "#",
    },
    {
      id: "4",
      title: "CYBERSECURITY AWARENESS",
      organization: "Security Institute",
      year: "2023",
      description: "Certified in core principles of cloud and network security.",
      certificate_url: "#",
    }
  ],

  // 6. KEAHLIAN (Skills Section)
  skills: [
    {
      name: "Frontend",
      icon: MonitorSmartphone,
      skills: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS", "Framer Motion"],
    },
    {
      name: "Backend",
      icon: Server,
      skills: ["Node.js", "Express", "PHP", "Laravel", "REST APIs", "GraphQL"],
    },
    {
      name: "Database",
      icon: Database,
      skills: ["MySQL", "PostgreSQL", "Supabase", "Prisma ORM", "Redis"],
    },
    {
      name: "Infrastructure",
      icon: Cloud,
      skills: ["Linux", "Docker", "NGINX", "Cloudflare", "Git", "Vercel"],
    },
    {
      name: "Design",
      icon: PenTool,
      skills: ["Figma", "UI/UX", "Prototyping", "Wireframing", "Design Systems"],
    },
  ],
};
