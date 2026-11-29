"use client";

import { motion } from "framer-motion";
import { Phone, MessageSquare, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import HeroCarousel from "./HeroCarousel";
import type { CompanyInfo, LandingContent, Language } from "@/lib/content-types";

type HeroProps = {
  company: CompanyInfo;
  t: LandingContent;
  lang: Language;
};

export default function Hero({ company, t, lang }: HeroProps) {
  return (
    <section className="relative">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl font-bold leading-tight md:text-5xl">
            {t.hero.title}
          </h1>
          <p className="mt-4 text-lg text-slate-600">{t.hero.subtitle}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={company.whatsapp} target="_blank" rel="noreferrer">
              <Button className="flex items-center gap-2 bg-[#25D366] text-white hover:bg-[#1ebe5d]">
                <MessageSquare className="h-4 w-4" />
                {t.hero.cta1}
              </Button>
            </a>
            <a href={`tel:${company.phone.replace(/\s/g, "")}`}>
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
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <HeroCarousel lang={lang} />
          <div className="mt-3 text-xs text-slate-400">{t.hero.caption}</div>
        </motion.div>
      </div>
    </section>
  );
}