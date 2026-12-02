import type { MetadataRoute } from "next";
import { destinations } from "@/lib/destinations";

const siteUrl = "https://antalyaprimetransfer.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const homepageLanguages = {
    "tr-TR": `${siteUrl}/`,
    en: `${siteUrl}/en/`,
    "x-default": `${siteUrl}/`,
  };

  const homepageEntries: MetadataRoute.Sitemap = [
    {
      url: homepageLanguages["tr-TR"],
      changeFrequency: "weekly",
      priority: 1,
      alternates: { languages: homepageLanguages },
    },
    {
      url: homepageLanguages.en,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: { languages: homepageLanguages },
    },
  ];

  const destinationEntries: MetadataRoute.Sitemap = destinations.flatMap((destination) => {
    const turkishUrl = `${siteUrl}/${destination.trSlug}/`;
    const englishUrl = `${siteUrl}/en/${destination.enSlug}/`;
    const languages = { "tr-TR": turkishUrl, en: englishUrl, "x-default": turkishUrl };

    return [
      {
        url: turkishUrl,
        changeFrequency: "monthly" as const,
        priority: 0.8,
        alternates: { languages },
      },
      {
        url: englishUrl,
        changeFrequency: "monthly" as const,
        priority: 0.8,
        alternates: { languages },
      },
    ];
  });

  return [...homepageEntries, ...destinationEntries];
}
