import type { MetadataRoute } from "next";

const siteUrl = "https://www.twowellwipes.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date("2026-12-02"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: siteUrl + "/case-studies/private-label-feminine-wipes",
      lastModified: new Date("2026-12-02"),
    },
  ];
}
