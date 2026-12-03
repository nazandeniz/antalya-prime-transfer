import Link from "next/link";
import { destinations } from "@/lib/destinations";
import { getDestinationSlug } from "@/lib/destination-locales";
import type { Language } from "@/lib/content-types";

type DestinationLinksProps = { lang: Language };

const labels: Record<Language, { eyebrow: string; title: string; body: string; price: string; link: string; quote: string; route: (name: string) => string }> = {
  tr: {
    eyebrow: "Havalimanı transfer rotaları",
    title: "Antalya Havalimanı’ndan Popüler Destinasyonlara Özel Transfer",
    body: "Varış noktanıza göre rota bilgilerini, araç seçeneklerini ve başlangıç fiyatlarını inceleyin. Rezervasyon öncesinde müsaitlik ve toplam fiyatı teyit edin.",
    price: "Araç seçenekleri ve başlangıç fiyatları",
    link: "Rota detaylarını incele",
    quote: "Teklif iste",
    route: (name) => `Antalya Havalimanı ${name} Transfer`,
  },
  en: {
    eyebrow: "Airport transfer routes",
    title: "Private Antalya Airport Transfers to Popular Destinations",
    body: "Explore route information, vehicle options and starting prices for your destination. Confirm availability and your total quote before booking.",
    price: "Vehicle options and starting prices",
    link: "View route details",
    quote: "Request a quote",
    route: (name) => `Antalya Airport to ${name}`,
  },
  de: {
    eyebrow: "Flughafentransfer-Routen",
    title: "Private Transfers vom Flughafen Antalya zu beliebten Urlaubszielen",
    body: "Entdecken Sie Routeninformationen, Fahrzeugoptionen und Einstiegspreise. Verfügbarkeit und Gesamtpreis werden vor der Buchung bestätigt.",
    price: "Fahrzeugoptionen und Einstiegspreise",
    link: "Routendetails ansehen",
    quote: "Angebot anfragen",
    route: (name) => `Flughafentransfer nach ${name}`,
  },
  ru: {
    eyebrow: "Маршруты трансфера из аэропорта",
    title: "Индивидуальные трансферы из аэропорта Антальи в популярные курортные районы",
    body: "Посмотрите информацию о маршрутах, автомобилях и начальных ценах. Наличие автомобиля и итоговую стоимость подтвердим до бронирования.",
    price: "Варианты автомобилей и начальные цены",
    link: "Подробнее о маршруте",
    quote: "Запросить цену",
    route: (name) => `Трансфер в ${name}`,
  },
};

export default function DestinationLinks({ lang }: DestinationLinksProps) {
  const t = labels[lang];
  const featuredDestinations = [...destinations, { key: "konyaalti", name: "Konyaaltı" }];
  return (
    <section id="destinations" className="scroll-mt-24 border-y border-slate-100 bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#765718]">{t.eyebrow}</p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-900 md:text-3xl">{t.title}</h2>
          <p className="mt-3 text-slate-600">{t.body}</p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredDestinations.map((destination) => (
            <Link key={destination.key} href={destination.key === "konyaalti" ? "#contact" : `/${lang === "tr" ? "" : lang + "/"}${getDestinationSlug(destination as (typeof destinations)[number], lang)}/`}
              className="group rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:-translate-y-1 hover:border-[#D4AF37] hover:bg-white hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]">
              <h3 className="text-lg font-semibold text-slate-900 group-hover:text-[#755313]">{t.route(destination.name)}</h3>
              <p className="mt-2 text-sm text-slate-600">{t.price}</p>
              <span className="mt-4 inline-flex text-sm font-semibold text-[#755313]">{destination.key === "konyaalti" ? t.quote : t.link} →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
