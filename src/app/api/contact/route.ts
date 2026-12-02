import nodemailer from "nodemailer";
import { site } from "@/site";

/**
 * Receives the website's forms and emails them to the shared mailbox.
 *
 * Mail goes out through the mailbox's own SMTP server (Namecheap Private Email by default), so
 * nothing third-party is involved. Set these in Vercel → Settings → Environment Variables:
 *   SMTP_USER  the shared mailbox address, for example the one in src/site.ts
 *   SMTP_PASS  that mailbox's password
 * Optional: SMTP_HOST (default mail.privateemail.com), SMTP_PORT (default 465),
 * CONTACT_TO (where to deliver; defaults to the site's email, and is required when the site has
 * no email of its own).
 */

/** The site's own email address, when it has one. */
const siteEmail = "email" in site && typeof site.email === "string" ? site.email : "";

/** Readable names for the form fields, used in the email. */
const LABELS: Record<string, string> = {
  name: "Name",
  firstName: "First name",
  lastName: "Last name",
  email: "Email",
  phone: "Phone",
  organisation: "Organisation",
  company: "Company",
  role: "Role",
  site: "Site type",
  product: "Product",
  location: "Location",
  city: "City",
  robot: "Robot brand and model",
  crop: "Crop and farm size",
  lab: "Lab type",
  instruments: "Instruments",
  interest: "I am a",
  topic: "Topic",
  community: "Community or estate",
  state: "State",
  households: "Households",
  source: "Main power source",
  need: "Need",
  consent: "Agreed to be contacted",
  message: "Message",
};

const MAX_FIELD = 4000;
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export async function POST(request: Request) {
  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return Response.json({ ok: false, error: "bad-request" }, { status: 400 });
  }

  // Bots fill in the hidden "website" field; people never see it.
  if (String(data.get("website") ?? "").trim()) return Response.json({ ok: true });

  const form = String(data.get("_form") ?? "Website enquiry").slice(0, 80);
  const fields: [string, string][] = [];
  for (const [key, value] of data.entries()) {
    if (key.startsWith("_") || key === "website" || typeof value !== "string") continue;
    const text = value.trim().slice(0, MAX_FIELD);
    if (text) fields.push([key, text]);
  }

  const email = fields.find(([k]) => k === "email")?.[1] ?? "";
  if (!email || !isEmail(email)) {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.CONTACT_TO || siteEmail;
  if (!user || !pass || !to) {
    console.error("Contact form: SMTP_USER, SMTP_PASS or CONTACT_TO is not set.");
    return Response.json({ ok: false, error: "not-configured" }, { status: 503 });
  }

  const port = Number(process.env.SMTP_PORT ?? 465);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? "mail.privateemail.com",
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const get = (key: string) => fields.find(([k]) => k === key)?.[1] ?? "";
  const name =
    get("name") || [get("firstName"), get("lastName")].filter(Boolean).join(" ") || undefined;
  const lines = fields.map(([k, v]) => `${LABELS[k] ?? k}: ${v}`);

  try {
    await transporter.sendMail({
      from: `"${site.name} website" <${user}>`,
      to,
      replyTo: name ? `"${name.replace(/"/g, "")}" <${email}>` : email,
      subject: `${form}${name ? ` from ${name}` : ""}`,
      text: `${lines.join("\n")}\n\nSent from the form on ${site.url}`,
    });
  } catch (error) {
    console.error("Contact form: sending failed", error);
    return Response.json({ ok: false, error: "send-failed" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
