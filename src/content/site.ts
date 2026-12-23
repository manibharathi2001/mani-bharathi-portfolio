import type { Metadata } from "next";

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const origin = new URL(process.env.SITE_URL || (host ? "https://" + host : "http://localhost:3000"));

export function socialMetadata(title: string, description: string, path: string): Metadata {
  const image = { url: "/social.png", width: 1200, height: 630, alt: "Mani Bharathi V, Software Developer" };
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { type: "website", title, description, url: path, images: [image], siteName: "Mani Bharathi V" },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
