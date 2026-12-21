const DEFAULT_TO_EMAIL = 'info@caravan-vermieter-bund.de';
const DEFAULT_FROM_EMAIL = 'Dog-Camper Mietanfrage <Antwort@caravan-vermieter-bund.de>';

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Sends a rental inquiry email via Resend HTTP API.
 * Falls back cleanly with an informative error if RESEND_API_KEY is missing.
 */
export async function sendInquiryEmail({
  toEmail,
  vehicle,
  dateFrom,
  dateTo,
  dogs,
  name,
  email,
  phone,
  notes,
  inquiryId,
}) {
  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  const recipient = (process.env.INQUIRY_TO_EMAIL || toEmail || DEFAULT_TO_EMAIL).trim();
  const fromAddress = (process.env.RESEND_FROM || DEFAULT_FROM_EMAIL).trim();

  if (!apiKey) {
    return { sent: false, error: 'RESEND_API_KEY not configured' };
  }

  const period = `${dateFrom || 'noch flexibel'} bis ${dateTo || 'noch flexibel'}`;
  const subject = `Mietanfrage Dog-Camper #${inquiryId}: ${vehicle || 'Fahrzeug'} (${name})`;

  const textBody = [
    `Neue unverbindliche Mietanfrage (#${inquiryId}) über dog-camper.de:`,
    '',
    `Fahrzeug:       ${vehicle || '-'}`,
    `Reisezeitraum:  ${period}`,
    `Hunde:          ${dogs || '-'}`,
    `Name:           ${name}`,
    `E-Mail:         ${email}`,
    `Telefon:        ${phone || '-'}`,
    `Anmerkungen:    ${notes || '-'}`,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #172002; max-width: 600px; margin: 0 auto; border: 1px solid #d9d2b5; background: #ffffff;">
      <div style="background: #172002; color: #F4F2E6; padding: 18px 24px;">
        <h2 style="margin: 0; font-size: 18px;">Neue unverbindliche Mietanfrage (#${escapeHtml(inquiryId)})</h2>
        <p style="margin: 4px 0 0; font-size: 13px; color: #A09048;">Eingegangen über dog-camper.de</p>
      </div>
      <div style="padding: 20px 24px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee; color: #585828; width: 140px;"><strong>Fahrzeug</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eee;">${escapeHtml(vehicle || '-')}</td></tr>
          <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee; color: #585828;"><strong>Reisezeitraum</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eee;">${escapeHtml(period)}</td></tr>
          <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee; color: #585828;"><strong>Hunde</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eee;">${escapeHtml(dogs || '-')}</td></tr>
          <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee; color: #585828;"><strong>Name</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eee;">${escapeHtml(name)}</td></tr>
          <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee; color: #585828;"><strong>E-Mail</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eee;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
          <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee; color: #585828;"><strong>Telefon</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eee;">${escapeHtml(phone || '-')}</td></tr>
          <tr><td style="padding: 8px 0; color: #585828; vertical-align: top;"><strong>Anmerkungen</strong></td><td style="padding: 8px 0; white-space: pre-wrap;">${escapeHtml(notes || '-')}</td></tr>
        </table>
      </div>
    </div>
  `;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [recipient],
        reply_to: email,
        subject,
        text: textBody,
        html: htmlBody,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { sent: false, error: data?.message || `Resend HTTP ${res.status}` };
    }
    return { sent: true, id: data?.id || null };
  } catch (err) {
    return { sent: false, error: err?.message || 'Network error' };
  }
}
