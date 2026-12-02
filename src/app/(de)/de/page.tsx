import type { Metadata } from "next";
import LandingPage from "../../LandingPage";

export const metadata: Metadata = {
  title: "Privater Flughafentransfer Antalya | Antalya Prime Transfer",
  description: "Privater Flughafentransfer vom Flughafen Antalya nach Belek, Side, Lara, Kemer und Alanya. Fahrzeugoptionen und persönliche Transferangebote anfragen.",
  alternates: {
    canonical: "/de/",
    languages: { "tr-TR": "/", en: "/en/", de: "/de/", ru: "/ru/", "x-default": "/" },
  },
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: "/de/",
    siteName: "Antalya Prime Transfer",
  },
};

export default function GermanPage() {
  return <LandingPage lang="de" />;
}
