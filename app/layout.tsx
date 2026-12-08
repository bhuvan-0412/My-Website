import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Figtree, JetBrains_Mono } from "next/font/google";
import { site, SITE_URL } from "@/data/site";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/bold/Header";
import Footer from "@/components/bold/Footer";
import ArtifactsLayer from "@/components/bold/ArtifactsLayer";
import SectionFX from "@/components/bold/SectionFX";
import Cursor from "@/components/bold/Cursor";
import PageExit from "@/components/bold/PageExit";
import NextPage from "@/components/bold/NextPage";
import Preloader from "@/components/bold/Preloader";
import "./globals.css";

const display = Big_Shoulders({ subsets: ["latin"], variable: "--font-display", weight: ["700", "800", "900"], adjustFontFallback: false });
const body = Figtree({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

const tagline = "Find the problem. Build the solution. Ship it.";
const description = `${site.headline} Student at BITS Pilani, Goa, open to internships in product management, AI engineering and software development.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${site.name} · ${tagline}`, template: `%s · ${site.name}` },
  description,
  openGraph: { type: "website", siteName: site.name },
};

/** Tells search engines who this site is about, so a search for the name can show it properly. */
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: SITE_URL,
  jobTitle: "Student, product and AI builder",
  description: site.headline,
  alumniOf: { "@type": "CollegeOrUniversity", name: "BITS Pilani, K K Birla Goa Campus" },
  knowsAbout: ["Product management", "AI agents", "Retrieval-augmented generation", "Web development"],
  sameAs: site.socials.map((s) => s.url),
};

export const viewport: Viewport = {
  themeColor: "#0d1321",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#top">
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        <SmoothScroll />
        <Header />
        <SectionFX />
        <ArtifactsLayer />
        <main id="top" tabIndex={-1}>
          {children}
          <NextPage />
        </main>
        <Footer />
        <Cursor />
        <PageExit />
        <Preloader />
      </body>
    </html>
  );
}
