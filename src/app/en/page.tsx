import type { Metadata } from "next";
import EnglishLanding from "./EnglishLanding";

export const metadata: Metadata = {
  title: "Antalya Airport Transfer & Private VIP Transfers",
  description:
    "Request a private Antalya Airport transfer to Belek, Side, Alanya, Kemer, Lara and nearby destinations. Choose your pick-up and drop-off locations and contact our team on WhatsApp.",
  alternates: {
    canonical: "/en/",
    languages: {
      "tr-TR": "/",
      "en": "/en/",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/en/",
    siteName: "Antalya Prime Transfer",
    title: "Antalya Airport Transfer | Antalya Prime Transfer",
    description:
      "Choose your route and request a private airport transfer in Antalya. Availability and final price confirmed by our team.",
  },
};

export default function EnglishPage() {
  return <EnglishLanding />;
}
