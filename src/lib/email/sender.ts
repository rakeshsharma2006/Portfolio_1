import { Resend } from "resend";
import {
  createOwnerInquiryEmail,
  createSenderConfirmationEmail,
} from "@/lib/email/templates";
import { PROFILE } from "@/data/profile";
import type { ContactFormData } from "@/lib/validations/contact";

interface SendContactEmailInput extends ContactFormData {
  submittedAt: Date;
}

export interface SendContactEmailsResult {
  ownerEmailId?: string;
  confirmationEmailId?: string;
  confirmationEmailSent: boolean;
}

const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || "noreply@example.com";
const TO_EMAIL = process.env.RESEND_TO_EMAIL || PROFILE.email;

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey || apiKey === "your_resend_api_key_here") {
    throw new Error("Missing RESEND_API_KEY");
  }

  return new Resend(apiKey);
}

async function sendEmail({
  to,
  subject,
  html,
  replyTo,
}: {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}) {
  const resend = getResendClient();
  const response = await resend.emails.send({
    from: FROM_EMAIL,
    to,
    subject,
    html,
    replyTo,
  });

  if (response.error) {
    throw new Error(response.error.message);
  }

  return response.data;
}

function logNonBlockingEmailError(error: unknown) {
  if (process.env.NODE_ENV !== "production") {
    console.warn("Confirmation email failed after owner email succeeded:", error);
    return;
  }

  console.warn("Confirmation email failed after owner email succeeded.");
}

export async function sendContactEmails(
  input: SendContactEmailInput
): Promise<SendContactEmailsResult> {
  if (!TO_EMAIL) {
    throw new Error("Missing RESEND_TO_EMAIL");
  }

  const ownerEmail = createOwnerInquiryEmail(input);
  const senderEmail = createSenderConfirmationEmail(input);

  const ownerResult = await sendEmail({
    to: TO_EMAIL,
    subject: ownerEmail.subject,
    html: ownerEmail.html,
    replyTo: input.email,
  });

  try {
    const confirmationResult = await sendEmail({
      to: input.email,
      subject: senderEmail.subject,
      html: senderEmail.html,
    });

    return {
      ownerEmailId: ownerResult?.id,
      confirmationEmailId: confirmationResult?.id,
      confirmationEmailSent: true,
    };
  } catch (error) {
    logNonBlockingEmailError(error);

    return {
      ownerEmailId: ownerResult?.id,
      confirmationEmailSent: false,
    };
  }
}
