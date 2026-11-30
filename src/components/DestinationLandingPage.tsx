import Link from "next/link";
import { ArrowLeft, CheckCircle2, MessageCircle } from "lucide-react";
import { destinations } from "@/lib/destinations";
import { fleetVehicleSpecs, type FleetVehicleKey } from "@/lib/fleet-pricing";
import type { Destination } from "@/lib/destinations";

type DestinationLandingPageProps = {
  destination: Destination;
  lang: "tr" | "en";
};

const vehicleDetails: { key: FleetVehicleKey; trName: string; enName: string }[] = [
  { key: "vito", trName: "Vito Minivan", enName: "Vito Minivan" },
  { key: "maybach", trName: "Maybach", enName: "Maybach" },
  { key: "minibus", trName: "Minibüs", enName: "Minibus" },
];

export default function DestinationLandingPage({ destination, lang }: DestinationLandingPageProps) {
  const isEnglish = lang === "en";
  const content = destination[lang];
  const whatsappMessage = isEnglish
    ? `Hello, I would like to request an Antalya Airport to ${destination.name} transfer. Please confirm availability and the total price.`
    : `Merhaba, Antalya Havalimanı'ndan ${destination.name} transferi için fiyat ve müsaitlik bilgisi almak istiyorum.`;
  const whatsappUrl = `https://wa.me/905378237524?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
          <Link href={isEnglish ? "/en/" : "/"} className="font-semibold text-slate-900">
            Antalya Prime Transfer
          </Link>
          <Link href={isEnglish ? `/${destination.trSlug}/` : `/en/${destination.enSlug}/`} hrefLang={isEnglish ? "tr" : "en"} className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium hover:border-[#D4AF37]">
            {isEnglish ? "Türkçe" : "English"}
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-12 md:py-16">
        <nav aria-label={isEnglish ? "Breadcrumb" : "Sayfa konumu"} className="mb-6 text-sm text-slate-500">
          <Link href={isEnglish ? "/en/" : "/"} className="hover:text-slate-900">
            {isEnglish ? "Home" : "Ana sayfa"}
          </Link>
          <span className="mx-2">/</span>
          <span aria-current="page">{destination.name}</span>
        </nav>

        <section className="rounded-3xl bg-slate-950 px-6 py-10 text-white shadow-xl md:px-10 md:py-14">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#E6C56F]">
            {isEnglish ? "Private airport transfer" : "Özel havalimanı transferi"}
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight md:text-5xl">{content.title}</h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-200 md:text-lg">{content.intro}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 font-semibold text-slate-950 transition hover:bg-[#1ebe5d]">
              <MessageCircle className="h-5 w-5" />
              {isEnglish ? "Request a WhatsApp quote" : "WhatsApp'tan fiyat iste"}
            </a>
            <a href="tel:+905378237524" className="inline-flex items-center rounded-xl border border-white/30 px-5 py-3 font-semibold text-white transition hover:bg-white/10">
              +90 537 823 75 24
            </a>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-slate-900 md:text-3xl">
            {isEnglish ? `Antalya Airport to ${destination.name}: vehicle options` : `Antalya Havalimanı ${destination.name}: araç seçenekleri`}
          </h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-600">
            {isEnglish
              ? "The following are the published starting prices for this route. The final quote depends on your exact destination and booking details; confirm availability and the total with the team before travel."
              : "Aşağıdaki tutarlar bu rota için yayınlanan başlangıç fiyatlarıdır. Kesin teklif, tam varış noktanıza ve rezervasyon ayrıntılarınıza göre teyit edilir; yolculuk öncesinde müsaitlik ve toplam fiyatı ekibimizden onaylatın."}
          </p>

          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100 text-slate-700">
                <tr>
                  <th scope="col" className="px-4 py-4 font-semibold">{isEnglish ? "Vehicle" : "Araç"}</th>
                  <th scope="col" className="px-4 py-4 font-semibold">{isEnglish ? "Passengers" : "Yolcu"}</th>
                  <th scope="col" className="px-4 py-4 font-semibold">{isEnglish ? "Luggage" : "Valiz"}</th>
                  <th scope="col" className="px-4 py-4 text-right font-semibold">{isEnglish ? "Starting price" : "Başlangıç fiyatı"}</th>
                </tr>
              </thead>
              <tbody>
                {vehicleDetails.map((vehicle) => {
                  const specs = fleetVehicleSpecs[vehicle.key];
                  return (
                  <tr key={vehicle.key} className="border-t border-slate-100">
                    <th scope="row" className="px-4 py-4 font-medium text-slate-900">{isEnglish ? vehicle.enName : vehicle.trName}</th>
                    <td className="px-4 py-4 text-slate-600">{specs.passengers}</td>
                    <td className="px-4 py-4 text-slate-600">{specs.suitcases}</td>
                    <td className="px-4 py-4 text-right font-semibold text-slate-900">
                      {new Intl.NumberFormat(isEnglish ? "en-US" : "tr-TR").format(destination.prices[vehicle.key])} TL
                    </td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            {isEnglish ? "Prices are starting rates in TRY and must be confirmed before booking." : "Fiyatlar TL cinsinden başlangıç tutarlarıdır; rezervasyon öncesinde teyit edilmelidir."}
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-slate-900">
            {isEnglish ? `Planning your transfer to ${destination.name}` : `${destination.name} transferinizi planlayın`}
          </h2>
          <ul className="mt-5 grid gap-3 md:grid-cols-3">
            {content.details.map((detail) => (
              <li key={detail} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-700">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#A47B25]" />
                {detail}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-slate-900">
            {isEnglish ? "Frequently asked questions" : "Sık sorulan sorular"}
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {content.faq.map((item) => (
              <article key={item.question} className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="font-semibold text-slate-900">{item.question}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-[#D4AF37]/40 bg-amber-50/60 p-6">
          <h2 className="text-xl font-semibold text-slate-900">
            {isEnglish ? "Explore other Antalya transfer routes" : "Diğer Antalya transfer rotalarını inceleyin"}
          </h2>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm">
            {destinations.filter((item) => item.key !== destination.key).map((item) => (
              <li key={item.key}>
                <Link className="font-medium text-[#8A651C] underline-offset-4 hover:underline" href={isEnglish ? `/en/${item.enSlug}/` : `/${item.trSlug}/`}>
                  {isEnglish ? `Antalya Airport to ${item.name}` : `Antalya Havalimanı ${item.name} Transfer`}
                </Link>
              </li>
            ))}
          </ul>
          <Link href={isEnglish ? "/en/" : "/"} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-800 hover:underline">
            <ArrowLeft className="h-4 w-4" />
            {isEnglish ? "Back to homepage" : "Ana sayfaya dön"}
          </Link>
        </section>
      </div>
    </main>
  );
}
