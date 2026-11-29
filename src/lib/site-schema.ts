export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://antalyaprimetransfer.com/#business",
      name: "Antalya Prime Transfer",
      url: "https://antalyaprimetransfer.com/",
      logo: "https://antalyaprimetransfer.com/logo.png",
      description:
        "Antalya Airport Transfer, VIP Airport Transfer, Hotel Transfer and Private Daily Tours with professional drivers and comfortable vehicles.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Antalya",
        addressCountry: "TR",
      },
      areaServed: [
        { "@type": "City", name: "Antalya" },
        { "@type": "Place", name: "Antalya Airport" },
        { "@type": "AdministrativeArea", name: "Antalya Province" },
        { "@type": "City", name: "Belek" },
        { "@type": "City", name: "Lara" },
        { "@type": "City", name: "Kemer" },
        { "@type": "City", name: "Side" },
        { "@type": "City", name: "Alanya" },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "00:00",
          closes: "23:59",
        },
      ],
    },
    {
      "@type": "Organization",
      "@id": "https://antalyaprimetransfer.com/#organization",
      name: "Antalya Prime Transfer",
      url: "https://antalyaprimetransfer.com/",
      logo: "https://antalyaprimetransfer.com/logo.png",
    },
    {
      "@type": "WebSite",
      "@id": "https://antalyaprimetransfer.com/#website",
      url: "https://antalyaprimetransfer.com/",
      name: "Antalya Prime Transfer",
      publisher: {
        "@id": "https://antalyaprimetransfer.com/#organization",
      },
      inLanguage: ["tr-TR", "en-US"],
    },
  ],
} as const;
