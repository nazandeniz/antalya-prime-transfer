import type { MetadataRoute } from "next";
import { destinations } from "@/lib/destinations";
import { getDestinationSlug } from "@/lib/destination-locales";

const siteUrl = "https://antalyaprimetransfer.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const homepageLanguages = {
    "tr-TR": siteUrl + "/",
    en: siteUrl + "/en/",
    de: siteUrl + "/de/",
    ru: siteUrl + "/ru/",
    "x-default": siteUrl + "/",
  };

  const homepageEntries: MetadataRoute.Sitemap = [
    { url: homepageLanguages["tr-TR"], changeFrequency: "weekly", priority: 1, alternates: { languages: homepageLanguages } },
    { url: homepageLanguages.en, changeFrequency: "weekly", priority: 0.9, alternates: { languages: homepageLanguages } },
    { url: homepageLanguages.de, changeFrequency: "weekly", priority: 0.9, alternates: { languages: homepageLanguages } },
    { url: homepageLanguages.ru, changeFrequency: "weekly", priority: 0.9, alternates: { languages: homepageLanguages } },
  ];

  const destinationEntries: MetadataRoute.Sitemap = destinations.flatMap((destination) => {
    const tr = siteUrl + "/" + destination.trSlug + "/";
    const en = siteUrl + "/en/" + destination.enSlug + "/";
    const de = siteUrl + "/de/" + getDestinationSlug(destination, "de") + "/";
    const ru = siteUrl + "/ru/" + getDestinationSlug(destination, "ru") + "/";
    const languages = { "tr-TR": tr, en, de, ru, "x-default": tr };
    return [tr, en, de, ru].map((url) => ({
      url,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: { languages },
    }));
  });

  return [...homepageEntries, ...destinationEntries];
}
