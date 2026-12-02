import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DestinationLandingPage from "@/components/DestinationLandingPage";
import { destinations, getDestinationBySlug } from "@/lib/destinations";
import { getDestinationSlug } from "@/lib/destination-locales";

export const dynamicParams = false;

export function generateStaticParams() {
  return destinations.map((destination) => ({ slug: destination.trSlug }));
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug, "tr");
  if (!destination) return {};

  const canonical = `/${destination.trSlug}/`;
  const english = `/en/${destination.enSlug}/`;
  const german = `/de/${getDestinationSlug(destination, "de")}/`;
  const russian = `/ru/${getDestinationSlug(destination, "ru")}/`;

  return {
    title: destination.tr.title,
    description: destination.tr.description,
    alternates: {
      canonical,
      languages: { "tr-TR": canonical, en: english, de: german, ru: russian, "x-default": canonical },
    },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      url: canonical,
      siteName: "Antalya Prime Transfer",
      title: destination.tr.title,
      description: destination.tr.description,
    },
  };
}

export default async function TurkishDestinationPage({ params }: PageProps) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug, "tr");
  if (!destination) notFound();

  const pageUrl = `https://antalyaprimetransfer.com/${destination.trSlug}/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: destination.tr.title,
        description: destination.tr.description,
        serviceType: "Private airport transfer",
        provider: { "@id": "https://antalyaprimetransfer.com/#business" },
        areaServed: { "@type": "Place", name: destination.name },
        url: pageUrl,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ana sayfa", item: "https://antalyaprimetransfer.com/" },
          { "@type": "ListItem", position: 2, name: destination.name, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <DestinationLandingPage destination={destination} lang="tr" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
