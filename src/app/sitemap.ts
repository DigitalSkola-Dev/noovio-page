import { SITE_URL } from "@/constants/seo";
import type { MetadataRoute } from "next";

const paths = ["/", "/privacy-policy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: new URL(path, SITE_URL).toString(),
  }));
}
