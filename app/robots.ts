import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://prawinchoudhary.com/sitemap.xml",
    host: "https://prawinchoudhary.com",
  };
}
