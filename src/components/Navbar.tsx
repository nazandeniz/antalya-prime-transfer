"use client";

import Image from "next/image";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

type NavbarProps = {
  company: {
    name: string;
    city: string;
    phone: string;
  };
  lang: "tr" | "en";
  t: any;
  setLang: React.Dispatch<React.SetStateAction<"tr" | "en">>;
};

export default function Navbar({
  company,
  lang,
  t,
  setLang,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[82px] max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <a
          href="/"
          className="flex items-center transition-transform duration-300 hover:scale-[1.02]"
        >
          <Image
            src="/logo.png"
            alt={company.name}
            width={215}
            height={60}
            priority
          />
        </a>

        {/* Menu */}
        <nav className="hidden items-center gap-8 text-[15px] font-medium text-neutral-700 md:flex">
          <a
            href="#services"
            className="transition-colors duration-300 hover:text-[#D4AF37]"
          >
            {t.nav.services}
          </a>

          <a
            href="#fleet"
            className="transition-colors duration-300 hover:text-[#D4AF37]"
          >
            {t.nav.fleet}
          </a>

       

          <a
            href="#faq"
            className="transition-colors duration-300 hover:text-[#D4AF37]"
          >
            {t.nav.faq}
          </a>

          <a
            href="#contact"
            className="transition-colors duration-300 hover:text-[#D4AF37]"
          >
            {t.nav.contact}
          </a>
             <a
            href="#why-choose-us"
            className="transition-colors duration-300 hover:text-[#D4AF37]"
          >
            {t.nav.whyChooseUs}
          </a>
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {/* Language */}
          <Button
            type="button"
            variant="ghost"
            onClick={() => setLang(lang === "tr" ? "en" : "tr")}
            className="rounded-xl border border-slate-200 px-4 transition-all duration-300 hover:border-[#D4AF37] hover:bg-amber-50 hover:text-[#D4AF37] hover:shadow-md"
          >
            <span className="mr-2">文</span>
            {lang === "tr" ? "EN" : "TR"}
          </Button>

          {/* Phone */}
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