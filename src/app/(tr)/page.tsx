import type { Metadata } from "next";
import LandingPage from "../LandingPage";

export const metadata: Metadata = {
  title: "Antalya Havalimanı Transfer ve VIP Transfer",
  description:
    "Antalya Havalimanı transferi, VIP araç seçenekleri ve 29 destinasyon için başlangıç fiyatları. Belek, Side, Alanya, Kemer, Lara ve çevresine özel transfer.",
  alternates: {
    canonical: "/",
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
    locale: "tr_TR",
    url: "/",
    siteName: "Antalya Prime Transfer",
    title: "Antalya Havalimanı Transfer ve VIP Transfer",
    description:
      "Antalya ve çevresindeki destinasyonlar için VIP transfer seçenekleri, araç bilgileri ve başlangıç fiyatları.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Antalya Havalimanı Transfer ve VIP Transfer",
    description:
      "Antalya genelinde özel havalimanı transferi ve VIP araç seçenekleri.",
  },
};

export default function HomePage() {
  return <LandingPage lang="tr" />;
}
