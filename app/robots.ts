import type { MetadataRoute } from "next";

/** Prospect pages are shared by link only. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
