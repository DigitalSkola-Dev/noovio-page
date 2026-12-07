import { SITE_URL } from "@/constants/seo";
import type { MetadataRoute } from "next";

// In production, Cloudflare's managed robots.txt is prepended to this file.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
