import { NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactPayload = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  company?: string;
  submittedAt?: string;
};

function clean(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as ContactPayload;
    const name = clean(payload.name);
    const email = clean(payload.email);
    const subject = clean(payload.subject);
    const message = clean(payload.message);
    const honeypot = clean(payload.company);
    const submittedAt = Number(payload.submittedAt || 0);

    if (honeypot) {
      return NextResponse.json({ ok: true });
    }

    if (!submittedAt || Date.now() - submittedAt < 1800) {
      return NextResponse.json({ error: "Please wait a moment before sending." }, { status: 400 });
    }

    if (name.length < 2 || name.length > 80) {
      return NextResponse.json({ error: "Please enter a valid name." }, { status: 400 });
    }

    if (!emailPattern.test(email) || email.length > 120) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    if (subject.length < 3 || subject.length > 120) {
      return NextResponse.json({ error: "Please enter a valid subject." }, { status: 400 });
    }

    if (message.length < 10 || message.length > 1500) {
      return NextResponse.json({ error: "Please enter a message between 10 and 1500 characters." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || "kashifa.shah24@gmail.com";
    const fromEmail = process.env.CONTACT_FROM_EMAIL || "Kashifa Shah Portfolio <onboarding@resend.dev>";

    if (!apiKey) {
      return NextResponse.json(
        { ok: true, fallback: "mailto" }
      );
    }

    const emailBody = `Name: ${name}
Email: ${email}

Message:
${message}

Sent from Kashifa Shah Portfolio Website`;

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `New Portfolio Contact - ${subject}`,
        text: emailBody
      })
    });

    if (!resendResponse.ok) {
      return NextResponse.json(
        { error: "Email service rejected the message. Please try again later." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unable to send message right now." }, { status: 500 });
  }
}
