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
  title: "Personal Data Protection Notice",
  description: "Personal data processing notice for the Antalya Prime Transfer website.",
  alternates: { canonical: "/en/privacy-notice/", languages: routes },
  robots: { index: true, follow: true },
};

export default function PrivacyNoticePage() {
  return <PrivacyNotice lang="en" />;
}
