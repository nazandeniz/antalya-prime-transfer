import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://antalyaprimetransfer.com/#business",
      name: "Antalya Prime Transfers",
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
        {
          "@type": "City",
          name: "Antalya",
        },
        {
          "@type": "Place",
          name: "Antalya Airport",
        },
        {
          "@type": "AdministrativeArea",
          name: "Antalya Province",
        },
        {
          "@type": "City",
          name: "Belek",
        },
        {
          "@type": "City",
          name: "Lara",
        },
        {
          "@type": "City",
          name: "Kemer",
        },
        {
          "@type": "City",
          name: "Side",
        },
        {
          "@type": "City",
          name: "Alanya",
        },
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
      name: "Antalya Prime Transfers",
      url: "https://antalyaprimetransfer.com/",
      logo: "https://antalyaprimetransfer.com/logo.png",
    },

    {
      "@type": "WebSite",
      "@id": "https://antalyaprimetransfer.com/#website",
      url: "https://antalyaprimetransfer.com/",
      name: "Antalya Prime Transfers",
      publisher: {
        "@id": "https://antalyaprimetransfer.com/#organization",
      },
      inLanguage: ["tr-TR", "en-US"],
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://antalyaprimetransfer.com"),

  title: {
    default: "Antalya Prime Transfers | Antalya Airport Transfer",
    template: "%s | Antalya Prime Transfers",
  },

  description:
    "Antalya Airport Transfer, VIP Airport Transfer, Hotel Transfer and Private Daily Tours. Fixed prices, flight tracking, professional drivers and comfortable vehicles available 24/7 in Antalya, Belek, Lara, Kemer, Side and Alanya.",

  applicationName: "Antalya Prime Transfers",

  authors: [
    {
      name: "Antalya Prime Transfers",
    },
  ],

  creator: "Antalya Prime Transfers",
  publisher: "Antalya Prime Transfers",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "/",
    siteName: "Antalya Prime Transfers",
    title: "Antalya Airport Transfer | Antalya Prime Transfers",
    description:
      "Reliable Antalya Airport Transfers with professional drivers, VIP vehicles and 24/7 private transfer service in Antalya.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Antalya Prime Transfers - Antalya Airport Transfer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Antalya Airport Transfer | Antalya Prime Transfers",
    description:
      "Private Antalya Airport Transfers and VIP Transfers with professional drivers.",
    images: ["/og-image.jpg"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />
      </head>

      <body className={inter.className}>
        {children}

        <Toaster
          position="bottom-right"
          richColors
          closeButton
          expand
        />
      </body>
    </html>
  );
}