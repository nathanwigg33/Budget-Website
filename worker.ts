/**
 * dovedollar.com: serves the website files, plus one small endpoint for the email list.
 * POST /api/subscribe {email} -> saved as a Resend contact, then a short welcome email.
 * Needs the RESEND_API_KEY secret (Cloudflare: Worker -> Settings -> Variables and Secrets).
 */
interface Env {
  ASSETS: { fetch(req: Request): Promise<Response> };
  RESEND_API_KEY?: string;
  MAIL_FROM?: string;
}

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    if (url.pathname === '/api/subscribe') {
      if (req.method !== 'POST') return json({ error: 'Use POST' }, 405);
      return subscribe(req, env);
    }
    return env.ASSETS.fetch(req);
  },
};

async function subscribe(req: Request, env: Env) {
  let data: { email?: string; company?: string };
  try {
    data = await req.json();
  } catch {
    return json({ error: 'Something went wrong. Please try again.' }, 400);
  }
  // Hidden field only bots fill in: pretend it worked.
  if (data.company) return json({ ok: true });
  const email = String(data.email ?? '').trim().toLowerCase();
  if (email.length > 320 || !EMAIL.test(email)) return json({ error: 'Please enter a valid email address.' }, 400);
  if (!env.RESEND_API_KEY) {
    console.log('subscribe: RESEND_API_KEY missing, not saved', email);
    return json({ error: 'Our email list is taking a quick break. Please try again later.' }, 503);
  }
  const auth = { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' };

  const r = await fetch('https://api.resend.com/contacts', { method: 'POST', headers: auth, body: JSON.stringify({ email, unsubscribed: false }) });
  const isNew = r.ok;
  if (!r.ok) {
    const text = await r.text();
    // Already on the list is fine: tell them so, but don't send a second welcome.
    if (r.status === 409 || r.status === 422 || /already|exists/i.test(text)) return json({ ok: true, already: true });
    console.log('subscribe: resend contacts failed', r.status, text);
    return json({ error: 'We couldn’t add you just now. Please try again in a minute.' }, 502);
  }

  if (isNew) {
    const from = env.MAIL_FROM || 'Dove Dollar <hello@dovedollar.com>';
    const w = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: auth,
      body: JSON.stringify({ from, to: [email], reply_to: 'support@dovedollar.com', subject: 'You’re on the Dove Dollar list 🕊️', html: welcomeHtml(), text: welcomeText() }),
    });
    if (!w.ok) console.log('subscribe: welcome email failed', w.status, await w.text());
  }
  return json({ ok: true });
}

function welcomeText() {
  return `Thanks for joining the Dove Dollar list!

Here's what you'll get from us:
- The news the day the Dove Dollar app launches
- New budget sheets and subscriber-only discounts
- Simple money tips, now and then

No spam, ever. You can unsubscribe anytime.

While you wait, our budget sheets are ready now: https://dovedollar.com/sheets

Peace and freedom in your finances,
Nathan, Dove Dollar

Questions? Just reply to this email.`;
}

function welcomeHtml() {
  const li = (t: string) => `<li style="margin:0 0 8px">${t}</li>`;
  return `<!doctype html><html><body style="margin:0;background:#f5f4ef;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#15211b">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#fff;border-radius:20px;padding:32px">
<tr><td>
<img src="https://dovedollar.com/assets/brand/logo-96.png" width="56" height="56" alt="Dove Dollar" style="border-radius:14px;display:block">
<h1 style="font-size:24px;margin:20px 0 8px">You’re on the list!</h1>
<p style="font-size:16px;line-height:1.55;color:#3d4a43;margin:0 0 16px">Thanks for joining Dove Dollar. Here’s what you’ll get from us:</p>
<ul style="font-size:16px;line-height:1.5;color:#3d4a43;padding-left:20px;margin:0 0 16px">
${li('The news the day the Dove Dollar app launches')}${li('New budget sheets and subscriber-only discounts')}${li('Simple money tips, now and then')}
</ul>
<p style="font-size:16px;line-height:1.55;color:#3d4a43;margin:0 0 24px">No spam, ever. You can unsubscribe anytime.</p>
<a href="https://dovedollar.com/sheets" style="display:inline-block;background:#15211b;color:#fff;text-decoration:none;font-weight:600;padding:13px 22px;border-radius:999px">See the budget sheets</a>
<p style="font-size:15px;line-height:1.55;color:#3d4a43;margin:28px 0 0">Peace and freedom in your finances,<br>Nathan, Dove Dollar</p>
<p style="font-size:13px;color:#8a948f;margin:24px 0 0">Questions? Just reply to this email.</p>
</td></tr></table>
</td></tr></table></body></html>`;
}
