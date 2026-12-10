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
  title: "Уведомление об обработке персональных данных",
  description: "Информация об обработке персональных данных на сайте Antalya Prime Transfer.",
  alternates: { canonical: "/ru/uvedomlenie-o-personalnyh-dannyh/", languages: routes },
  robots: { index: true, follow: true },
};

export default function RussianPrivacyNoticePage() {
  return <PrivacyNotice lang="ru" />;
}
