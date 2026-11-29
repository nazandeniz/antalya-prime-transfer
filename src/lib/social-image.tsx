import { ImageResponse } from "next/og";

export function createSocialImage(language: "tr" | "en") {
  const copy =
    language === "tr"
      ? {
          eyebrow: "ANTALYA • TÜRKİYE",
          title: "Özel Havalimanı Transferi",
          subtitle: "VIP araçlar • 29 destinasyon • 7/24 hizmet",
          route: "Antalya Havalimanı  →  Belek  •  Side  •  Kemer  •  Alanya",
          action: "Transfer talebinizi WhatsApp üzerinden iletin",
        }
      : {
          eyebrow: "ANTALYA • TÜRKİYE",
          title: "Private Airport Transfers",
          subtitle: "VIP vehicles • 29 destinations • 24/7 service",
          route: "Antalya Airport  →  Belek  •  Side  •  Kemer  •  Alanya",
          action: "Request your transfer on WhatsApp",
        };

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #0b1220 0%, #182438 55%, #101827 100%)",
          color: "#ffffff",
          padding: "64px 76px",
          fontFamily: "Arial, sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -110,
            top: -180,
            width: 560,
            height: 560,
            borderRadius: 280,
            border: "2px solid rgba(212,175,55,0.24)",
            display: "flex",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 14,
              height: 62,
              background: "#D4AF37",
              borderRadius: 8,
              display: "flex",
            }}
          />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: 4 }}>
              ANTALYA PRIME
            </div>
            <div style={{ color: "#D4AF37", fontSize: 15, letterSpacing: 6 }}>
              TRANSFER
            </div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 920 }}>
          <div style={{ color: "#D4AF37", fontSize: 19, letterSpacing: 5 }}>
            {copy.eyebrow}
          </div>
          <div style={{ fontSize: 62, lineHeight: 1.08, fontWeight: 700 }}>
            {copy.title}
          </div>
          <div style={{ color: "#d7deea", fontSize: 27 }}>
            {copy.subtitle}
          </div>
          <div style={{ color: "#F2D477", fontSize: 21, marginTop: 12 }}>
            {copy.route}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(212,175,55,0.45)",
            paddingTop: 22,
            color: "#e6eaf0",
            fontSize: 18,
          }}
        >
          <div>{copy.action}</div>
          <div style={{ color: "#D4AF37", fontWeight: 700 }}>
            antalyaprimetransfer.com
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
