"use client";

import { motion } from "framer-motion";
import { Phone, MessageSquare, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import HeroCarousel from "./HeroCarousel";

type HeroProps = {
  company: any;
  t: any;
};

export default function Hero({
  company,
  t,
}: HeroProps) {
  return (
    <section className="relative">
      <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">
            {t.hero.title}
          </h1>

          <p className="mt-4 text-lg text-slate-600">
            {t.hero.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href={company.whatsapp} target="_blank" rel="noreferrer">
              <Button className="flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white">
                <MessageSquare className="w-4 h-4" />
                {t.hero.cta1}
              </Button>
            </a>

            <a href={`tel:${company.phone.replace(/\s/g, "")}`}>
              <Button className="flex items-center gap-2 bg-black hover:bg-neutral-800 text-white">
                <Phone className="w-4 h-4" />
                {t.hero.cta2}
              </Button>
            </a>
          </div>

          <ul className="mt-6 flex flex-wrap gap-3 text-sm text-slate-600">
            {t.badges.map((b: string, i: number) => (
              <li key={i} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                {b}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <HeroCarousel />

          <div className="mt-3 text-xs text-slate-400">
            Reliable Antalya Airport Transfers • Available 24/7
          </div>
        </motion.div>
      </div>
    </section>
  );
}