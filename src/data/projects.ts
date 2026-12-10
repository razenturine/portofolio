export type Project = {
  id: string;
  slug: string;
  title: string;
  category: string;
  year: string;
  role: string;
  description: string;
  coverImage?: string;
  gallery: string[];
  tools: string[];
  overview: string;
  backgroundAndContext: string;
  problemStatement: string;
  goalsAndObjectives: string;
  process: string;
  outcome: string;
  lessonsLearned: string;
};

export const projects: Project[] = [];
