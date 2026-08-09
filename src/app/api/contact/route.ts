import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY!);

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    const data = await resend.emails.send({
      from: "Antalya Prime Transfer <booking@antalyaprimetransfer.com>",
      to: "booking@antalyaprimetransfer.com",
      subject: "Yeni İletişim Formu",
      html: `
        <h2>Yeni Mesaj</h2>

        <p><strong>Ad:</strong> ${name}</p>

        <p><strong>E-mail:</strong> ${email}</p>

        <p><strong>Mesaj:</strong></p>

        <p>${message}</p>
      `,
    });

    return Response.json({
      success: true,
      data,
    });

  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        error: String(error),
      },
      {
        status: 500,
      }
    );
  }
}