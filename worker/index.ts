interface Env {
  RESEND_API_KEY?: string;
  ASSETS: {
    fetch: (request: Request) => Promise<Response>;
  };
}

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  honeypot?: string;
}

const RECIPIENT_EMAIL = 'mamadou07toure@gmail.com';
const SENDER_EMAIL = 'Portfolio M.TOURE <onboarding@resend.dev>';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildEmailHtml(params: {
  name: string;
  email: string;
  subject: string;
  message: string;
  receivedAt: string;
}): string {
  const safeName = escapeHtml(params.name);
  const safeEmail = escapeHtml(params.email);
  const safeSubject = escapeHtml(params.subject);
  const safeMessage = escapeHtml(params.message).replace(/\r?\n/g, '<br />');
  const initial = escapeHtml(params.name.charAt(0).toUpperCase() || 'M');
  const previewSnippet = escapeHtml(
    `${params.name} (${params.email}) — ${params.message.replace(/\s+/g, ' ').slice(0, 110)}`
  );
  const replyHref = `mailto:${encodeURIComponent(params.email)}?subject=${encodeURIComponent(
    `Re: ${params.subject}`
  )}`;

  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Nouveau message — M.TOURE</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#18181b;">
  <!-- Hidden Inbox Preheader -->
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">
    ${previewSnippet}
  </div>

  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f4f4f5;padding:36px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e4e4e7;box-shadow:0 10px 30px rgba(0,0,0,0.06);">
          <!-- Top Brand Bar -->
          <tr>
            <td style="background-color:#111114;padding:22px 28px;border-bottom:3px solid #D7192D;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="font-size:20px;font-weight:800;letter-spacing:0.08em;color:#ffffff;">
                    M<span style="color:#D7192D;">.</span><span style="color:#d4d4d8;">TOURE</span>
                  </td>
                  <td align="right" style="font-family:'Courier New',Courier,monospace;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#a1a1aa;">
                    Portfolio · Contact
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Content -->
          <tr>
            <td style="padding:30px 28px 26px 28px;">
              <!-- Category Pill & Timestamp Row -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:18px;">
                <tr>
                  <td>
                    <span style="display:inline-block;background-color:#fef2f2;color:#b91c1c;border:1px solid #fecaca;border-radius:9999px;padding:4px 12px;font-size:12px;font-weight:700;letter-spacing:0.02em;">
                      ${safeSubject}
                    </span>
                  </td>
                  <td align="right" style="font-size:12px;color:#71717a;">
                    ${escapeHtml(params.receivedAt)}
                  </td>
                </tr>
              </table>

              <h1 style="margin:0 0 20px 0;font-size:21px;line-height:1.3;font-weight:700;color:#111827;letter-spacing:-0.01em;">
                Nouveau message reçu
              </h1>

              <!-- Sender Identity Card -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#fafafa;border:1px solid #e4e4e7;border-radius:10px;margin-bottom:22px;">
                <tr>
                  <td style="padding:16px 18px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                      <tr>
                        <td width="46" valign="middle">
                          <div style="width:40px;height:40px;border-radius:10px;background-color:#111114;border-bottom:2px solid #D7192D;color:#ffffff;font-size:16px;font-weight:800;line-height:40px;text-align:center;">
                            ${initial}
                          </div>
                        </td>
                        <td valign="middle" style="padding-left:12px;">
                          <div style="font-size:15px;font-weight:700;color:#111827;line-height:1.3;">
                            ${safeName}
                          </div>
                          <div style="font-size:13px;margin-top:2px;">
                            <a href="mailto:${safeEmail}" style="color:#D7192D;font-weight:600;text-decoration:none;">
                              ${safeEmail}
                            </a>
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Message Body -->
              <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#71717a;margin-bottom:8px;">
                Contenu du message
              </div>
              <div style="background-color:#ffffff;border:1px solid #e4e4e7;border-left:3px solid #D7192D;border-radius:10px;padding:18px 20px;font-size:15px;line-height:1.7;color:#27272a;">
                ${safeMessage}
              </div>

              <!-- Action Buttons Row -->
              <table role="presentation" cellspacing="0" cellpadding="0" style="margin-top:26px;">
                <tr>
                  <td style="padding-right:10px;">
                    <a href="${replyHref}" style="display:inline-block;background-color:#D7192D;color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;padding:12px 22px;border-radius:8px;">
                      Répondre à ${safeName} →
                    </a>
                  </td>
                  <td>
                    <a href="https://mamadou-toure.mamadou07toure.workers.dev" style="display:inline-block;background-color:#f4f4f5;color:#27272a;border:1px solid #e4e4e7;font-size:13px;font-weight:600;text-decoration:none;padding:11px 16px;border-radius:8px;">
                      Voir le portfolio
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#fafafa;padding:16px 28px;border-top:1px solid #e4e4e7;font-size:12px;line-height:1.5;color:#71717a;">
              Message transmis depuis <a href="https://mamadou-toure.mamadou07toure.workers.dev/contact" style="color:#3f3f46;text-decoration:underline;">mamadou-toure.mamadou07toure.workers.dev/contact</a>.<br />
              Vous pouvez cliquer directement sur <strong>Répondre</strong> dans votre boîte mail pour écrire à ${safeName}.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

async function handleContactPost(request: Request, env: Env): Promise<Response> {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return jsonResponse({ success: false, message: 'Corps de requête JSON invalide.' }, 400);
  }

  // Honeypot silent success
  if (payload.honeypot && String(payload.honeypot).trim().length > 0) {
    return jsonResponse({ success: true });
  }

  const name = typeof payload.name === 'string' ? payload.name.trim() : '';
  const email = typeof payload.email === 'string' ? payload.email.trim() : '';
  const subject =
    typeof payload.subject === 'string' && payload.subject.trim()
      ? payload.subject.trim()
      : 'Prise de contact';
  const message = typeof payload.message === 'string' ? payload.message.trim() : '';

  if (!name || name.length > 120) {
    return jsonResponse(
      { success: false, message: 'Veuillez renseigner votre nom complet.' },
      400
    );
  }

  if (!email || email.length > 160 || !EMAIL_REGEX.test(email)) {
    return jsonResponse(
      { success: false, message: 'Veuillez renseigner une adresse e-mail valide.' },
      400
    );
  }

  if (!message || message.length > 5000) {
    return jsonResponse(
      { success: false, message: 'Veuillez rédiger votre message (5000 caractères maximum).' },
      400
    );
  }

  const resendApiKey = env.RESEND_API_KEY?.trim();
  if (!resendApiKey) {
    return jsonResponse(
      {
        success: false,
        message:
          'Service de réception en cours de configuration côté serveur (clé Resend manquante).',
      },
      503
    );
  }

  const receivedAt = new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'long',
    timeStyle: 'short',
    timeZone: 'Africa/Conakry',
  }).format(new Date());

  const cleanSubject = subject.slice(0, 180);
  const emailHtml = buildEmailHtml({
    name,
    email,
    subject: cleanSubject,
    message,
    receivedAt,
  });

  const emailText = [
    `Nouveau message reçu depuis le portfolio M.TOURE`,
    `Date : ${receivedAt}`,
    `Nom : ${name}`,
    `E-mail : ${email}`,
    `Objet : ${cleanSubject}`,
    '',
    'Message :',
    message,
  ].join('\n');

  const resendRes = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: SENDER_EMAIL,
      to: [RECIPIENT_EMAIL],
      reply_to: email,
      subject: `[M.TOURE] ${cleanSubject} — ${name}`,
      html: emailHtml,
      text: emailText,
    }),
  });

  if (!resendRes.ok) {
    const errText = await resendRes.text();
    console.error('Resend API error:', resendRes.status, errText);
    return jsonResponse(
      {
        success: false,
        message:
          'Une erreur est survenue lors de l’envoi de votre message. Veuillez réessayer ou utiliser WhatsApp / e-mail.',
      },
      502
    );
  }

  return jsonResponse({ success: true });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/contact') {
      if (request.method === 'POST') {
        return handleContactPost(request, env);
      }
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204 });
      }
      return jsonResponse({ success: false, message: 'Méthode non autorisée.' }, 405);
    }

    return env.ASSETS.fetch(request);
  },
};
