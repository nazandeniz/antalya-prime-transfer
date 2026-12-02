import Link from "next/link";
import { ArrowLeft, CheckCircle2, MessageCircle } from "lucide-react";
import { destinations } from "@/lib/destinations";
import { getDestinationLocale, getDestinationSlug } from "@/lib/destination-locales";
import { fleetVehicleSpecs, type FleetVehicleKey } from "@/lib/fleet-pricing";
import type { Destination } from "@/lib/destinations";
import type { Language } from "@/lib/content-types";
import { trackEvent } from "@/lib/analytics";

type DestinationLandingPageProps = { destination: Destination; lang: Language };

const vehicleDetails: { key: FleetVehicleKey; names: Record<Language, string> }[] = [
  { key: "vito", names: { tr: "Vito Minivan", en: "Vito Minivan", de: "Vito Minivan", ru: "Vito Minivan" } },
  { key: "maybach", names: { tr: "Maybach", en: "Maybach", de: "Maybach", ru: "Maybach" } },
  { key: "minibus", names: { tr: "Minibüs", en: "Minibus", de: "Minibus", ru: "Микроавтобус" } },
];

const ui: Record<Language, {
  home: string; breadcrumb: string; service: string; quote: string; vehicles: string;
  passengers: string; luggage: string; price: string; priceNote: string; planning: string;
  faq: string; otherRoutes: string; back: string; whatsapp: string; phone: string;
}> = {
  tr: {
    home: "Ana sayfa", breadcrumb: "Sayfa konumu", service: "Özel havalimanı transferi",
    quote: "WhatsApp'tan fiyat iste", vehicles: "araç seçenekleri", passengers: "Yolcu",
    luggage: "Valiz", price: "Başlangıç fiyatı", priceNote: "Fiyatlar TL cinsinden başlangıç tutarlarıdır; rezervasyon öncesinde teyit edilmelidir.",
    planning: "transferinizi planlayın", faq: "Sık sorulan sorular", otherRoutes: "Diğer Antalya transfer rotalarını inceleyin",
    back: "Ana sayfaya dön", whatsapp: "Merhaba, özel transfer için fiyat ve müsaitlik bilgisi almak istiyorum.",
    phone: "Telefon",
  },
  en: {
    home: "Home", breadcrumb: "Breadcrumb", service: "Private airport transfer",
    quote: "Request a WhatsApp quote", vehicles: "vehicle options", passengers: "Passengers",
    luggage: "Luggage", price: "Starting price", priceNote: "Prices are starting rates in TRY and must be confirmed before booking.",
    planning: "Plan your transfer", faq: "Frequently asked questions", otherRoutes: "Explore other Antalya transfer routes",
    back: "Back to homepage", whatsapp: "Hello, I would like to request a private transfer. Please confirm availability and the total price.",
    phone: "Phone",
  },
  de: {
    home: "Startseite", breadcrumb: "Brotkrumennavigation", service: "Privater Flughafentransfer",
    quote: "Angebot über WhatsApp anfragen", vehicles: "Fahrzeugoptionen", passengers: "Fahrgäste",
    luggage: "Koffer", price: "Einstiegspreis", priceNote: "Die Preise sind Einstiegspreise in TRY. Den Gesamtpreis bitte vor der Buchung bestätigen.",
    planning: "Planen Sie Ihren Transfer", faq: "Häufig gestellte Fragen", otherRoutes: "Weitere Transferziele in Antalya",
    back: "Zur Startseite", whatsapp: "Guten Tag, ich möchte einen privaten Transfer anfragen. Bitte bestätigen Sie Verfügbarkeit und Gesamtpreis.",
    phone: "Telefon",
  },
  ru: {
    home: "Главная", breadcrumb: "Навигация", service: "Индивидуальный трансфер из аэропорта",
    quote: "Запросить цену в WhatsApp", vehicles: "варианты автомобилей", passengers: "Пассажиры",
    luggage: "Чемоданы", price: "Начальная цена", priceNote: "Указаны начальные цены в TRY. Итоговую стоимость необходимо подтвердить до бронирования.",
    planning: "Планирование поездки", faq: "Часто задаваемые вопросы", otherRoutes: "Другие направления трансфера в Анталье",
    back: "На главную", whatsapp: "Здравствуйте! Хочу запросить индивидуальный трансфер. Пожалуйста, подтвердите наличие автомобиля и полную стоимость.",
    phone: "Телефон",
  },
};

export default function DestinationLandingPage({ destination, lang }: DestinationLandingPageProps) {
  const content = lang === "tr" ? destination.tr : lang === "en" ? destination.en : getDestinationLocale(destination, lang);
  const labels = ui[lang];
  const whatsappMessage = lang === "tr"
    ? `Merhaba, Antalya Havalimanı'ndan ${destination.name} transferi için fiyat ve müsaitlik bilgisi almak istiyorum.`
    : labels.whatsapp + (lang === "en" ? ` Route: Antalya Airport to ${destination.name}.` : lang === "de" ? ` Ziel: ${destination.name}.` : ` Маршрут: аэропорт Антальи — ${destination.name}.`);
  const whatsappUrl = "https://wa.me/905378237524?text=" + encodeURIComponent(whatsappMessage);
  const locale = ({ tr: "tr-TR", en: "en-US", de: "de-DE", ru: "ru-RU" })[lang];

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-5">
          <Link href={lang === "tr" ? "/" : lang === "en" ? "/en/" : lang === "de" ? "/de/" : "/ru/"} className="font-semibold text-slate-900">
            Antalya Prime Transfer
          </Link>
          <nav aria-label="Language selection" className="flex flex-wrap items-center gap-1">
            {(["tr", "en", "de", "ru"] as Language[]).map((language) => (
              <Link key={language} href={`/${language === "tr" ? "" : language + "/"}${language === "tr" || language === "en" ? getDestinationSlug(destination, language) + "/" : getDestinationSlug(destination, language) + "/"}`}
                hrefLang={language} aria-current={lang === language ? "page" : undefined}
                className={"rounded-lg border px-3 py-2 text-xs font-semibold " + (lang === language ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 text-slate-600 hover:bg-slate-50")}>
                {language.toUpperCase()}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-12 md:py-16">
        <nav aria-label={labels.breadcrumb} className="mb-6 text-sm text-slate-500">
          <Link href={lang === "tr" ? "/" : lang === "en" ? "/en/" : lang === "de" ? "/de/" : "/ru/"} className="hover:text-slate-900">{labels.home}</Link>
          <span className="mx-2">/</span><span aria-current="page">{destination.name}</span>
        </nav>

        <section className="rounded-3xl bg-slate-950 px-6 py-10 text-white shadow-xl md:px-10 md:py-14">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#E6C56F]">{labels.service}</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight md:text-5xl">{content.title}</h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-200 md:text-lg">{content.intro}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 font-semibold text-slate-950 transition hover:bg-[#1ebe5d]">
              <MessageCircle className="h-5 w-5" />{labels.quote}
            </a>
            <a href="tel:+905378237524" onClick={() => trackEvent("contact_click", { method: "phone", destination: destination.name, language: lang })} className="inline-flex items-center rounded-xl border border-white/30 px-5 py-3 font-semibold text-white transition hover:bg-white/10">+90 537 823 75 24</a>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-slate-900 md:text-3xl">
            {lang === "tr" ? `Antalya Havalimanı ${destination.name}: ${labels.vehicles}` : lang === "en" ? `Antalya Airport to ${destination.name}: ${labels.vehicles}` : lang === "de" ? `Flughafentransfer nach ${destination.name}: ${labels.vehicles}` : `Трансфер в ${destination.name}: ${labels.vehicles}`}
          </h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-600">
            {lang === "tr" ? "Aşağıdaki tutarlar bu rota için yayınlanan başlangıç fiyatlarıdır. Kesin teklif, tam varış noktanıza ve rezervasyon ayrıntılarınıza göre teyit edilir." : lang === "en" ? "The following are the published starting prices for this route. The final quote depends on your exact destination and booking details." : lang === "de" ? "Die folgenden Beträge sind veröffentlichte Einstiegspreise für diese Route. Das endgültige Angebot hängt von der genauen Zieladresse und den Buchungsdetails ab." : "Ниже указаны опубликованные начальные цены для этого маршрута. Итоговое предложение зависит от точного адреса и деталей поездки."}
          </p>
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100 text-slate-700"><tr>
                <th scope="col" className="px-4 py-4 font-semibold">{lang === "tr" ? "Araç" : lang === "en" ? "Vehicle" : lang === "de" ? "Fahrzeug" : "Автомобиль"}</th>
                <th scope="col" className="px-4 py-4 font-semibold">{labels.passengers}</th>
                <th scope="col" className="px-4 py-4 font-semibold">{labels.luggage}</th>
                <th scope="col" className="px-4 py-4 text-right font-semibold">{labels.price}</th>
              </tr></thead>
              <tbody>{vehicleDetails.map((vehicle) => {
                const specs = fleetVehicleSpecs[vehicle.key];
                return <tr key={vehicle.key} className="border-t border-slate-100">
                  <th scope="row" className="px-4 py-4 font-medium text-slate-900">{vehicle.names[lang]}</th>
                  <td className="px-4 py-4 text-slate-600">{specs.passengers}</td>
                  <td className="px-4 py-4 text-slate-600">{specs.suitcases}</td>
                  <td className="px-4 py-4 text-right font-semibold text-slate-900">{new Intl.NumberFormat(locale).format(destination.prices[vehicle.key])} TRY</td>
                </tr>;
              })}</tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-slate-500">{labels.priceNote}</p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-slate-900">{labels.planning}</h2>
          <ul className="mt-5 grid gap-3 md:grid-cols-3">
            {content.details.map((detail) => <li key={detail} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-700"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#A47B25]" />{detail}</li>)}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-slate-900">{labels.faq}</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {content.faq.map((item) => <article key={item.question} className="rounded-xl border border-slate-200 bg-white p-5"><h3 className="font-semibold text-slate-900">{item.question}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{item.answer}</p></article>)}
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-[#D4AF37]/40 bg-amber-50/60 p-6">
          <h2 className="text-xl font-semibold text-slate-900">{labels.otherRoutes}</h2>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm">
            {destinations.filter((item) => item.key !== destination.key).map((item) => <li key={item.key}>
              <Link className="font-medium text-[#8A651C] underline-offset-4 hover:underline" href={`/${lang === "tr" ? "" : lang + "/"}${getDestinationSlug(item, lang)}/`}>
                {lang === "tr" ? `Antalya Havalimanı ${item.name} Transfer` : lang === "en" ? `Antalya Airport to ${item.name}` : lang === "de" ? `Flughafentransfer nach ${item.name}` : `Трансфер в ${item.name}`}
              </Link>
            </li>)}
          </ul>
          <Link href={lang === "tr" ? "/" : lang === "en" ? "/en/" : lang === "de" ? "/de/" : "/ru/"} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-800 hover:underline"><ArrowLeft className="h-4 w-4" />{labels.back}</Link>
        </section>
      </div>
    </main>
  );
}
