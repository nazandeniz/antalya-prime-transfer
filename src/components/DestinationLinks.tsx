import Link from "next/link";
import { destinations } from "@/lib/destinations";

type DestinationLinksProps = {
  lang: "tr" | "en";
};

export default function DestinationLinks({ lang }: DestinationLinksProps) {
  const isEnglish = lang === "en";

  return (
    <section id="destinations" className="scroll-mt-24 border-y border-slate-100 bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#765718]">
            {isEnglish ? "Airport transfer routes" : "Havalimanı transfer rotaları"}
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-900 md:text-3xl">
            {isEnglish ? "Private Antalya Airport Transfers to Popular Destinations" : "Antalya Havalimanı'ndan Popüler Destinasyonlara Özel Transfer"}
          </h2>
          <p className="mt-3 text-slate-600">
            {isEnglish
              ? "Explore route information, vehicle options and starting prices for your destination. Confirm availability and your total quote before booking."
              : "Varış noktanıza göre rota bilgilerini, araç seçeneklerini ve başlangıç fiyatlarını inceleyin. Rezervasyon öncesinde müsaitlik ve toplam fiyatı teyit edin."}
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination) => (
            <Link
              key={destination.key}
              href={isEnglish ? `/en/${destination.enSlug}/` : `/${destination.trSlug}/`}
              className="group rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:-translate-y-1 hover:border-[#D4AF37] hover:bg-white hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              <h3 className="text-lg font-semibold text-slate-900 group-hover:text-[#755313]">
                {isEnglish ? `Antalya Airport to ${destination.name}` : `Antalya Havalimanı ${destination.name} Transfer`}
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                {isEnglish ? "Vehicle options and starting prices" : "Araç seçenekleri ve başlangıç fiyatları"}
              </p>
              <span className="mt-4 inline-flex text-sm font-semibold text-[#755313]">
                {isEnglish ? "View route details →" : "Rota detaylarını incele →"}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
