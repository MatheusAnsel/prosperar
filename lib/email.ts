import "server-only";
import { Resend } from "resend";
import { serverEnv } from "./env";
import { siteUrl } from "./site";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

/** E-mail interno de novo pedido. Sem Resend configurado, só registra no log. */
export async function notifyNewRequest(subject: string, fields: [string, string | null | undefined][], panelPath: string) {
  const { resendApiKey, resendFrom, leadsNotifyEmail } = serverEnv;
  if (!resendApiKey || !resendFrom || !leadsNotifyEmail) {
    console.warn("Resend não configurado: e-mail de novo pedido não enviado.");
    return;
  }
  const rows = fields
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#555">${esc(k)}</td><td style="padding:4px 0"><strong>${esc(String(v))}</strong></td></tr>`)
    .join("");
  const html = `<h2 style="font-family:sans-serif">${esc(subject)}</h2>
<table style="font-family:sans-serif;font-size:14px">${rows}</table>
<p style="font-family:sans-serif"><a href="${siteUrl}${panelPath}">Abrir no painel</a></p>`;
  try {
    const resend = new Resend(resendApiKey);
    const { error } = await resend.emails.send({
      from: resendFrom,
      to: leadsNotifyEmail.split(",").map((e) => e.trim()),
      subject,
      html,
    });
    if (error) console.error("Resend error", error.message);
  } catch (e) {
    console.error("Resend exception", e);
  }
}
