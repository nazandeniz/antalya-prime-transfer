import type { Metadata } from "next";
import LandingPage from "../LandingPage";

export const metadata: Metadata = {
  title: "Antalya Airport Transfer & VIP Vehicles | Antalya Prime Transfer",
  description:
    "Request an Antalya Airport transfer and view the same vehicle options and TL starting prices as our Turkish page. Routes include Belek, Side, Alanya, Kemer, Lara and 29 destinations.",
  alternates: {
    canonical: "/en/",
    languages: {
      "tr-TR": "/",
      en: "/en/",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/en/",
    siteName: "Antalya Prime Transfer",
    title: "Antalya Airport Transfer | Antalya Prime Transfer",
    description:
      "Choose a route, compare the same vehicle options and TL starting prices, and request your private Antalya transfer on WhatsApp.",
  },
};

export default function EnglishPage() {
  return <LandingPage lang="en" />;
}