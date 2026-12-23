import type { MetadataRoute } from "next";
import { projects } from "../content/profile";
import { origin } from "../content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...projects.map(p => "/projects/" + p.slug)].map(path => ({
    url: new URL(path, origin).href,
  }));
}
