import { Toaster } from "sonner";
import "../globals.css";
import { inter } from "@/lib/fonts";
import { siteJsonLd } from "@/lib/site-schema";
import GoogleAnalytics from "@/components/GoogleAnalytics";

export { metadata } from "@/lib/site-metadata";

export default function EnglishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <GoogleAnalytics lang="en" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(siteJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Toaster position="bottom-right" richColors closeButton expand />
      </body>
    </html>
  );
}
