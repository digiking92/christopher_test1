export interface Venture {
  id: string;
  name: string;
  tagline: string;
  description: string;
  logoText: string;
  logoBg: string;
  url?: string;
  isPublic: boolean;
  role: string;
  status?: string;
}

export interface CaseStudy {
  id: string;
  clientName: string;
  industry: string;
  role: string;
  problem: string;
  solution: string;
  technologies: string[];
  results?: string[];
  liveUrl?: string;
  imageUrl?: string;
  year: string;
}

export interface Book {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  status: 'Published' | 'Coming Soon';
  buyUrl?: string;
  coverColor: string;
}
