import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "technical-seo",
    title: "Technical SEO",
    description:
      "Deep technical audits and optimizations that make your website crawlable, fast, and search-engine friendly.",
    icon: "Cpu",
    items: [
      "Website Audits",
      "Site Architecture",
      "Core Web Vitals",
      "Crawl Optimization",
    ],
    gradient: "from-blue-600 to-blue-400",
  },
  {
    id: "on-page-seo",
    title: "On-Page SEO",
    description:
      "Strategic keyword targeting and content optimization to rank your pages for high-intent search queries.",
    icon: "FileText",
    items: [
      "Keyword Research",
      "Content Optimization",
      "Meta Optimization",
      "Internal Linking",
    ],
    gradient: "from-violet-600 to-violet-400",
  },
  {
    id: "off-page-seo",
    title: "Off-Page SEO",
    description:
      "Authority and trust signals that propel your domain above competitors in search results.",
    icon: "Link2",
    items: ["Link Building", "Digital PR", "Authority Building"],
    gradient: "from-sky-600 to-sky-400",
  },
  {
    id: "local-seo",
    title: "Local SEO",
    description:
      "Hyper-local strategies to dominate Google Maps and near-me searches in your target market.",
    icon: "MapPin",
    items: [
      "Google Business Profile",
      "Local Citations",
      "Maps Ranking",
    ],
    gradient: "from-emerald-600 to-emerald-400",
  },
  {
    id: "seo-consulting",
    title: "SEO Consulting",
    description:
      "Expert guidance, strategic roadmaps, and team training to build a high-performance SEO function.",
    icon: "Lightbulb",
    items: ["SEO Roadmaps", "Team Training", "Growth Strategy"],
    gradient: "from-amber-600 to-amber-400",
  },
  {
    id: "seo-analytics",
    title: "SEO Analytics",
    description:
      "Custom dashboards and data-driven reporting to track growth, identify opportunities, and prove ROI.",
    icon: "BarChart3",
    items: ["GA4", "Search Console", "Custom Dashboards"],
    gradient: "from-rose-600 to-rose-400",
  },
];
