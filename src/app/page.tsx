import type { Metadata } from "next";
import LandingPage from "./LandingPage";

export const metadata: Metadata = {
  title: "Antalya Havalimanı Transfer | Antalya Prime Transfer",
  description:
    "Antalya Airport Transfer, VIP Airport Transfer, hotel transfers and private daily tours. View vehicle options and fixed starting prices for 29 destinations across Antalya.",
  alternates: {
    canonical: "/",
    languages: {
      "tr-TR": "/",
      en: "/en/",
    },
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "/",
    siteName: "Antalya Prime Transfer",
    title: "Antalya Havalimanı Transfer | Antalya Prime Transfer",
    description:
      "Antalya ve çevresindeki destinasyonlar için VIP transfer seçenekleri, araç bilgileri ve başlangıç fiyatları.",
  },
};

export default function HomePage() {
  return <LandingPage lang="tr" />;
}