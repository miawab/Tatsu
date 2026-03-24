import nodemailer from "nodemailer"
import { NextResponse } from "next/server"
import { z } from "zod"

export const runtime = "nodejs"

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  email: z.string().trim().email("A valid email is required"),
  brand: z.string().trim().max(160).optional().default(""),
  product: z.string().trim().max(120).optional().default(""),
  message: z.string().trim().max(4000).optional().default(""),
})

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;")
}

export async function POST(request: Request) {
  try {
    const payload = await request.json()
    const parsed = contactSchema.safeParse(payload)

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid form data." }, { status: 400 })
    }

    const gmailUser = process.env.GMAIL_USER
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD
    const toEmail = process.env.CONTACT_TO_EMAIL ?? "tatsu.mfg@gmail.com"

    if (!gmailUser || !gmailAppPassword) {
      return NextResponse.json(
        {
          error:
            "Email service is not configured yet. Set GMAIL_USER and GMAIL_APP_PASSWORD.",
        },
        { status: 500 }
      )
    }

    const { name, email, brand, product, message } = parsed.data

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    })

    await transporter.sendMail({
      from: `Tatsu Website <${gmailUser}>`,
      to: toEmail,
      replyTo: email,
      subject: `New Quote Request — ${name}`,
      text: [
        "New contact form submission",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Brand / Team: ${brand || "-"}`,
        `Product Interest: ${product || "-"}`,
        "",
        "Message:",
        message || "-",
      ].join("\n"),
      html: `
        <h2>New contact form submission</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Brand / Team:</strong> ${escapeHtml(brand || "-")}</p>
        <p><strong>Product Interest:</strong> ${escapeHtml(product || "-")}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message || "-").replaceAll("\n", "<br />")}</p>
      `,
    })

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json(
      { error: "Something went wrong while sending your message." },
      { status: 500 }
    )
  }
}
