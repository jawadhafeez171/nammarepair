// Receives callback requests (the overlay) and visit requests (the visit form on the home, appliance and area pages, kind: 'visit')
// and forwards them to the team.
// Destinations (set one or both):
//   TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID: a message from your Telegram bot.
//   CALLBACK_WEBHOOK_URL: JSON POST to Slack, Google Chat, Discord, Apps Script, Zapier, Make, etc.
// The request counts as delivered if at least one destination accepts it.
import { site } from '@/config/site';
import { byId } from '@/lib/appliances';

const MOBILE = /^\+91[6-9]\d{9}$/;

type Body = { kind?: unknown; mobile?: unknown; appliance?: unknown; locality?: unknown; page?: unknown; website?: unknown };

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
  const isVisit = body.kind === 'visit';

  const telegramToken = process.env.TELEGRAM_BOT_TOKEN;
  const telegramChat = process.env.TELEGRAM_CHAT_ID;
  const webhook = process.env.CALLBACK_WEBHOOK_URL;

  const text = [
    isVisit ? `${site.name} · 🛠️ New visit request` : `${site.name} · 📞 New callback request`,
    `Mobile: ${mobile}`,
    `Appliance: ${appliance ?? '–'}`,
    ...(isVisit && !locality ? [] : [`Locality: ${locality ?? '–'}`]),
    `From page: ${page ?? '–'}`,
  ].join('\n');

  const post = async (url: string, payload: object) => {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`responded ${res.status}`);
  };

  const deliveries: Promise<void>[] = [];
  if (telegramToken && telegramChat) {
    // Plain text (no parse_mode), so nothing the visitor typed can be read as formatting.
    deliveries.push(
      post(`https://api.telegram.org/bot${telegramToken}/sendMessage`, {
        chat_id: telegramChat,
        text,
        disable_web_page_preview: true,
      }).catch((err) => {
        throw new Error(`Telegram ${err instanceof Error ? err.message : err}`);
      })
    );
  }
  if (webhook) {
    // `text` suits Slack and Google Chat, `content` suits Discord; the fields suit Sheets/Zapier.
    deliveries.push(
      post(webhook, { text, content: text, kind: isVisit ? 'visit' : 'callback', mobile, appliance, locality, page, receivedAt: new Date().toISOString() }).catch(
        (err) => {
          throw new Error(`Webhook ${err instanceof Error ? err.message : err}`);
        }
      )
    );
  }

  if (deliveries.length === 0) {
    console.error('Callback request received but no destination is set (TELEGRAM_BOT_TOKEN/TELEGRAM_CHAT_ID or CALLBACK_WEBHOOK_URL).');
    return json(503, { error: 'not_configured' });
  }

  const results = await Promise.allSettled(deliveries);
  for (const r of results) if (r.status === 'rejected') console.error('Callback delivery failed:', r.reason);
  if (!results.some((r) => r.status === 'fulfilled')) return json(502, { error: 'delivery_failed' });

  return json(200, { ok: true });
}
