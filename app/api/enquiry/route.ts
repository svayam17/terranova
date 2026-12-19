import nodemailer from "nodemailer";
import { isContact, materialOptions } from "@/lib/enquiry";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/*
 * Receives the slide-in card. Step 1 (contact only) and step 2 (details) each
 * send an email, so a lead is kept even if the visitor stops after step 1.
 *
 * Email settings come from environment variables (set them in the GoDaddy
 * dashboard; see .env.example). Without them nothing is sent, the lead is
 * written to the server log, and the card offers WhatsApp and email instead.
 */

const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return recent.length > MAX_PER_WINDOW;
}

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "");

let transport: nodemailer.Transporter | null | undefined;
function mailer() {
  if (transport !== undefined) return transport;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  transport =
    SMTP_HOST && SMTP_USER && SMTP_PASS
      ? nodemailer.createTransport({
          host: SMTP_HOST,
          port: Number(SMTP_PORT || 465),
          secure: Number(SMTP_PORT || 465) === 465,
          auth: { user: SMTP_USER, pass: SMTP_PASS }
        })
      : null;
  return transport;
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field. Pretend success.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const ip = (req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  if (rateLimited(ip)) return Response.json({ ok: false, error: "Too many requests. Try again later." }, { status: 429 });

  const step = body.step === 2 ? 2 : 1;
  const contact = clean(body.contact, 120);
  if (!isContact(contact)) return Response.json({ ok: false, error: "Enter a phone number or email" }, { status: 400 });

  const lead = {
    id: clean(body.leadId, 40) || "unknown",
    contact,
    name: clean(body.name, 100),
    material: materialOptions.includes(clean(body.material, 60)) ? clean(body.material, 60) : "",
    note: clean(body.note, 1000),
    page: clean(body.page, 300),
    subject: clean(body.subject, 200),
    pagesViewed: Array.isArray(body.pagesViewed) ? body.pagesViewed.slice(-12).map((p) => clean(p, 200)).filter(Boolean) : [],
    source: clean(body.source, 300)
  };

  const subject =
    step === 1
      ? `New website lead: ${lead.contact}${lead.subject ? ` (${lead.subject})` : ""}`
      : `Lead details: ${lead.name || lead.contact}${lead.material ? `, ${lead.material}` : ""}`;

  const text = [
    step === 1 ? "A visitor left their contact details. More details may follow in a second email." : "The visitor added their details.",
    "",
    `Contact:       ${lead.contact}`,
    lead.name ? `Name:          ${lead.name}` : null,
    lead.material ? `Material:      ${lead.material}` : null,
    lead.note ? `Note:          ${lead.note}` : null,
    "",
    `Was reading:   ${lead.subject || "-"}`,
    `Page:          ${lead.page ? site.url + lead.page : "-"}`,
    `Pages viewed:  ${lead.pagesViewed.join(" → ") || "-"}`,
    `Came from:     ${lead.source || "direct / unknown"}`,
    `Lead ID:       ${lead.id}`
  ]
    .filter((l) => l !== null)
    .join("\n");

  const t = mailer();
  if (!t) {
    console.warn(`[enquiry] email not configured; lead logged only\n${subject}\n${text}`);
    return Response.json({ ok: false, fallback: true }, { status: 503 });
  }

  try {
    await t.sendMail({
      from: process.env.ENQUIRY_FROM || process.env.SMTP_USER,
      to: process.env.ENQUIRY_TO || site.email,
      replyTo: lead.contact.includes("@") ? lead.contact : undefined,
      subject,
      text
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[enquiry] send failed", err, `\n${subject}\n${text}`);
    return Response.json({ ok: false, fallback: true }, { status: 502 });
  }
}
