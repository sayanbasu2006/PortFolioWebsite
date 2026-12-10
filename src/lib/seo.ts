import type { Metadata } from "next";
import { siteOrigin } from "./site";

export function pageMetadata(path: string, title: string, description: string, image?: string): Metadata {
  const origin = siteOrigin();
  const url = origin ? new URL(path, origin).href : undefined;
  const socialImage = origin ? new URL(image || "/assets/og/house-of-basu.jpg", origin).href : undefined;
  return {
    title, description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      title, description, url, type: "website", siteName: "The House of Basu",
      images: socialImage ? [{ url: socialImage, alt: title }] : undefined,
    },
    twitter: { card: socialImage ? "summary_large_image" : "summary", title, description, images: socialImage ? [socialImage] : undefined },
  };
}
