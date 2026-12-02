import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DestinationLandingPage from "@/components/DestinationLandingPage";
import { destinations, getDestinationBySlug } from "@/lib/destinations";
import { getDestinationSlug } from "@/lib/destination-locales";

export const dynamicParams = false;

export function generateStaticParams() {
  return destinations.map((destination) => ({ slug: destination.enSlug }));
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug, "en");
  if (!destination) return {};

  const canonical = `/en/${destination.enSlug}/`;
  const turkish = `/${destination.trSlug}/`;
  const german = `/de/${getDestinationSlug(destination, "de")}/`;
  const russian = `/ru/${getDestinationSlug(destination, "ru")}/`;

  return {
    title: destination.en.title,
    description: destination.en.description,
    alternates: {
      canonical,
      languages: { "tr-TR": turkish, en: canonical, de: german, ru: russian, "x-default": turkish },
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonical,
      siteName: "Antalya Prime Transfer",
      title: destination.en.title,
      description: destination.en.description,
    },
  };
}

export default async function EnglishDestinationPage({ params }: PageProps) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug, "en");
  if (!destination) notFound();

  const pageUrl = `https://antalyaprimetransfer.com/en/${destination.enSlug}/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: destination.en.title,
        description: destination.en.description,
        serviceType: "Private airport transfer",
        provider: { "@id": "https://antalyaprimetransfer.com/#business" },
        areaServed: { "@type": "Place", name: destination.name },
        url: pageUrl,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://antalyaprimetransfer.com/en/" },
          { "@type": "ListItem", position: 2, name: destination.name, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <DestinationLandingPage destination={destination} lang="en" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
