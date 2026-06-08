export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  items: string[];
  gradient: string;
}

export interface CaseStudy {
  id: string;
  industry: string;
  company: string;
  challenge: string;
  solution: string;
  results: Metric[];
  primaryMetric: string;
  primaryValue: string;
  tags: string[];
  color: string;
}

export interface Metric {
  label: string;
  value: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  role: string;
  review: string;
  rating: number;
  avatar: string;
  industry: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  slug: string;
  icon: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  icon: string;
}

export interface Skill {
  name: string;
  percentage: number;
  color: string;
}

export interface Tool {
  name: string;
  icon: string;
  category: string;
}

export interface Industry {
  id: string;
  name: string;
  icon: string;
  description: string;
  expertise: string;
  color: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}
