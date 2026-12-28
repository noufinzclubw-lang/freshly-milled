import { bulkMessage, bulkSchema } from "@/lib/schemas";

// Per-instance limiter: 5 enquiries per IP in 10 minutes. Use a shared store (e.g. Upstash) if abuse appears across instances.
const hits = new Map<string, number[]>();
const limited = (ip: string) => {
  const now = Date.now(), recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  if (hits.size > 5000) hits.clear();
  hits.set(ip, [...recent, now]);
  return recent.length >= 5;
};
const fail = (status: number, error: string) => Response.json({ ok: false, error }, { status });

export async function POST(req: Request) {
  if (limited(req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local")) return fail(429, "Too many enquiries. Please try again in a few minutes, or use WhatsApp.");
  const raw = await req.text();
  if (raw.length > 20_000) return fail(413, "That enquiry is too long.");
  let body: unknown;
  try { body = JSON.parse(raw); } catch { return fail(400, "The enquiry could not be read."); }
  const r = bulkSchema.safeParse(body);
  if (!r.success) return fail(422, r.error.issues[0]?.message ?? "Please check the form.");
  if (r.data.website) return fail(400, "The enquiry could not be sent."); // honeypot
  const { RESEND_API_KEY: key, BULK_ENQUIRY_EMAIL: to, BULK_ENQUIRY_FROM: from } = process.env;
  if (!key || !to) return fail(503, "Email is not available right now. Please send your enquiry on WhatsApp.");
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST", signal: AbortSignal.timeout(10_000), headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: from || "Freshly Milled <onboarding@resend.dev>", to: [to], subject: `Bulk enquiry from ${r.data.business.replace(/[\r\n]+/g, " ")}`, text: bulkMessage(r.data), ...(r.data.email && { reply_to: r.data.email }) }),
    });
    if (!res.ok) { console.error("Resend error", res.status); return fail(502, "The enquiry could not be sent. Please try again, or use WhatsApp."); }
    return Response.json({ ok: true });
  } catch { return fail(502, "The enquiry could not be sent. Please try again, or use WhatsApp."); }
}
