import type { Metadata } from "next";
import "./globals.css";
import "./gallery.css";
import "./typography.css";
import "./chapters.css";
import "./glass.css";
import "./phase4.css";
import "./phase5.css";
import "./phase6.css";
import { identity } from "@/data/identity";
import { education } from "@/data/education";
import { contactLinks } from "@/data/closingChambers";
import { competitiveProfiles } from "@/data/competitiveProfiles";
import { CommandSearch } from "@/components/professional/CommandSearch";
import { pageMetadata } from "@/lib/seo";
import { siteOrigin } from "@/lib/site";

const origin = siteOrigin();

export const metadata: Metadata = {
  ...pageMetadata("/", "Sayan Basu — The House of Basu",
    "Sayan Basu’s portfolio of engineering projects, technical skills and healthcare AI research."),
  metadataBase: origin ? new URL(origin) : undefined,
  applicationName: identity.house,
  icons: { icon: "/assets/ornaments/monogram.svg", apple: "/assets/ornaments/monogram.svg" },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: identity.name,
  description: identity.introduction[0],
  affiliation: { "@type": "CollegeOrUniversity", name: education.institution },
  url: origin,
  sameAs: [...new Set([
    ...contactLinks.map(link => link.href).filter(href => href.startsWith("https://")),
    ...competitiveProfiles.map(profile => profile.href),
  ])],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en">
    <head><link rel="preload" href="/assets/fonts/cinzel.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /></head>
    <body>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      {children}
      <CommandSearch />
    </body>
  </html>;
}
