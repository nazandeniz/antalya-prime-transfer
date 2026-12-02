import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DestinationLandingPage from "@/components/DestinationLandingPage";
import { destinations, getDestinationBySlug } from "@/lib/destinations";
import { getDestinationLocale, getDestinationSlug } from "@/lib/destination-locales";

export const dynamicParams = false;

export function generateStaticParams() {
  return destinations.map((destination) => ({ slug: getDestinationSlug(destination, "ru") }));
}

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const destination = destinations.find((item) => getDestinationSlug(item, "ru") === slug);
  if (!destination) return {};
  const content = getDestinationLocale(destination, "ru");
  const canonical = "/ru/" + slug + "/";
  const tr = "/" + destination.trSlug + "/";
  const en = "/en/" + destination.enSlug + "/";
  const de = "/de/" + getDestinationSlug(destination, "de") + "/";
  const ru = "/ru/" + getDestinationSlug(destination, "ru") + "/";
  return {
    title: content.title,
    description: content.description,
    alternates: { canonical, languages: { "tr-TR": tr, en, de, ru, "x-default": tr } },
    openGraph: { type: "website", locale: "ru_RU", url: canonical, siteName: "Antalya Prime Transfer", title: content.title, description: content.description },
  };
}

export default async function RussianDestinationPage({ params }: PageProps) {
  const { slug } = await params;
  const destination = destinations.find((item) => getDestinationSlug(item, "ru") === slug);
  if (!destination) notFound();
  const content = getDestinationLocale(destination, "ru");
  const pageUrl = "https://antalyaprimetransfer.com/ru/" + slug + "/";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": pageUrl + "#service",
        name: content.title,
        description: content.description,
        serviceType: "Private airport transfer",
        provider: { "@id": "https://antalyaprimetransfer.com/#business" },
        areaServed: { "@type": "Place", name: destination.name },
        url: pageUrl,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Главная", item: "https://antalyaprimetransfer.com/ru/" },
          { "@type": "ListItem", position: 2, name: destination.name, item: pageUrl },
        ],
      },
    ],
  };
  return (
    <>
      <DestinationLandingPage destination={destination} lang="ru" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
