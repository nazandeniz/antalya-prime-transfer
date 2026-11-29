import { Resend } from "resend";

const FROM = "Antalya Prime Transfer <booking@antalyaprimetransfer.com>";
const TO = "booking@antalyaprimetransfer.com";
const MAX_BODY_BYTES = 12_000;

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown;
  language?: unknown;
};

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function isValidEmail(value: string): boolean {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (contentLength > MAX_BODY_BYTES) {
    return Response.json(
      { success: false, error: "Request is too large." },
      { status: 413 },
    );
  }

  let parsedBody: unknown;
  try {
    parsedBody = await request.json();
  } catch {
    return Response.json(
      { success: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  if (
    !parsedBody ||
    typeof parsedBody !== "object" ||
    Array.isArray(parsedBody)
  ) {
    return Response.json(
      { success: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  const payload = parsedBody as ContactPayload;

  // Quietly accept honeypot submissions without sending an email.
  if (typeof payload.website === "string" && payload.website.trim()) {
    return Response.json({ success: true });
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  const language = payload.language === "en" ? "en" : "tr";

  if (
    name.length < 2 ||
    name.length > 100 ||
    !isValidEmail(email) ||
    message.length < 5 ||
    message.length > 5000
  ) {
    return Response.json(
      { success: false, error: "Please check the form fields and try again." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not configured.");
    return Response.json(
      { success: false, error: "The email service is temporarily unavailable." },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br />");
  const subject =
    language === "en"
      ? "New website contact request"
      : "Yeni web sitesi iletişim talebi";

  const html =
    language === "en"
      ? `
        <h2>New contact request</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Message:</strong></p>
        <p>${safeMessage}</p>
      `
      : `
        <h2>Yeni iletişim talebi</h2>
        <p><strong>Ad Soyad:</strong> ${safeName}</p>
        <p><strong>E-posta:</strong> ${safeEmail}</p>
        <p><strong>Mesaj:</strong></p>
        <p>${safeMessage}</p>
      `;

  const text =
    language === "en"
      ? `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      : `Ad Soyad: ${name}\nE-posta: ${email}\n\nMesaj:\n${message}`;

  try {
    const { data, error } = await resend.emails.send({
      from: FROM,
      to: TO,
      subject,
      html,
      text,
    });

    if (error) {
      console.error("Resend rejected the contact email:", {
        name: error.name,
        message: error.message,
      });
      return Response.json(
        { success: false, error: "Your message could not be sent. Please try again." },
        { status: 502 },
      );
    }

    return Response.json({
      success: true,
      messageId: data?.id,
    });
  } catch (error) {
    console.error("Contact email request failed:", error);
    return Response.json(
      { success: false, error: "Your message could not be sent. Please try again." },
      { status: 502 },
    );
  }
}
