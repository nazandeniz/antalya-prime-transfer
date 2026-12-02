"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import type { Language } from "@/lib/content-types";

const copy: Record<Language, { title: string; body: string; accept: string; reject: string }> = {
  tr: { title: "Çerez tercihleri", body: "Trafiği ve site performansını ölçmek için Google Analytics kullanmamıza izin verebilirsiniz. Analitik çerezleri yalnızca onayınızdan sonra etkinleştirilir.", accept: "Kabul et", reject: "Reddet" },
  en: { title: "Cookie preferences", body: "You can allow Google Analytics to help us understand website traffic and performance. Analytics cookies are enabled only after your consent.", accept: "Accept", reject: "Reject" },
  de: { title: "Cookie-Einstellungen", body: "Sie können Google Analytics erlauben, damit wir Website-Aufrufe und Leistung besser verstehen. Analyse-Cookies werden erst nach Ihrer Zustimmung aktiviert.", accept: "Akzeptieren", reject: "Ablehnen" },
  ru: { title: "Настройки файлов cookie", body: "Вы можете разрешить Google Analytics для анализа посещаемости и работы сайта. Аналитические файлы cookie включаются только после вашего согласия.", accept: "Принять", reject: "Отклонить" },
};

export default function GoogleAnalytics({ lang }: { lang: Language }) {
  const measurementId = process.env.NEXT_PUBLIC_GA_ID;
  const [consent, setConsent] = useState<"unknown" | "accepted" | "rejected">("unknown");

  useEffect(() => {
    const saved = window.localStorage.getItem("analytics-consent");
    if (saved === "accepted" || saved === "rejected") setConsent(saved);
  }, []);

  if (!measurementId) return null;
  const t = copy[lang];

  const choose = (value: "accepted" | "rejected") => {
    window.localStorage.setItem("analytics-consent", value);
    setConsent(value);
  };

  return (
    <>
      {consent === "accepted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
              function gtag(){window.dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
              gtag('consent', 'update', { analytics_storage: 'granted' });
              gtag('js', new Date());
              gtag('config', '${measurementId}');`}
          </Script>
        </>
      )}
      {consent === "unknown" && (
        <aside aria-label={t.title} className="fixed inset-x-3 bottom-3 z-[120] mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl sm:inset-x-6 sm:p-5">
          <h2 className="font-semibold text-slate-900">{t.title}</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">{t.body}</p>
          <div className="mt-3 flex flex-wrap justify-end gap-2">
            <button type="button" onClick={() => choose("rejected")} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">{t.reject}</button>
            <button type="button" onClick={() => choose("accepted")} className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700">{t.accept}</button>
          </div>
        </aside>
      )}
    </>
  );
}
