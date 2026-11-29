export interface Env {
  RESEND_API_KEY: string;
  TURNSTILE_SECRET: string;
  CONTACT_TO_EMAIL: string;
  /** Public site origin allowed for CORS (same value as Angular SITE_URL). */
  SITE_URL: string;
  /** Resend "from" address (verified domain or Resend test sender). */
  CONTACT_FROM_EMAIL: string;
}

interface ContactBody {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  token?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get('Origin');
    const cors = corsHeaders(env.SITE_URL, origin);

    if (request.method === 'OPTIONS') {
      if (!isAllowedOrigin(env.SITE_URL, origin)) {
        return json({ ok: false, error: 'Origin not allowed' }, 403, cors);
      }
      return new Response(null, { status: 204, headers: cors });
    }

    const url = new URL(request.url);
    if (request.method !== 'POST' || url.pathname !== '/api/contact') {
      return json({ ok: false, error: 'Not found' }, 404, cors);
    }

    if (!isAllowedOrigin(env.SITE_URL, origin)) {
      return json({ ok: false, error: 'Origin not allowed' }, 403, cors);
    }

    let body: ContactBody;
    try {
      body = (await request.json()) as ContactBody;
    } catch {
      return json({ ok: false, error: 'Invalid JSON body' }, 400, cors);
    }

    const validationError = validateContact(body);
    if (validationError) {
      return json({ ok: false, error: validationError }, 400, cors);
    }

    const name = String(body.name).trim();
    const email = String(body.email).trim();
    const message = String(body.message).trim();
    const token = String(body.token).trim();

    const turnstileOk = await verifyTurnstile(token, env.TURNSTILE_SECRET, request);
    if (!turnstileOk) {
      return json({ ok: false, error: 'Turnstile verification failed' }, 400, cors);
    }

    try {
      await sendWithResend(env, { name, email, message });
    } catch (err) {
      const detail = err instanceof Error ? err.message : 'Email send failed';
      return json({ ok: false, error: detail }, 502, cors);
    }

    return json({ ok: true }, 200, cors);
  },
} satisfies ExportedHandler<Env>;

function validateContact(body: ContactBody): string | null {
  if (typeof body.name !== 'string') return 'Name is required';
  const name = body.name.trim();
  if (name.length < 2 || name.length > 80) {
    return 'Name must be between 2 and 80 characters';
  }

  if (typeof body.email !== 'string') return 'Email is required';
  const email = body.email.trim();
  if (!EMAIL_RE.test(email)) return 'A valid email is required';

  if (typeof body.message !== 'string') return 'Message is required';
  const message = body.message.trim();
  if (message.length < 10 || message.length > 2000) {
    return 'Message must be between 10 and 2000 characters';
  }

  if (typeof body.token !== 'string' || !body.token.trim()) {
    return 'Turnstile token is required';
  }

  return null;
}

async function verifyTurnstile(
  token: string,
  secret: string,
  request: Request,
): Promise<boolean> {
  const form = new URLSearchParams();
  form.set('secret', secret);
  form.set('response', token);
  const ip = request.headers.get('CF-Connecting-IP');
  if (ip) form.set('remoteip', ip);

  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: form,
  });

  if (!res.ok) return false;
  const data = (await res.json()) as { success?: boolean };
  return data.success === true;
}

async function sendWithResend(
  env: Env,
  input: { name: string; email: string; message: string },
): Promise<void> {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: env.CONTACT_FROM_EMAIL,
      to: [env.CONTACT_TO_EMAIL],
      reply_to: input.email,
      subject: `Portfolio contact from ${input.name}`,
      text: `Name: ${input.name}\nEmail: ${input.email}\n\n${input.message}`,
    }),
  });

  if (!res.ok) {
    let detail = `Resend error (${res.status})`;
    try {
      const data = (await res.json()) as { message?: string };
      if (data.message) detail = data.message;
    } catch {
      // ignore parse errors
    }
    throw new Error(detail);
  }
}

function normalizeOrigin(value: string): string {
  return value.trim().replace(/\/+$/, '');
}

function isAllowedOrigin(siteUrl: string, origin: string | null): boolean {
  if (!origin) return false;
  return normalizeOrigin(origin) === normalizeOrigin(siteUrl);
}

function corsHeaders(siteUrl: string, origin: string | null): HeadersInit {
  const allowed = isAllowedOrigin(siteUrl, origin) ? origin! : normalizeOrigin(siteUrl);
  return {
    'Access-Control-Allow-Origin': allowed,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}

function json(
  body: { ok: true } | { ok: false; error: string },
  status: number,
  cors: HeadersInit,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...cors,
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
}
