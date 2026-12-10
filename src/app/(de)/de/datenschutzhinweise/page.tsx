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
  title: "Datenschutzhinweis",
  description: "Informationen zur Verarbeitung personenbezogener Daten auf der Website von Antalya Prime Transfer.",
  alternates: { canonical: "/de/datenschutzhinweise/", languages: routes },
  robots: { index: true, follow: true },
};

export default function DatenschutzhinweisePage() {
  return <PrivacyNotice lang="de" />;
}
