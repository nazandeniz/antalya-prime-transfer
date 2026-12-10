import type { Metadata } from "next";
import PrivacyNotice from "@/components/PrivacyNotice";

const routes = {
  "tr-TR": "/kvkk/",
  en: "/en/privacy-notice/",
  de: "/de/datenschutzhinweise/",
  ru: "/ru/uvedomlenie-o-personalnyh-dannyh/",
  "x-default": "/kvkk/",
};

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni",
  description: "Antalya Prime Transfer internet sitesi üzerinden kişisel verilerin işlenmesine ilişkin KVKK aydınlatma metni.",
  alternates: { canonical: "/kvkk/", languages: routes },
  robots: { index: true, follow: true },
};

export default function KvkkPage() {
  return <PrivacyNotice lang="tr" />;
}
