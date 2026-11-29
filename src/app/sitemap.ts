import type { MetadataRoute } from "next";

const siteUrl = "https://antalyaprimetransfer.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    "tr-TR": `${siteUrl}/`,
    en: `${siteUrl}/en/`,
  };

  return [
    {
      url: languages["tr-TR"],
      changeFrequency: "weekly",
      priority: 1,
      alternates: { languages },
    },
    {
      url: languages.en,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: { languages },
    },
  ];
}
