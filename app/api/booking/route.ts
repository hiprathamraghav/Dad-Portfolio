import { NextResponse } from "next/server";
import { Resend } from "resend";

import { bookingSchema, type BookingFormValues } from "@/lib/booking";

export const runtime = "nodejs";

let resendClient: Resend | null = null;

function getResend() {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured.");
  }

  if (!resendClient) {
    resendClient = new Resend(apiKey);
  }

  return resendClient;
}

function formatBookingText(values: BookingFormValues) {
  return [
    "New astrology consultation request",
    "",
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone || "Not provided"}`,
    `Preferred date: ${values.preferredDate}`,
    `Preferred time: ${values.preferredTime}`,
    `Consultation type: ${values.consultationType}`,
    "",
    "Message:",
    values.message,
  ].join("\n");
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatBookingHtml(values: BookingFormValues) {
  const rows = [
    ["Name", values.name],
    ["Email", values.email],
    ["Phone", values.phone || "Not provided"],
    ["Preferred date", values.preferredDate],
    ["Preferred time", values.preferredTime],
    ["Consultation type", values.consultationType],
  ];

  return `
    <div style="font-family: Arial, sans-serif; color: #18181b; line-height: 1.6;">
      <h1 style="font-size: 22px;">New astrology consultation request</h1>
      <table style="border-collapse: collapse; width: 100%; max-width: 640px;">
        ${rows
          .map(
            ([label, value]) => `
              <tr>
                <td style="border: 1px solid #e4e4e7; padding: 10px; font-weight: 700;">${label}</td>
                <td style="border: 1px solid #e4e4e7; padding: 10px;">${escapeHtml(value)}</td>
              </tr>
            `,
          )
          .join("")}
      </table>
      <h2 style="font-size: 16px; margin-top: 24px;">Message</h2>
      <p style="white-space: pre-wrap;">${escapeHtml(values.message)}</p>
    </div>
  `;
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Please submit a valid booking request.",
      },
      { status: 400 },
    );
  }

  const parsed = bookingSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the form fields and try again.",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const from = process.env.ASTRO_FROM_EMAIL;
  const to = process.env.ASTRO_TO_EMAIL || "01.raghav@gmail.com";

  if (!from) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Email sending is not configured yet. Please add ASTRO_FROM_EMAIL and try again.",
      },
      { status: 500 },
    );
  }

  try {
    await getResend().emails.send({
      from,
      to,
      subject: `Consultation request from ${parsed.data.name}`,
      replyTo: parsed.data.email,
      text: formatBookingText(parsed.data),
      html: formatBookingHtml(parsed.data),
    });

    return NextResponse.json({
      ok: true,
      message: "Booking request sent.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message:
          "We could not send the email right now. Please try again in a moment.",
      },
      { status: 502 },
    );
  }
}
