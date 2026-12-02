import { Phone, MessageSquare, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import HeroCarousel from "./HeroCarousel";
import type { CompanyInfo, LandingContent, Language } from "@/lib/content-types";
import { trackEvent } from "@/lib/analytics";

type HeroProps = {
  company: CompanyInfo;
  t: LandingContent;
  lang: Language;
};

export default function Hero({ company, t, lang }: HeroProps) {
  return (
    <section className="relative">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2">
        <div>
          <h1 className="text-3xl font-bold leading-tight md:text-5xl">
            {t.hero.title}
          </h1>
          <p className="mt-4 text-lg text-slate-600">{t.hero.subtitle}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={company.whatsapp} target="_blank" rel="noreferrer" onClick={() => trackEvent("contact_click", { method: "whatsapp", language: lang })}>
              <Button className="flex items-center gap-2 bg-[#168A42] text-white hover:bg-[#116F36]">
                <MessageSquare className="h-4 w-4" />
                {t.hero.cta1}
              </Button>
            </a>
            <a href={`tel:${company.phone.replace(/\s/g, "")}`} onClick={() => trackEvent("contact_click", { method: "phone", language: lang })}>
              <Button className="flex items-center gap-2 bg-black text-white hover:bg-neutral-800">
                <Phone className="h-4 w-4" />
                {t.hero.cta2}
              </Button>
            </a>
          </div>
          <ul className="mt-6 flex flex-wrap gap-3 text-sm text-slate-600">
            {t.badges.map((badge: string, index: number) => (
              <li key={index} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4" />
                {badge}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <HeroCarousel lang={lang} />
          <div className="mt-3 text-xs text-slate-500">{t.hero.caption}</div>
        </div>
      </div>
    </section>
  );
}
