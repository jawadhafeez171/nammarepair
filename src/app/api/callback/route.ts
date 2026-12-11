// Receives callback requests from the overlay and forwards them to CALLBACK_WEBHOOK_URL.
// The webhook can be Slack, Google Chat, Discord, a Google Apps Script (Sheet), Zapier, Make, etc.
import { byId } from '@/lib/appliances';

const MOBILE = /^\+91[6-9]\d{9}$/;

type Body = { mobile?: unknown; appliance?: unknown; locality?: unknown; page?: unknown; website?: unknown };

const json = (status: number, body: object) => Response.json(body, { status });

export async function POST(request: Request) {
  // Only accept requests from our own pages.
  const origin = request.headers.get('origin');
  if (origin && new URL(origin).host !== new URL(request.url).host) return json(403, { error: 'forbidden' });

  let body: Body;
  try {
    body = await request.json();
  } catch {
    return json(400, { error: 'invalid_json' });
  }

  // Honeypot: a hidden field people never fill. Pretend success so bots move on.
  if (typeof body.website === 'string' && body.website.trim() !== '') return json(200, { ok: true });

  const mobile = typeof body.mobile === 'string' ? body.mobile : '';
  if (!MOBILE.test(mobile)) return json(400, { error: 'invalid_mobile' });
  const appliance = typeof body.appliance === 'string' && byId[body.appliance] ? byId[body.appliance].name : null;
  const locality = typeof body.locality === 'string' ? body.locality.trim().slice(0, 100) || null : null;
  const page = typeof body.page === 'string' ? body.page.slice(0, 200) : null;

  const webhook = process.env.CALLBACK_WEBHOOK_URL;
  if (!webhook) {
    console.error('Callback request received but CALLBACK_WEBHOOK_URL is not set.');
    return json(503, { error: 'not_configured' });
  }

  const text = [
    '📞 New callback request',
    `Mobile: ${mobile}`,
    `Appliance: ${appliance ?? '–'}`,
    `Locality: ${locality ?? '–'}`,
    `From page: ${page ?? '–'}`,
  ].join('\n');

  try {
    const res = await fetch(webhook, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      // `text` suits Slack and Google Chat, `content` suits Discord; the fields suit Sheets/Zapier.
      body: JSON.stringify({ text, content: text, mobile, appliance, locality, page, receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (err) {
    console.error('Callback webhook failed:', err);
    return json(502, { error: 'delivery_failed' });
  }

  return json(200, { ok: true });
}
