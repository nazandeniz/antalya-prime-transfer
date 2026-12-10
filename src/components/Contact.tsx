"use client";

import React, { useState } from "react";
import { Mail, Phone, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import type { CompanyInfo, LandingContent, Language } from "@/lib/content-types";
import { trackEvent } from "@/lib/analytics";

type ContactProps = {
  company: CompanyInfo;
  t: LandingContent;
  lang: Language;
};

const legalNoticeUrls: Record<Language, string> = {
  tr: "/kvkk/",
  en: "/en/privacy-notice/",
  de: "/de/datenschutzhinweise/",
  ru: "/ru/uvedomlenie-o-personalnyh-dannyh/",
};

export default function Contact({ company, t, lang }: ContactProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [website, setWebsite] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, website, language: lang }),
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        toast.error(t.contact.error, { description: t.contact.errorDesc });
        return;
      }

      trackEvent("form_submit", { form: "contact", language: lang });
      toast.success(t.contact.success, { description: t.contact.successDesc });
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.error("Contact form submission failed:", error);
      toast.error(t.contact.error, { description: t.contact.errorDesc });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-[100px] bg-slate-50 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-2xl font-semibold md:text-3xl">{t.contact.title}</h2>
        <p className="mt-1 text-slate-600">{t.contact.desc}</p>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="space-y-4 p-6">
              <a href={company.whatsapp} target="_blank" rel="noreferrer" className="block">
                <Button className="w-full bg-[#25D366] text-white hover:bg-[#1ebe5d]">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  WhatsApp
                </Button>
              </a>
              <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="block">
                <Button className="w-full bg-black text-white hover:bg-neutral-800">
                  <Phone className="mr-2 h-4 w-4" />
                  {company.phone}
                </Button>
              </a>
              <a href={`mailto:${company.email}`} className="block">
                <Button variant="outline" className="w-full border-2 border-slate-300">
                  <Mail className="mr-2 h-4 w-4" />
                  {company.email}
                </Button>
              </a>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="grid gap-3">
                <div
                  aria-hidden="true"
                  className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden"
                >
                  <label htmlFor="contact-website">Leave this field empty</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(event) => setWebsite(event.target.value)}
                  />
                </div>
                <label htmlFor="contact-name" className="text-sm">{t.contact.name}</label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  maxLength={100}
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                />
                <label htmlFor="contact-email" className="text-sm">{t.contact.emailLabel}</label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                />
                <label htmlFor="contact-message" className="text-sm">{t.contact.message}</label>
                <textarea
                  id="contact-message"
                  maxLength={5000}
                  required
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  className="h-28 resize-none rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                />
                <Button
                  type="submit"
                  disabled={loading}
                  className="relative mt-2 w-full overflow-hidden rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F5D76E] to-[#D4AF37] font-semibold text-black transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(212,175,55,0.35)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading ? t.contact.sending : t.contact.send}
                </Button>
                <p className="mt-1 text-xs text-slate-500">{t.contact.form_note}</p>
                <p className="text-xs leading-5 text-slate-500">
                  <a className="font-medium text-slate-700 underline decoration-[#D4AF37] underline-offset-4" href={legalNoticeUrls[lang]}>
                    {t.legal.kvkk}
                  </a>
                </p>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 text-xs text-slate-500">
          <div>{company.name} • {company.city}</div>
        </div>
      </div>
    </section>
  );
}