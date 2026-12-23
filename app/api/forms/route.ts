import { NextResponse } from "next/server";

/**
 * Receives the site's form submissions (newsletter and "Request Tool").
 *
 * Set FORM_WEBHOOK_URL (for example a Zapier, Make or Slack webhook) to forward
 * each submission. Without it, submissions are only written to the server log.
 */
export async function POST(req: Request) {
  let body: { name?: string; page?: string; elementId?: string; fields?: Record<string, string> };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const fields = body.fields ?? {};
  if (!Object.keys(fields).length) return NextResponse.json({ ok: false }, { status: 400 });

  const submission = {
    form: body.name ?? "Form",
    page: body.page ?? "",
    fields,
    submittedAt: new Date().toISOString(),
  };

  const hook = process.env.FORM_WEBHOOK_URL;
  if (hook) {
    const res = await fetch(hook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(submission),
    });
    if (!res.ok) return NextResponse.json({ ok: false }, { status: 502 });
  } else {
    console.log("[form submission]", JSON.stringify(submission));
  }
  return NextResponse.json({ ok: true });
}
