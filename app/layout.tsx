import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import {
  getPersonStructuredData,
  getWebsiteStructuredData,
} from "@/lib/structured-data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://prawinchoudhary.com"),
  title: {
    default:
      "Prawin Choudhary – Senior SEO Specialist & Digital Marketing Consultant",
    template: "%s | Prawin Choudhary – SEO Specialist",
  },
  description:
    "Prawin Choudhary is a Senior SEO Specialist & Digital Marketing Consultant helping businesses grow organic traffic, generate qualified leads, and achieve sustainable online growth through data-driven SEO strategies.",
  keywords: [
    "SEO Specialist",
    "Digital Marketing Consultant",
    "Technical SEO",
    "Local SEO",
    "On-Page SEO",
    "Off-Page SEO",
    "SEO Consultant India",
    "Organic Traffic Growth",
    "Link Building",
    "Google Analytics",
    "Prawin Choudhary",
  ],
  authors: [{ name: "Prawin Choudhary" }],
  creator: "Prawin Choudhary",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://prawinchoudhary.com",
    siteName: "Prawin Choudhary – SEO Specialist",
    title:
      "Prawin Choudhary – Senior SEO Specialist & Digital Marketing Consultant",
    description:
      "Turning Search Traffic Into Business Growth. 100+ projects, 25+ industries, 500K+ organic visits generated.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Prawin Choudhary – SEO Specialist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Prawin Choudhary – Senior SEO Specialist & Digital Marketing Consultant",
    description:
      "Turning Search Traffic Into Business Growth. Expert SEO Consulting Services.",
    images: ["/og-image.jpg"],
    creator: "@prawinchoudhary",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-site-verification-token",
  },
  alternates: {
    canonical: "https://prawinchoudhary.com",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const personData = getPersonStructuredData();
  const websiteData = getWebsiteStructuredData();

  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteData) }}
        />
      </head>
      <body className="bg-[#0a0f1e] text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
