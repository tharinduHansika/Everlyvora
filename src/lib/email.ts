import "server-only";
import nodemailer from "nodemailer";
import { siteConfig } from "@/config/site";
import { inquiryLabel, type ContactFormValues } from "@/lib/validation/contact";

/**
 * Sends contact-form emails through SMTP.
 * All credentials come from environment variables (see .env.example) —
 * nothing sensitive is stored in the code.
 */

function readSmtpConfig() {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO_EMAIL) return null;

  const port = Number(SMTP_PORT ?? 465);
  return {
    host: SMTP_HOST,
    port,
    secure: SMTP_SECURE ? SMTP_SECURE === "true" : port === 465,
    user: SMTP_USER,
    pass: SMTP_PASS,
    to: CONTACT_TO_EMAIL,
    from: CONTACT_FROM_EMAIL || `"${siteConfig.shortName} Website" <${SMTP_USER}>`,
    autoReply: process.env.CONTACT_SEND_AUTOREPLY !== "false",
  };
}

export function isEmailConfigured() {
  return readSmtpConfig() !== null;
}

/** Escapes user input before placing it in HTML emails. */
function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Removes line breaks so user input can never inject extra email headers. */
function singleLine(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function emailLayout(title: string, body: string) {
  // Inline styles because most email clients ignore <style> blocks.
  return `<!doctype html>
<html><body style="margin:0;background:#F4F1EB;font-family:Arial,Helvetica,sans-serif;color:#260A00;">
  <div style="max-width:560px;margin:0 auto;padding:32px 20px;">
    <div style="border-top:4px solid #FF5C00;background:#FFFFFF;border-radius:12px;padding:28px;">
      <p style="margin:0 0 4px;font-size:13px;color:#FF5C00;">${escapeHtml(siteConfig.name)}</p>
      <h1 style="margin:0 0 20px;font-size:22px;font-weight:600;">${escapeHtml(title)}</h1>
      ${body}
    </div>
  </div>
</body></html>`;
}

function row(label: string, value: string) {
  return `<tr>
    <td style="padding:8px 12px 8px 0;font-size:13px;color:#5A5449;vertical-align:top;white-space:nowrap;">${label}</td>
    <td style="padding:8px 0;font-size:15px;">${value}</td>
  </tr>`;
}

export async function sendContactEmails(data: ContactFormValues) {
  const config = readSmtpConfig();
  if (!config) throw new Error("SMTP is not configured. Set the SMTP_* and CONTACT_* environment variables.");

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: { user: config.user, pass: config.pass },
  });

  const fullName = singleLine(`${data.firstName} ${data.lastName}`);
  const inquiry = inquiryLabel(data.inquiry);
  const safeMessage = escapeHtml(data.message).replace(/\n/g, "<br>");

  // 1) Notification to the sanctuary — "Reply" goes straight to the visitor.
  await transporter.sendMail({
    from: config.from,
    to: config.to,
    replyTo: { name: fullName, address: data.email },
    subject: singleLine(`New website inquiry: ${inquiry} — ${fullName}`),
    text: [
      `New inquiry from the ${siteConfig.shortName} website`,
      "",
      `Name: ${fullName}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone || "Not provided"}`,
      `Inquiry: ${inquiry}`,
      "",
      "Message:",
      data.message,
    ].join("\n"),
    html: emailLayout(
      "New website inquiry",
      `<table style="border-collapse:collapse;width:100%;">
        ${row("Name", escapeHtml(fullName))}
        ${row("Email", `<a href="mailto:${escapeHtml(data.email)}" style="color:#FF5C00;">${escapeHtml(data.email)}</a>`)}
        ${row("Phone", data.phone ? escapeHtml(data.phone) : "Not provided")}
        ${row("Inquiry", escapeHtml(inquiry))}
      </table>
      <p style="margin:20px 0 6px;font-size:13px;color:#5A5449;">Message</p>
      <p style="margin:0;font-size:15px;line-height:1.6;">${safeMessage}</p>`,
    ),
  });

  // 2) Optional confirmation to the visitor.
  if (config.autoReply) {
    await transporter.sendMail({
      from: config.from,
      to: { name: fullName, address: data.email },
      replyTo: config.to.split(",")[0].trim(),
      subject: `Thank you for contacting ${siteConfig.shortName}`,
      text: [
        `Dear ${data.firstName},`,
        "",
        `Thank you for reaching out to ${siteConfig.name}. We have received your message and a member of our team will be in touch soon.`,
        "",
        `If your inquiry is urgent, please call us on ${siteConfig.contact.phoneDisplay}.`,
        "",
        "Warm regards,",
        `The ${siteConfig.shortName} Team`,
      ].join("\n"),
      html: emailLayout(
        "Thank you for getting in touch",
        `<p style="margin:0 0 14px;font-size:15px;line-height:1.6;">Dear ${escapeHtml(data.firstName)},</p>
         <p style="margin:0 0 14px;font-size:15px;line-height:1.6;">Thank you for reaching out to ${escapeHtml(siteConfig.name)}. We have received your message about <strong>${escapeHtml(inquiry)}</strong> and a member of our team will be in touch soon.</p>
         <p style="margin:0 0 14px;font-size:15px;line-height:1.6;">If your inquiry is urgent, please call us on ${escapeHtml(siteConfig.contact.phoneDisplay)}.</p>
         <p style="margin:0;font-size:15px;line-height:1.6;">Warm regards,<br>The ${escapeHtml(siteConfig.shortName)} Team</p>`,
      ),
    });
  }
}
