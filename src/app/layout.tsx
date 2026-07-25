import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// 🟢 Sekme başlığı ve açıklama burada ayarlanıyor:
export const metadata: Metadata = {
  title: {
    default: "Antalya Prime Transfers | Antalya Havalimanı Transfer",
    template: "%s | Antalya Prime Transfers",
  },
  description:
    "Antalya Havalimanı transfer ve günlük tur hizmetleri. Lisanslı, güvenli ve dakik yolculuk. Profesyonel sürücüler, tam sigortalı araçlar.",
  keywords: [
    "Antalya transfer",
    "Antalya airport transfer",
    "havaalanı transfer",
    "özel transfer",
    "günlük tur",
  ],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
