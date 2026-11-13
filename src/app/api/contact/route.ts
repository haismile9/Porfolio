import { NextResponse } from 'next/server';

// A real person needs more than this to fill in name, email and message.
const MIN_FILL_MS = 3000;
const MAX_LENGTH = { name: 100, email: 200, message: 5000 };

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Pretend the message went through, so a bot has no signal that it was filtered.
const fakeOk = () => NextResponse.json({ success: true });

async function verifyTurnstile(secret: string, token: unknown, ip: string | null): Promise<boolean> {
  if (typeof token !== 'string' || !token) return false;
  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set('remoteip', ip);
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  const data = (await res.json()) as { success: boolean; 'error-codes'?: string[] };
  if (!data.success) console.warn('Turnstile rejected:', data['error-codes']);
  return data.success;
}

export async function POST(request: Request) {
  try {
    const { name, email, message, website, elapsedMs, turnstileToken } = await request.json();

    // Honeypot: the "website" field is hidden from people, only bots fill it in.
    if (website) return fakeOk();

    // Submitted faster than a person could type, or the form's timer is missing.
    if (typeof elapsedMs !== 'number' || elapsedMs < MIN_FILL_MS) return fakeOk();

    const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
    if (turnstileSecret) {
      const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? null;
      if (!(await verifyTurnstile(turnstileSecret, turnstileToken, ip))) {
        // A real visitor can hit this when the token expires, so tell the form to retry.
        return NextResponse.json({ error: 'Verification failed' }, { status: 403 });
      }
    } else if (process.env.NODE_ENV === 'production') {
      console.warn('TURNSTILE_SECRET_KEY is not set: contact form is running without Turnstile.');
    }

    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof message !== 'string' ||
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    if (
      name.length > MAX_LENGTH.name ||
      email.length > MAX_LENGTH.email ||
      message.length > MAX_LENGTH.message
    ) {
      return NextResponse.json({ error: 'Field too long' }, { status: 400 });
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      console.error('Telegram Bot Token or Chat ID is not configured.');
      return NextResponse.json({ error: 'Server configuration error' }, { status: 500 });
    }

    // Messages with links are still delivered, but flagged: that's where most spam lives.
    const hasLink = /https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|shop|store|xyz|top|info|biz)\b/i.test(message);

    const text = `
🔔 <b>New Portfolio Contact!</b>${hasLink ? '\n⚠️ <b>Có link, có thể là spam</b>' : ''}
👤 <b>Name:</b> ${escapeHtml(name.trim())}
📧 <b>Email:</b> ${escapeHtml(email.trim())}
💬 <b>Message:</b>
${escapeHtml(message.trim())}
`;

    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Telegram API error:', data);
      return NextResponse.json({ error: 'Failed to send message to Telegram' }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('API Route Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
