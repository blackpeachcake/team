import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://olaflab.com",
      lastModified: new Date(2026, 11, 10), // 빌드마다 바뀌지 않도록 고정
    },
  ];
}
