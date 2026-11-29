import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://antalyaprimetransfer.com"),
  title: {
    default: "Antalya Prime Transfer",
    template: "%s | Antalya Prime Transfer",
  },
  description:
    "Antalya Airport Transfer, VIP Airport Transfer, hotel transfers and private daily tours. Vehicle options and starting prices for destinations across Antalya.",
  applicationName: "Antalya Prime Transfer",
  authors: [{ name: "Antalya Prime Transfer" }],
  creator: "Antalya Prime Transfer",
  publisher: "Antalya Prime Transfer",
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
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};
