"use client";

import Image from "next/image";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CompanyInfo, LandingContent, Language } from "@/lib/content-types";

const languageOptions: { code: Language; label: string; href: string }[] = [
  { code: "tr", label: "TR", href: "/" },
  { code: "en", label: "EN", href: "/en/" },
  { code: "de", label: "DE", href: "/de/" },
  { code: "ru", label: "RU", href: "/ru/" },
];

type NavbarProps = {
  company: Pick<CompanyInfo, "name" | "city" | "phone">;
  lang: Language;
  t: LandingContent;
};

export default function Navbar({ company, lang, t }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[82px] max-w-7xl items-center justify-between px-4 sm:px-6">
        <a
          href={lang === "tr" ? "/" : `/${lang}/`}
          className="flex items-center transition-transform duration-300 hover:scale-[1.02]"
          aria-label={company.name}
        >
          <Image
            src="/logo.png"
            alt={company.name}
            width={215}
            height={60}
            priority
            className="h-[60px] w-auto"
          />
        </a>

        <nav className="hidden items-center gap-6 text-[15px] font-medium text-neutral-700 lg:flex">
          <a href="#services" className="transition-colors hover:text-[#D4AF37]">{t.nav.services}</a>
          <a href="#destinations" className="transition-colors hover:text-[#D4AF37]">{t.nav.destinations}</a>
          <a href="#fleet" className="transition-colors hover:text-[#D4AF37]">{t.nav.fleet}</a>
          <a href="#faq" className="transition-colors hover:text-[#D4AF37]">{t.nav.faq}</a>
          <a href="#contact" className="transition-colors hover:text-[#D4AF37]">{t.nav.contact}</a>
        </nav>

        <div className="flex items-center gap-3">
          <nav aria-label="Language selection" className="flex items-center gap-1 rounded-xl border border-slate-200 p-1">
            {languageOptions.map((option) => (
              <a key={option.code} href={option.href} hrefLang={option.code}
                aria-current={lang === option.code ? "page" : undefined}
                aria-label={option.code === "tr" ? "Türkçe" : option.code === "en" ? "English" : option.code === "de" ? "Deutsch" : "Русский"}
                className={"rounded-lg px-2.5 py-1.5 text-xs font-semibold transition " + (lang === option.code ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100")}>
                {option.label}
              </a>
            ))}
          </nav>

          <a href={`tel:${company.phone.replace(/\s/g, "")}`}>
            <Button className="hidden rounded-xl bg-neutral-900 px-5 hover:bg-neutral-800 sm:flex">
              <Phone className="mr-2 h-4 w-4" />
              {company.phone}
            </Button>
          </a>
        </div>
      </div>
    </header>
  );
}
