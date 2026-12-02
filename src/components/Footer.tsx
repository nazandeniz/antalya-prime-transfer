import type { Language } from "@/lib/content-types";

type FooterProps = {
  company: {
    name: string;
    email: string;
    phone: string;
    instagram: string;
  };
  lang: Language;
};

export default function Footer({ company, lang }: FooterProps) {
  const labels = {
    tr: { rights: "Tüm hakları saklıdır.", email: "E-posta", phone: "Telefon" },
    en: { rights: "All rights reserved.", email: "Email", phone: "Phone" },
    de: { rights: "Alle Rechte vorbehalten.", email: "E-Mail", phone: "Telefon" },
    ru: { rights: "Все права защищены.", email: "Электронная почта", phone: "Телефон" },
  }[lang];

  return (
    <footer className="border-t border-[#D4AF37]/30 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
        <div>© {new Date().getFullYear()} {company.name}. {labels.rights}</div>
        <div className="flex items-center gap-4">
          <a className="hover:underline" href={company.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a className="hover:underline" href={`mailto:${company.email}`}>{labels.email}</a>
          <a className="hover:underline" href={`tel:${company.phone.replace(/\s/g, "")}`}>{labels.phone}</a>
        </div>
      </div>
    </footer>
  );
}