import type { Metadata } from "next";
import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/geist-mono/index.css";
import "./globals.css";
import "./explore.css";
import { Explore } from "../components/Explore";
import { origin, socialMetadata } from "../content/site";

export const metadata: Metadata = {
  metadataBase: origin,
  ...socialMetadata("Mani Bharathi V — Software Developer",
    "Explore full-stack and AI projects by Mani Bharathi V, including AppForge AI, EduReach and AI Blog Application.", "/"),
};

export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="en"><body><Explore>{children}</Explore></body></html>;
}
