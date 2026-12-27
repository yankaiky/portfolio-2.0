import { formatInTimeZone } from "date-fns-tz";

export interface ContactEmailInput {
  name: string;
  email: string;
  message: string;
  receivedAt?: Date;
}

export interface ContactEmailContent {
  subject: string;
  html: string;
  text: string;
}

const BRAZIL_TZ = "America/Sao_Paulo";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function buildContactEmail({
  name,
  email,
  message,
  receivedAt = new Date(),
}: ContactEmailInput): ContactEmailContent {
  const formattedDate = formatInTimeZone(
    receivedAt,
    BRAZIL_TZ,
    "dd/MM/yyyy 'às' HH:mm 'BRT'",
  );

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessageHtml = escapeHtml(message).replace(/\r?\n/g, "<br />");
  const replySubject = encodeURIComponent(
    `Re: Contato via portfólio — ${name}`,
  );
  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${replySubject}`;

  const subject = `[Portfólio] Nova mensagem de ${name}`;

  const text = [
    "Yan Kaiky /dev — Novo contato via portfólio",
    "-----------------------------------------",
    `Nome: ${name}`,
    `E-mail: ${email}`,
    `Recebido em: ${formattedDate}`,
    "",
    "Mensagem:",
    message,
    "",
    "Origem: https://yankaiky.com.br",
  ].join("\n");

  const html = `<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="color-scheme" content="dark" />
    <meta name="supported-color-schemes" content="dark" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#0a0a0c;color:#f3f1ed;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#0a0a0c;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:580px;background-color:#121216;border:1px solid #24242b;border-top:2px solid #2cb67d;border-radius:8px;overflow:hidden;">
            <!-- Header -->
            <tr>
              <td style="padding:24px 28px 20px 28px;border-bottom:1px solid #222229;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td align="left" valign="middle">
                      <span style="font-size:16px;font-weight:600;letter-spacing:-0.02em;color:#f3f1ed;">Yan Kaiky</span>
                      <span style="font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;font-size:12px;font-weight:500;color:#2cb67d;margin-left:6px;">/dev</span>
                    </td>
                    <td align="right" valign="middle">
                      <span style="display:inline-block;padding:4px 10px;border-radius:4px;border:1px solid #1f4d3b;background-color:#11261e;font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;font-size:11px;letter-spacing:0.06em;color:#34d399;text-transform:uppercase;">Novo contato</span>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Metadata -->
            <tr>
              <td style="padding:24px 28px 8px 28px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#0e0e11;border:1px solid #222229;border-radius:6px;">
                  <tr>
                    <td style="padding:12px 16px;border-bottom:1px solid #1d1d24;width:110px;font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;font-size:11px;color:#8e8e98;text-transform:uppercase;letter-spacing:0.04em;">
                      Nome
                    </td>
                    <td style="padding:12px 16px;border-bottom:1px solid #1d1d24;font-size:14px;font-weight:500;color:#f3f1ed;">
                      ${safeName}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 16px;border-bottom:1px solid #1d1d24;width:110px;font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;font-size:11px;color:#8e8e98;text-transform:uppercase;letter-spacing:0.04em;">
                      E-mail
                    </td>
                    <td style="padding:12px 16px;border-bottom:1px solid #1d1d24;font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;font-size:13px;">
                      <a href="mailto:${safeEmail}" style="color:#34d399;text-decoration:none;">${safeEmail}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 16px;width:110px;font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;font-size:11px;color:#8e8e98;text-transform:uppercase;letter-spacing:0.04em;">
                      Recebido
                    </td>
                    <td style="padding:12px 16px;font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;font-size:12px;color:#b4b4be;">
                      ${escapeHtml(formattedDate)}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Message body -->
            <tr>
              <td style="padding:20px 28px 24px 28px;">
                <p style="margin:0 0 10px 0;font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;font-size:11px;color:#8e8e98;text-transform:uppercase;letter-spacing:0.06em;">
                  Mensagem
                </p>
                <div style="padding:18px 20px;background-color:#0e0e11;border:1px solid #222229;border-radius:6px;font-size:15px;line-height:1.65;color:#f3f1ed;word-break:break-word;">
                  ${safeMessageHtml}
                </div>
              </td>
            </tr>

            <!-- Primary Reply CTA -->
            <tr>
              <td style="padding:0 28px 28px 28px;">
                <a href="${replyHref}" style="display:inline-block;padding:12px 20px;background-color:#2cb67d;color:#0a0a0c;font-size:14px;font-weight:600;text-decoration:none;border-radius:6px;">
                  Responder para ${safeName} &rarr;
                </a>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding:16px 28px;border-top:1px solid #222229;background-color:#0e0e11;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td align="left" style="font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;font-size:11px;color:#71717a;">
                      Enviado pelo formulário de contato
                    </td>
                    <td align="right" style="font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;font-size:11px;">
                      <a href="https://yankaiky.com.br" style="color:#8e8e98;text-decoration:none;">yankaiky.com.br</a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, html, text };
}
