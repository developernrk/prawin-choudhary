import type { CaseStudy } from "@/types";

export const caseStudies: CaseStudy[] = [
  {
    id: "ecommerce-fashion",
    industry: "E-commerce",
    company: "TrendStyle Co.",
    challenge:
      "A mid-size fashion retailer with strong products but virtually no organic search presence. Relying 90% on paid ads for traffic.",
    solution:
      "Executed a full technical SEO overhaul, implemented product schema markup, built topical authority through category pages, and launched a targeted link-building campaign.",
    results: [
      { label: "Organic Traffic Growth", value: "320%" },
      { label: "New Keywords Ranked", value: "2,400+" },
      { label: "Ad Spend Reduction", value: "60%" },
    ],
    primaryMetric: "Organic Traffic Growth",
    primaryValue: "+320%",
    tags: ["Technical SEO", "E-commerce", "Link Building"],
    color: "blue",
  },
  {
    id: "healthcare-clinic",
    industry: "Healthcare",
    company: "MedCare Clinics",
    challenge:
      "Multi-location clinic struggling with low local visibility and a non-existent content strategy in a highly competitive YMYL niche.",
    solution:
      "Built a comprehensive E-E-A-T framework, created a doctor-authored blog, optimised each location's GBP listing, and built authoritative local citations.",
    results: [
      { label: "Increase in Leads", value: "180%" },
      { label: "Local Map Pack Positions", value: "Top 3" },
      { label: "Organic Patient Inquiries", value: "3x" },
    ],
    primaryMetric: "Lead Increase",
    primaryValue: "+180%",
    tags: ["Local SEO", "YMYL", "Content Marketing"],
    color: "emerald",
  },
  {
    id: "saas-startup",
    industry: "SaaS",
    company: "DataSync Pro",
    challenge:
      "B2B SaaS startup with an innovative product but zero organic presence. Needed to compete against established players with high domain authority.",
    solution:
      "Developed a bottom-of-funnel keyword strategy, built programmatic landing pages, secured 40+ high-authority backlinks through digital PR.",
    results: [
      { label: "New Ranked Keywords", value: "250+" },
      { label: "Revenue from Organic", value: "4x" },
      { label: "Trial Sign-ups via SEO", value: "200%" },
    ],
    primaryMetric: "Revenue Growth",
    primaryValue: "4× Revenue",
    tags: ["SaaS SEO", "Digital PR", "Programmatic SEO"],
    color: "violet",
  },
  {
    id: "real-estate",
    industry: "Real Estate",
    company: "PrimeHomes Realty",
    challenge:
      "Regional real estate agency losing leads to large portals. Local search visibility was negligible.",
    solution:
      "Implemented hyper-local neighbourhood content hubs, optimised for voice search queries, and improved GBP profiles for all 8 agent locations.",
    results: [
      { label: "Local Visibility Growth", value: "500%" },
      { label: "Qualified Leads from Search", value: "+140%" },
      { label: "Average Ranking Position", value: "Top 5" },
    ],
    primaryMetric: "Local Visibility",
    primaryValue: "+500%",
    tags: ["Local SEO", "Real Estate", "GBP Optimisation"],
    color: "amber",
  },
  {
    id: "education-platform",
    industry: "Education",
    company: "LearnSphere Academy",
    challenge:
      "Online education platform with 200+ courses but poor search visibility. High bounce rates and low organic enrollment conversion.",
    solution:
      "Restructured site architecture by subject cluster, optimised course pages with FAQ schema, improved Core Web Vitals from 40 to 92, and created comparison content targeting high-intent keywords.",
    results: [
      { label: "Conversion Improvement", value: "90%" },
      { label: "Organic Enrollments", value: "+280%" },
      { label: "Core Web Vitals Score", value: "92/100" },
    ],
    primaryMetric: "Conversion Rate",
    primaryValue: "+90%",
    tags: ["On-Page SEO", "CRO", "Technical SEO"],
    color: "sky",
  },
  {
    id: "legal-firm",
    industry: "Legal Services",
    company: "Justice Partners LLP",
    challenge:
      "Established law firm with excellent reputation but digital presence falling far behind newer, SEO-savvy competitors.",
    solution:
      "Built a comprehensive practice area content strategy, secured legal directory citations, and implemented attorney schema markup across all professional profiles.",
    results: [
      { label: "Organic Traffic Growth", value: "215%" },
      { label: "Case Inquiries via Search", value: "+160%" },
      { label: "Domain Authority Increase", value: "18 pts" },
    ],
    primaryMetric: "Organic Growth",
    primaryValue: "+215%",
    tags: ["YMYL", "Local SEO", "Authority Building"],
    color: "rose",
  },
];
