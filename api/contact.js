import { metric } from '@vercel/functions';

const TO = process.env.CONTACT_TO || 'hugo@isg.com.ar';
const FROM = process.env.CONTACT_FROM || 'Web ISG <web@isg.com.ar>';

const FIELDS = ['nombre', 'empresa', 'email', 'telefono', 'aplicacion', 'ubicacion', 'detalle'];
const MAX_LEN = { detalle: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const json = (status, body) => Response.json(body, { status });

export async function POST(request) {
  const started = Date.now();
  let data;
  try {
    data = await request.json();
  } catch {
    return json(400, { error: 'Solicitud inválida.' });
  }

  // Honeypot anti-spam: los humanos no completan este campo.
  if (data.website) return json(200, { ok: true });

  const d = {};
  for (const f of FIELDS) d[f] = String(data[f] ?? '').trim().slice(0, MAX_LEN[f] ?? 300);

  if (!d.nombre || !d.empresa || !EMAIL_RE.test(d.email)) {
    metric('contact.submit', 1, { outcome: 'invalid' });
    return json(400, { error: 'Complete nombre, empresa y un email válido.' });
  }

  const rows = [
    ['Nombre', d.nombre],
    ['Empresa', d.empresa],
    ['Email', d.email],
    ['Teléfono', d.telefono || '-'],
    ['Tipo de obra', d.aplicacion || '-'],
    ['Ubicación', d.ubicacion || '-'],
  ];
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nAlcance:\n${d.detalle || '-'}`;
  const html = `
    <h2 style="font-family:sans-serif;color:#07191e">Nueva consulta desde la web</h2>
    <table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">
      ${rows.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#64748b"><b>${k}</b></td><td style="padding:4px 0">${escapeHtml(v)}</td></tr>`).join('')}
    </table>
    <p style="font-family:sans-serif;font-size:14px;color:#64748b"><b>Alcance</b></p>
    <p style="font-family:sans-serif;font-size:14px;white-space:pre-wrap">${escapeHtml(d.detalle || '-')}</p>`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: FROM,
      to: [TO],
      reply_to: d.email,
      subject: `Consulta web – ${d.aplicacion || 'General'} – ${d.empresa}`,
      text,
      html,
    }),
  });

  metric('contact.send_ms', Date.now() - started);
  if (!res.ok) {
    console.error('Resend error', res.status, await res.text());
    metric('contact.submit', 1, { outcome: 'send_error' });
    return json(502, { error: 'No pudimos enviar la consulta. Intente nuevamente o escríbanos por email.' });
  }

  metric('contact.submit', 1, { outcome: 'sent' });
  return json(200, { ok: true });
}
