import {
  BUDGET_LABELS,
  PROJECT_TYPE_LABELS,
  type ContactFormData,
} from "@/lib/validations/contact";
import { PROFILE } from "@/data/profile";

export interface EmailTemplateResult {
  subject: string;
  html: string;
}

interface TemplateData extends ContactFormData {
  submittedAt: Date;
}

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://rakesh-sharma-portfolio.vercel.app";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function budgetLabel(budget: ContactFormData["budget"]) {
  if (!budget) return "Not specified";
  return BUDGET_LABELS[budget];
}

export function createOwnerInquiryEmail(data: TemplateData): EmailTemplateResult {
  const projectType = PROJECT_TYPE_LABELS[data.projectType];
  const budget = budgetLabel(data.budget);
  const replyHref = `mailto:${encodeURIComponent(data.email)}?subject=${encodeURIComponent(
    `Re: ${projectType} inquiry`
  )}`;

  return {
    subject: `New Project Inquiry - ${data.name}`,
    html: `<!doctype html>
<html>
  <body style="margin:0;background:#07070F;color:#E8E8F0;font-family:Arial,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#07070F;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background:#0D0D1A;border:1px solid rgba(0,255,170,.2);border-radius:18px;overflow:hidden;">
            <tr>
              <td style="padding:28px 28px 18px;border-bottom:1px solid rgba(255,255,255,.08);">
                <p style="margin:0 0 8px;color:#00FFAA;font:700 12px monospace;letter-spacing:.16em;text-transform:uppercase;">${PROFILE.siteName}</p>
                <h1 style="margin:0;color:#E8E8F0;font-size:28px;line-height:1.2;">New Inquiry</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:28px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:20px;">
                  <tr>
                    <td style="padding:16px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08);border-radius:14px;">
                      <p style="margin:0 0 6px;color:#555570;font:700 11px monospace;letter-spacing:.12em;text-transform:uppercase;">Sender</p>
                      <p style="margin:0;color:#E8E8F0;font-size:18px;font-weight:700;">${escapeHtml(data.name)}</p>
                      <p style="margin:6px 0 0;color:#8B8BCC;">${escapeHtml(data.email)}</p>
                    </td>
                  </tr>
                </table>
                <p style="margin:0 0 16px;">
                  <span style="display:inline-block;margin:0 8px 8px 0;padding:8px 12px;border-radius:999px;background:rgba(0,255,170,.1);border:1px solid rgba(0,255,170,.24);color:#00FFAA;font:700 12px monospace;">${escapeHtml(projectType)}</span>
                  <span style="display:inline-block;margin:0 8px 8px 0;padding:8px 12px;border-radius:999px;background:rgba(255,200,50,.1);border:1px solid rgba(255,200,50,.24);color:#FFC832;font:700 12px monospace;">${escapeHtml(budget)}</span>
                </p>
                <div style="padding:18px 20px;border-left:3px solid #00FFAA;background:rgba(0,255,170,.06);border-radius:12px;color:#E8E8F0;line-height:1.7;">
                  ${escapeHtml(data.message).replaceAll("\n", "<br />")}
                </div>
                <p style="margin:28px 0 0;">
                  <a href="${replyHref}" style="display:inline-block;background:#00FFAA;color:#07070F;text-decoration:none;font-weight:800;border-radius:10px;padding:13px 18px;">Quick Reply</a>
                </p>
                <p style="margin:24px 0 0;color:#555570;font-size:12px;">${data.submittedAt.toISOString()}</p>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 28px;border-top:1px solid rgba(255,255,255,.08);color:#555570;font-size:12px;">Sent via ${SITE_URL.replace(/^https?:\/\//, "")}</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`,
  };
}

export function createSenderConfirmationEmail(data: TemplateData): EmailTemplateResult {
  const projectType = PROJECT_TYPE_LABELS[data.projectType];
  const budget = budgetLabel(data.budget);

  return {
    subject: "Got your message! I'll be in touch soon",
    html: `<!doctype html>
<html>
  <body style="margin:0;background:#F7F7FA;color:#111827;font-family:Arial,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:32px 16px;background:#F7F7FA;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background:#ffffff;border-radius:18px;overflow:hidden;border:1px solid #E5E7EB;">
            <tr>
              <td style="padding:30px;">
                <h1 style="margin:0 0 14px;font-size:26px;line-height:1.2;">Hey ${escapeHtml(data.name)},</h1>
                <p style="margin:0 0 18px;color:#374151;line-height:1.7;">Thanks for reaching out. I've received your message and will get back to you within 24 hours.</p>
                <div style="padding:18px;background:#F9FAFB;border:1px solid #E5E7EB;border-radius:14px;margin:22px 0;">
                  <p style="margin:0 0 10px;color:#6B7280;font:700 11px monospace;letter-spacing:.12em;text-transform:uppercase;">Your inquiry</p>
                  <p style="margin:0 0 8px;"><strong>Project:</strong> ${escapeHtml(projectType)}</p>
                  <p style="margin:0;"><strong>Budget:</strong> ${escapeHtml(budget)}</p>
                </div>
                <h2 style="font-size:18px;margin:24px 0 10px;">While you wait</h2>
                <p style="margin:0 0 18px;color:#374151;line-height:1.7;">You can check out the BattleNix case study or my GitHub to see how I build production-focused apps.</p>
                <p style="margin:0 0 24px;">
                  <a href="${SITE_URL}/projects/battlenix" style="color:#047857;font-weight:700;">BattleNix case study</a>
                  <span style="color:#9CA3AF;"> · </span>
                  <a href="${PROFILE.githubUrl}" style="color:#047857;font-weight:700;">GitHub</a>
                </p>
                <p style="margin:0 0 22px;color:#374151;">Alternative contact: Telegram <strong>${PROFILE.telegramHandle}</strong></p>
                <p style="margin:0;color:#111827;line-height:1.7;">${PROFILE.displayName}<br /><span style="color:#6B7280;">${PROFILE.role}</span></p>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 30px;background:#F9FAFB;border-top:1px solid #E5E7EB;color:#6B7280;font-size:12px;line-height:1.5;">
                You received this because you submitted the contact form at ${SITE_URL.replace(/^https?:\/\//, "")}. Reply to this email if you need to update your inquiry.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`,
  };
}
