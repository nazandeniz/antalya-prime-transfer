import type { Metadata } from "next";
import LandingPage from "../../LandingPage";

export const metadata: Metadata = {
  title: "Antalya Airport Transfer",
  description:
    "Book an Antalya Airport transfer and view the same vehicle options and TL starting prices for 29 destinations, including Belek, Side, Alanya, Kemer and Lara.",
  alternates: {
    canonical: "/en/",
    languages: {
      "tr-TR": "/",
      en: "/en/",
      de: "/de/",
      ru: "/ru/",
      "x-default": "/",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/en/",
    siteName: "Antalya Prime Transfer",
    title: "Antalya Airport Transfer",
    description:
      "Choose your route, view vehicle options and TL starting prices, and request your private Antalya transfer on WhatsApp.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Antalya Airport Transfer",
    description:
      "Private Antalya airport transfers, VIP vehicles and daily tours.",
  },
};

export default function EnglishPage() {
  return <LandingPage lang="en" />;
}
