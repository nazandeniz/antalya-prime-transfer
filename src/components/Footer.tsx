"use client";

type FooterProps = {
  company: any;
};

export default function Footer({ company }: FooterProps) {
  return (
     <footer className="py-10 border-[#D4AF37]/30">
        <div className="max-w-6xl mx-auto px-4 text-sm text-slate-500 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
          <div>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <a
              className="hover:underline"
              href={company.instagram}
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
            <a className="hover:underline" href={`mailto:${company.email}`}>
              E-mail
            </a>
            <a
              className="hover:underline"
              href={`tel:${company.phone.replace(/\s/g, "")}`}
            >
              Telefon
            </a>
          </div>
        </div>
      </footer>

  );
}