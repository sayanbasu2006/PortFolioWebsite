import type { Metadata } from "next";
import "./globals.css";
import "./gallery.css";
import "./typography.css";
import { identity } from "@/data/identity";

export const metadata: Metadata = {
  title: "Sayan Basu — The House of Basu",
  description: "Enter the House of Basu, the Renaissance-inspired portfolio of Sayan Basu, engineer, researcher and competitive programmer.",
  applicationName: identity.house,
  icons: { icon: "/assets/ornaments/monogram.svg", apple: "/assets/ornaments/monogram.svg" },
  openGraph: {
    title: "Sayan Basu — The House of Basu",
    description: "A palace of intellect, creation and ambition.",
    type: "website",
  },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><head><link rel="preload" href="/assets/fonts/cinzel.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/></head><body>{children}</body></html>;
}
