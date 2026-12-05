import React from "react";
import { EmailTemplate } from "@/components/email-template";
import { config } from "@/data/config";
import { Resend } from "resend";
import { z } from "zod";

export const dynamic = "force-dynamic";

const rateLimit = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW_MS = 60 * 1000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimit.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimit.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  entry.count++;
  return entry.count > RATE_LIMIT_MAX;
}

const CONTACT_PURPOSES = ["freelance", "job", "other"] as const;
type ContactPurpose = (typeof CONTACT_PURPOSES)[number];

const PURPOSE_LABELS: Record<ContactPurpose, string> = {
  freelance: "Proyek Freelance",
  job: "Peluang Kerja",
  other: "Lainnya",
};

const ContactPayloadSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  purpose: z.union([z.literal(""), z.enum(CONTACT_PURPOSES)]).optional(),
  message: z.string().trim().min(10).max(2000),
  website: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const ip =
      req.headers.get("x-nf-client-connection-ip") ??
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      "unknown";

    if (isRateLimited(ip)) {
      return Response.json(
        { code: "RATE_LIMITED", error: "Too many requests." },
        { status: 429 }
      );
    }

    const body: unknown = await req.json();
    const parsed = ContactPayloadSchema.safeParse(body);

    if (!parsed.success) {
      const fieldErrors: Partial<
        Record<"fullName" | "email" | "purpose" | "message", string>
      > = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (
          key === "fullName" ||
          key === "email" ||
          key === "purpose" ||
          key === "message"
        ) {
          if (!fieldErrors[key]) {
            fieldErrors[key] = issue.code;
          }
        }
      }
      return Response.json(
        { code: "VALIDATION_ERROR", fieldErrors },
        { status: 400 }
      );
    }

    // Honeypot check: jika terisi oleh bot, kembalikan sukses palsu tanpa mengirim email
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return Response.json({ ok: true });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const recipientEmail = process.env.CONTACT_TO_EMAIL || config.email;
    const isPlaceholderEmail =
      !recipientEmail || recipientEmail.includes("TODO_EMAIL");

    if (!apiKey || isPlaceholderEmail) {
      return Response.json(
        { code: "SERVICE_UNAVAILABLE", error: "Email service not configured." },
        { status: 503 }
      );
    }

    const purposeLabel =
      parsed.data.purpose && parsed.data.purpose in PURPOSE_LABELS
        ? PURPOSE_LABELS[parsed.data.purpose as ContactPurpose]
        : undefined;

    const resend = new Resend(apiKey);
    const { data: resendData, error: resendError } = await resend.emails.send({
      from: "Portofolio <onboarding@resend.dev>",
      to: [recipientEmail],
      replyTo: parsed.data.email,
      subject: `Pesan Portofolio dari ${parsed.data.fullName}`,
      react: React.createElement(EmailTemplate, {
        fullName: parsed.data.fullName,
        email: parsed.data.email,
        purpose: purposeLabel,
        message: parsed.data.message,
      }) as React.ReactElement,
    });

    if (resendError) {
      return Response.json(
        { code: "SEND_FAILED", error: resendError.message },
        { status: 500 }
      );
    }

    return Response.json({ ok: true, data: resendData });
  } catch {
    return Response.json(
      { code: "SEND_FAILED", error: "Internal server error" },
      { status: 500 }
    );
  }
}
