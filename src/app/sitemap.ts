import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/case-studies";

const base = "https://www.pankajstrategy.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/work", "/about", "/thinking"].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));

  const caseStudyRoutes = caseStudies.map((study) => ({
    url: `${base}/work/${study.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...caseStudyRoutes];
}
