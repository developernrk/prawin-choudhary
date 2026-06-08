import type { Skill, Tool } from "@/types";

export const seoSkills: Skill[] = [
  { name: "Technical SEO", percentage: 96, color: "#2563eb" },
  { name: "On-Page SEO", percentage: 94, color: "#7c3aed" },
  { name: "Off-Page SEO", percentage: 88, color: "#0284c7" },
  { name: "Local SEO", percentage: 92, color: "#059669" },
  { name: "E-commerce SEO", percentage: 90, color: "#d97706" },
];

export const tools: Tool[] = [
  { name: "Google Analytics 4", icon: "BarChart2", category: "Analytics" },
  { name: "Google Search Console", icon: "Search", category: "Analytics" },
  { name: "Ahrefs", icon: "Link2", category: "Research" },
  { name: "SEMrush", icon: "TrendingUp", category: "Research" },
  { name: "Screaming Frog", icon: "Bug", category: "Technical" },
  { name: "Surfer SEO", icon: "Waves", category: "Content" },
  { name: "Looker Studio", icon: "PieChart", category: "Reporting" },
  { name: "Google Tag Manager", icon: "Tag", category: "Analytics" },
];
