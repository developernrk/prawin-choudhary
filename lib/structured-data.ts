export function getPersonStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Prawin Choudhary",
    jobTitle: "Senior SEO Specialist & Digital Marketing Consultant",
    description:
      "SEO and Digital Marketing Specialist helping businesses improve online visibility, generate qualified leads, increase organic traffic, and achieve sustainable growth through data-driven strategies.",
    url: "https://prawinchoudhary.com",
    sameAs: [
      "https://www.linkedin.com/in/prawinchoudhary",
      "https://twitter.com/prawinchoudhary",
    ],
    knowsAbout: [
      "Search Engine Optimization",
      "Technical SEO",
      "Local SEO",
      "Content Marketing",
      "Digital Marketing",
      "Link Building",
      "Google Analytics",
      "SEO Consulting",
    ],
    offers: {
      "@type": "Offer",
      name: "SEO Consulting Services",
      description:
        "Technical SEO, On-Page SEO, Off-Page SEO, Local SEO, SEO Analytics",
    },
  };
}

export function getWebsiteStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Prawin Choudhary – SEO Specialist",
    url: "https://prawinchoudhary.com",
    description:
      "Senior SEO Specialist & Digital Marketing Consultant helping businesses grow through organic search.",
  };
}
