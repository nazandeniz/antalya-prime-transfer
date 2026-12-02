import type { Metadata } from "next";
import LandingPage from "../../LandingPage";

export const metadata: Metadata = {
  title: "Трансфер из аэропорта Антальи | Antalya Prime Transfer",
  description: "Индивидуальный трансфер из аэропорта Антальи в Белек, Сиде, Лару, Кемер и Аланию. Выберите автомобиль и запросите стоимость поездки.",
  alternates: {
    canonical: "/ru/",
    languages: { "tr-TR": "/", en: "/en/", de: "/de/", ru: "/ru/", "x-default": "/" },
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "/ru/",
    siteName: "Antalya Prime Transfer",
  },
};

export default function RussianPage() {
  return <LandingPage lang="ru" />;
}
