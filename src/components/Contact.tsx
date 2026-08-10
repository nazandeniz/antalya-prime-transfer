"use client";

import React, { useState } from "react";
import { Mail, Phone, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";

type ContactProps = {
  company: any;
  t: any;
};

export default function Contact({ company, t }: ContactProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
        }),
      });

      const data = await res.json();

      if (data.success) {
        toast.success("Message sent successfully!", {
          description: "We'll get back to you as soon as possible.",
        });

        setName("");
        setEmail("");
        setMessage("");
      } else {
        toast.error("Message could not be sent.", {
          description: "Please try again in a few moments.",
        });
      }
    } catch (err) {
      console.error(err);

      toast.error("Message could not be sent.", {
        description: "Please try again in a few moments.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-[100px] py-16 md:py-20 bg-slate-50"
>
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-semibold">
          {t.contact.title}
        </h2>

        <p className="mt-1 text-slate-600">{t.contact.desc}</p>

        <div className="mt-6 grid md:grid-cols-2 gap-6">
          {/* Sol taraf */}
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-6 space-y-4">
              <a
                href={company.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="block"
              >
                <Button className="w-full bg-[#25D366] hover:bg-[#1ebe5d] text-white">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  WhatsApp
                </Button>
              </a>

              <a
                href={`tel:${company.phone.replace(/\s/g, "")}`}
                className="block"
              >
                <Button className="w-full bg-black hover:bg-neutral-800 text-white">
                  <Phone className="mr-2 h-4 w-4" />
                  {company.phone}
                </Button>
              </a>

              <a href={`mailto:${company.email}`} className="block">
                <Button
                  variant="outline"
                  className="w-full border-2 border-slate-300"
                >
                  <Mail className="mr-2 h-4 w-4" />
                  {company.email}
                </Button>
              </a>
            </CardContent>
          </Card>

          {/* Sağ taraf */}
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="grid gap-3">
                <label className="text-sm">{t.contact.name}</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                />
                <label className="text-sm">E-mail</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                />
                <label className="text-sm">{t.contact.message}</label>
                <textarea
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="border rounded-xl px-3 py-2 h-28 resize-none focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                />{" "}
                <Button
                  type="submit"
                  disabled={loading}
                  className="
                    relative mt-2 w-full overflow-hidden rounded-xl
                    bg-gradient-to-r from-[#D4AF37] via-[#F5D76E] to-[#D4AF37]
                    text-black font-semibold
                    transition-all duration-300
                    hover:scale-[1.02]
                    hover:shadow-[0_0_25px_rgba(212,175,55,0.35)]
                    active:scale-95
                    disabled:opacity-70
                    disabled:cursor-not-allowed
                  "
                >
                  <span className="flex items-center justify-center gap-2">
                    {loading && (
                      <svg
                        className="h-4 w-4 animate-spin"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          className="opacity-25"
                        />
                        <path
                          fill="currentColor"
                          className="opacity-75"
                          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                        />
                      </svg>
                    )}

                    {loading ? "Sending..." : t.contact.send}
                  </span>
                </Button>
                <p className="text-xs text-slate-500 mt-1">
                  {t.contact.form_note}
                </p>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 text-xs text-slate-500">
          <div>
            {company.name} • {company.city}
          </div>

          <div>
            <a className="underline hover:text-[#D4AF37]" href="#">
              {t.legal.kvkk}
            </a>{" "}
            •{" "}
            <a className="underline hover:text-[#D4AF37]" href="#">
              {t.legal.privacy}
            </a>{" "}
            — {t.legal.note}
          </div>
        </div>
      </div>
    </section>
  );
}
