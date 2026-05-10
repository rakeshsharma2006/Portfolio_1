import { NextResponse, type NextRequest } from "next/server";
import { ZodError } from "zod";
import { sendContactEmails } from "@/lib/email/sender";
import { contactRequestSchema, type ContactApiResponse } from "@/lib/validations/contact";
import { stripHtml } from "@/lib/utils/format";

const MAX_BODY_BYTES = 10 * 1024;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 3;

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

function jsonResponse(body: ContactApiResponse, status: number) {
  return NextResponse.json(body, { status });
}

function getClientIp(request: NextRequest) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");

  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() || "unknown";
  }

  return realIp || "unknown";
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const current = rateLimitStore.get(ip);

  if (!current || current.resetAt <= now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  rateLimitStore.set(ip, { ...current, count: current.count + 1 });
  return false;
}

function sanitizeBody(body: unknown) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return body;

  return Object.fromEntries(
    Object.entries(body).map(([key, value]) => [
      key,
      typeof value === "string" ? stripHtml(value) : value,
    ])
  );
}

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      return jsonResponse({ success: false, error: "Invalid request format." }, 400);
    }

    const bodyText = await request.text();
    if (new TextEncoder().encode(bodyText).byteLength > MAX_BODY_BYTES) {
      return jsonResponse({ success: false, error: "Message is too large." }, 400);
    }

    let body: unknown;
    try {
      body = JSON.parse(bodyText);
    } catch {
      return jsonResponse({ success: false, error: "Invalid JSON body." }, 400);
    }

    const sanitizedBody = sanitizeBody(body);
    const parsed = contactRequestSchema.parse(sanitizedBody);

    if (parsed.company) {
      return jsonResponse({ success: true, message: "Message sent successfully" }, 200);
    }

    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return jsonResponse(
        { success: false, error: "Too many requests. Please try again later." },
        429
      );
    }

    await sendContactEmails({
      name: parsed.name,
      email: parsed.email,
      projectType: parsed.projectType,
      budget: parsed.budget || undefined,
      message: parsed.message,
      submittedAt: new Date(),
    });

    return jsonResponse({ success: true, message: "Message sent successfully" }, 200);
  } catch (error) {
    if (error instanceof ZodError) {
      return jsonResponse(
        { success: false, error: error.issues[0]?.message || "Invalid form data." },
        400
      );
    }

    if (process.env.NODE_ENV !== "production") {
      console.error("Contact API error:", error);
    } else {
      console.error("Contact API error");
    }

    return jsonResponse(
      { success: false, error: "Could not send message. Please try again." },
      500
    );
  }
}
