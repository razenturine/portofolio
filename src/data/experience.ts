export type ExperienceGroup = {
  heading: string;
  items: {
    title: string;
    period?: string;
    points: string[];
  }[];
};

export const experienceGroups: ExperienceGroup[] = [
  {
    heading: "Creative & Technical Practice",
    items: [
      {
        title: "Freelance graphic designer",
        points: [
          "Posters, Instagram content, and promotional banners.",
          "Design projects from requests and referrals.",
          "Visual concepts developed to fit each client's needs.",
        ],
      },
      {
        title: "Photographer and photo editor",
        points: [
          "Documented family events, graduations, and small-scale pre-wedding shoots.",
          "Edited photos in Adobe Lightroom.",
        ],
      },
      {
        title: "Cloud computing and web deployment",
        points: [
          "Practiced hosting and deploying websites.",
          "Studied cloud infrastructure and backend management through practice and learning projects.",
          "Designed a simple dynamic educational web concept (2024).",
        ],
      },
    ],
  },
  {
    heading: "Leadership & Organizations",
    items: [
      {
        title: "Organizational and communication experience",
        points: [
          "Public speaking, event hosting, and project presentations.",
          "Taught Basic Figma at MTs Bilingual.",
          "Security committee for Dies Natalis SMK Telkom Sidoarjo (2024) and Night Run Dies Natalis (2025).",
          "Involved in Skomda Youth Collaboration (SYC).",
        ],
      },
      {
        title: "Discipline Commission (Komisi Disiplin) — SMK Telkom Sidoarjo",
        period: "2024 – 2025",
        points: [
          "Member responsible for executing planned work programs and upholding student discipline and order at SMK Telkom Sidoarjo.",
        ],
      },
      {
        title: "DKV Community (Komunitas DKV) — SMK Telkom Sidoarjo",
        period: "2024 – 2025",
        points: [
          "Member assisting in practice coordination, schedules, and quarterly operational activities.",
        ],
      },
      {
        title: "Class Leadership & Paskibra — SMK Telkom Sidoarjo",
        period: "2024 – 2025",
        points: [
          "Class President of X SIJA 1 and Vice Class President of XI SIJA 1 (2024 – 2025).",
          "Paskibra ceremonial officer (2024).",
        ],
      },
    ],
  },
  {
    heading: "Competitions & Achievements",
    items: [
      {
        title: "iTechno Cup 2026 — UI/UX Competition (High School Category)",
        period: "Aug – Sep 2026",
        points: [
          "Participant in the national UI/UX competition organized by HIMATIK, Politeknik Negeri Jakarta.",
        ],
      },
      {
        title: "National Logic Competition (NLC) — ITS",
        period: "2026",
        points: [
          "Participant in the national problem-solving competition organized by Institut Teknologi Sepuluh Nopember (ITS).",
        ],
      },
      {
        title: "Edu Expo ID / ISQO English Olympiad",
        period: "Sep 2025",
        points: [
          "Top 100 Finalist out of 148,927 participants nationwide in English (Grade A achievement).",
        ],
      },
      {
        title: "INFORVATION UI/UX Design — Telkom University Jakarta",
        period: "Sep 2025",
        points: [
          "Participant in the national UI/UX application design competition held by Telkom University Jakarta.",
        ],
      },
      {
        title: "ITENAS Digital Transformation Competition",
        period: "Jul 2025",
        points: [
          "Participant in the national application UI/UX design competition organized by ITENAS.",
        ],
      },
      {
        title: "BRAND UI High School Business Plan Competition",
        period: "Oct 2024",
        points: [
          "Participant in the national business plan competition organized by BRAND UI.",
        ],
      },
    ],
  },
  {
    heading: "Certifications & Training",
    items: [
      {
        title: "Digital Talent Scholarship: Junior Graphic Designer (VBL)",
        period: "Aug – Sep 2026",
        points: [
          "Fundamental of Junior Graphic Designer training organized by BLSDM Komdigi Surabaya at SMK Telkom Sidoarjo.",
        ],
      },
      {
        title: "Social Media Specialist Training — TikTok Indonesia",
        period: "Dec 2025",
        points: [
          "Learned foundational social media analytics for measuring campaign engagement and effectiveness.",
        ],
      },
      {
        title: "Preparation Course for Azure AI Fundamentals (AI-900)",
        period: "Sep 2025",
        points: [
          "Completed training by ElevAIte Indonesia & Microsoft covering foundational Artificial Intelligence concepts on Microsoft Azure.",
        ],
      },
      {
        title: "Certified English Expert (CEE)",
        period: "Nov 2024",
        points: [
          "Completed intensive English competency training and certification by Karya Inspirasi Indonesia (Reg. No. 3108).",
        ],
      },
      {
        title: "Cyber Security Awareness Training",
        period: "Jul 2024",
        points: [
          "Completed cyber security awareness program organized by Yayasan Pendidikan Telkom & Telkom Indonesia.",
        ],
      },
      {
        title: "AI, IoT, and PLC Seminar & Workshop",
        period: "Feb 2024",
        points: [
          "Explored practical applications of AI, Internet of Things (IoT), and Programmable Logic Controllers (PLC).",
        ],
      },
    ],
  },
];
