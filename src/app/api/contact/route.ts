import { NextRequest, NextResponse } from "next/server";
import { personalInfo } from "@/data/personal";
import { contactSchema } from "@/lib/validations";

const RATE_LIMIT_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 5;
const MIN_HUMAN_SUBMIT_MS = 1_500;

const ipRequestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = ipRequestLog.get(ip) ?? [];
  const recent = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    ipRequestLog.set(ip, recent);
    return true;
  }

  recent.push(now);
  ipRequestLog.set(ip, recent);
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      "unknown";

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many messages sent recently. Please wait a minute and try again.",
        },
        { status: 429 },
      );
    }

    const body: unknown = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message ?? "Invalid form input.";
      return NextResponse.json(
        { success: false, error: firstIssue },
        { status: 400 },
      );
    }

    const { name, email, subject, message, website, formLoadedAt } = parsed.data;

    // Spam protection: honeypot & instant bot submission check
    if (website && website.trim().length > 0) {
      return NextResponse.json(
        { success: false, error: "Submission rejected." },
        { status: 400 },
      );
    }

    if (
      typeof formLoadedAt === "number" &&
      formLoadedAt > 0 &&
      Date.now() - formLoadedAt < MIN_HUMAN_SUBMIT_MS
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Please take a moment before submitting the form.",
        },
        { status: 400 },
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || personalInfo.email;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

    if (!resendApiKey) {
      // Safe fallback when RESEND_API_KEY is not yet configured in local/preview environments
      console.info("[Contact Form Preview]", {
        name,
        email,
        subject,
        messageLength: message.length,
      });

      return NextResponse.json(
        {
          success: true,
          message:
            "Message validated! Configure RESEND_API_KEY in your environment variables to deliver live emails.",
        },
        { status: 200 },
      );
    }

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      }),
    });

    if (!resendResponse.ok) {
      const errorText = await resendResponse.text();
      console.error("[Resend API Error]", errorText);
      return NextResponse.json(
        {
          success: false,
          error: "Email service returned an error. Please try again later.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Thank you for reaching out! Your message has been sent.",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("[Contact Route Error]", error);
    return NextResponse.json(
      {
        success: false,
        error: "Invalid request payload. Please check your entries and try again.",
      },
      { status: 400 },
    );
  }
}
