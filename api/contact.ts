import nodemailer from 'nodemailer';

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitizeHeaderText(value: string, maxLen: number): string {
  return value.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLen);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export async function POST(request: Request): Promise<Response> {
  try {
    let payload: ContactPayload;
    try {
      payload = (await request.json()) as ContactPayload;
    } catch {
      return jsonResponse({ ok: false, error: 'Invalid JSON request body.' }, 400);
    }

    // Silent drop for automated bots that populate the invisible honeypot field
    if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
      return jsonResponse({ ok: true }, 200);
    }

    const rawName = typeof payload.name === 'string' ? sanitizeHeaderText(payload.name, 100) : '';
    const rawEmail = typeof payload.email === 'string' ? sanitizeHeaderText(payload.email, 160) : '';
    const rawSubject = typeof payload.subject === 'string' ? sanitizeHeaderText(payload.subject, 150) : '';
    const rawMessage = typeof payload.message === 'string' ? payload.message.trim().slice(0, 4000) : '';

    if (rawName.length < 2) {
      return jsonResponse({ ok: false, error: 'Please enter your full name (at least 2 characters).' }, 400);
    }
    if (!EMAIL_REGEX.test(rawEmail)) {
      return jsonResponse({ ok: false, error: 'Please enter a valid email address.' }, 400);
    }
    if (rawSubject.length < 2) {
      return jsonResponse({ ok: false, error: 'Please enter a short subject for your message.' }, 400);
    }
    if (rawMessage.length < 5) {
      return jsonResponse({ ok: false, error: 'Please enter a message (at least 5 characters).' }, 400);
    }

    const gmailUser = process.env.GMAIL_USER?.trim();
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, '').trim();
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || gmailUser;

    if (!gmailUser || !gmailAppPassword || !toEmail) {
      console.error('Contact API missing required environment variables: GMAIL_USER / GMAIL_APP_PASSWORD');
      return jsonResponse(
        {
          ok: false,
          error:
            'Email delivery service is not configured yet on the server. Please check back shortly or use your email app below.',
        },
        503,
      );
    }

    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    const formattedTime = new Intl.DateTimeFormat('en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Asia/Colombo',
    }).format(new Date());

    const emailSubject = `[Portfolio Contact] ${rawSubject} (${rawName})`;

    const textBody = [
      'New message received from your portfolio contact form (dishmi.vercel.app)',
      '',
      `From:    ${rawName} <${rawEmail}>`,
      `Subject: ${rawSubject}`,
      `Time:    ${formattedTime} (Asia/Colombo)`,
      '',
      'Message:',
      rawMessage,
      '',
      '---',
      `Reply directly to this email to respond to ${rawName} at ${rawEmail}.`,
    ].join('\n');

    const safeNameHtml = escapeHtml(rawName);
    const safeEmailHtml = escapeHtml(rawEmail);
    const safeSubjectHtml = escapeHtml(rawSubject);
    const safeMessageHtml = escapeHtml(rawMessage).replace(/\n/g, '<br />');

    const htmlBody = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${safeSubjectHtml}</title>
  </head>
  <body style="margin:0;padding:24px;background-color:#f4f4f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#18181b;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#ffffff;border-radius:12px;border:1px solid #e4e4e7;overflow:hidden;">
      <tr>
        <td style="padding:20px 24px;background-color:#111115;border-bottom:3px solid #e5132b;">
          <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:1.8px;text-transform:uppercase;color:#ff4d63;">Portfolio Contact Inquiry</p>
          <h1 style="margin:6px 0 0;font-size:18px;font-weight:700;color:#ffffff;line-height:1.3;">${safeSubjectHtml}</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:20px;background-color:#fafafa;border:1px solid #e4e4e7;border-radius:8px;">
            <tr>
              <td style="padding:12px 16px;font-size:13px;line-height:1.6;">
                <p style="margin:0 0 4px;"><strong style="color:#52525b;">Sender:</strong> ${safeNameHtml}</p>
                <p style="margin:0 0 4px;"><strong style="color:#52525b;">Email:</strong> <a href="mailto:${safeEmailHtml}" style="color:#e5132b;text-decoration:none;">${safeEmailHtml}</a></p>
                <p style="margin:0;"><strong style="color:#52525b;">Submitted:</strong> ${escapeHtml(formattedTime)} (IST)</p>
              </td>
            </tr>
          </table>
          <p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#71717a;">Message</p>
          <div style="padding:16px;background-color:#ffffff;border:1px solid #e4e4e7;border-radius:8px;font-size:14px;line-height:1.65;color:#18181b;">
            ${safeMessageHtml}
          </div>
          <p style="margin:20px 0 0;font-size:12px;color:#71717a;">
            Click <strong>Reply</strong> in Gmail to respond directly to ${safeNameHtml} (${safeEmailHtml}).
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

    await transporter.sendMail({
      from: {
        name: 'Dishmi Portfolio Contact',
        address: gmailUser,
      },
      to: toEmail,
      replyTo: {
        name: rawName,
        address: rawEmail,
      },
      subject: emailSubject,
      text: textBody,
      html: htmlBody,
    });

    return jsonResponse({ ok: true }, 200);
  } catch (err) {
    console.error('Contact email delivery failed:', err);
    return jsonResponse(
      {
        ok: false,
        error: 'Unable to send your message right now. Please try again or use your email app below.',
      },
      500,
    );
  }
}
