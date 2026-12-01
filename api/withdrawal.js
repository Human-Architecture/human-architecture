const crypto = require('node:crypto');
const { neon } = require('@neondatabase/serverless');
const { Resend } = require('resend');

const clean = (value) => typeof value === 'string' ? value.trim() : '';
const emailOK = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const databaseUrl = () => process.env.HA_POSTGRES_URL || process.env.POSTGRES_URL || process.env.DATABASE_URL || '';

function logKey() {
  const key = Buffer.from(process.env.WITHDRAWAL_LOG_ENCRYPTION_KEY || '', 'base64');
  if (key.length !== 32) throw new Error('Withdrawal log encryption is not configured');
  return key;
}

function encrypt(payload) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', logKey(), iv);
  const encrypted = Buffer.concat([cipher.update(JSON.stringify(payload), 'utf8'), cipher.final()]);
  return [iv.toString('base64url'), cipher.getAuthTag().toString('base64url'), encrypted.toString('base64url')].join('.');
}

async function ensureReceiptLog(query) {
  await query`CREATE TABLE IF NOT EXISTS withdrawal_receipts (
    id uuid PRIMARY KEY,
    content_encrypted text NOT NULL,
    content_hash text NOT NULL,
    received_at timestamptz NOT NULL,
    status text NOT NULL DEFAULT 'received',
    owner_message_id text,
    acknowledgement_message_id text,
    acknowledged_at timestamptz,
    updated_at timestamptz NOT NULL DEFAULT now()
  )`;
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Allow', 'POST');
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' });
  const origin = req.headers.origin;
  if (origin && !['https://www.human-architecture.info', 'https://human-architecture.info'].includes(origin)) return res.status(403).json({ ok: false, error: 'Origin not permitted' });
  if (Number(req.headers['content-length'] || 0) > 4096) return res.status(413).json({ ok: false, error: 'Submission too large' });
  if (!req.headers['content-type']?.toLowerCase().startsWith('application/json')) return res.status(415).json({ ok: false, error: 'JSON required' });
  if (req.body === null || typeof req.body !== 'object' || Array.isArray(req.body)) return res.status(400).json({ ok: false, error: 'Invalid submission' });

  const data = req.body || {};
  if (clean(data.website)) return res.status(400).json({ ok: false, error: 'Invalid submission' });
  const name = clean(data.name), contract = clean(data.contract), email = clean(data.email);
  if (!name || !contract || !emailOK(email) || name.length > 150 || contract.length > 500 || email.length > 254 || /[\r\n]/.test(email)) return res.status(400).json({ ok: false, error: 'Bitte Name, Vertragsangabe und gültige E-Mail-Adresse angeben.' });

  // Never return online success if an encrypted receipt record cannot be created.
  // Email and postal withdrawal remain available independently of this endpoint.
  if (!process.env.RESEND_API_KEY || !databaseUrl()) return res.status(503).json({ ok: false, error: 'Der Online-Versand ist momentan nicht verfügbar. Bitte sende deinen Widerruf per E-Mail an hello@human-architecture.info.' });

  const receivedAt = new Date().toISOString();
  const receiptId = crypto.randomUUID();
  const content = `Widerrufserklärung\nName: ${name}\nVertrag / Leistung: ${contract}\nE-Mail für Eingangsbestätigung: ${email}\nEingang (UTC): ${receivedAt}\n`;
  const contentHash = crypto.createHash('sha256').update(content).digest('hex');
  let query;
  try {
    query = neon(databaseUrl());
    await ensureReceiptLog(query);
    await query`INSERT INTO withdrawal_receipts (id, content_encrypted, content_hash, received_at) VALUES (${receiptId}::uuid, ${encrypt({ name, contract, email, receivedAt })}, ${contentHash}, ${receivedAt}::timestamptz)`;
  } catch (error) {
    console.error('Withdrawal receipt log unavailable', error);
    return res.status(503).json({ ok: false, error: 'Der Online-Versand konnte nicht sicher protokolliert werden. Bitte sende deinen Widerruf per E-Mail an hello@human-architecture.info.' });
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const owner = await resend.emails.send({ from: process.env.INTAKE_FROM_EMAIL || 'Human Architecture <intake@human-architecture.info>', to: ['hello@human-architecture.info'], replyTo: email, subject: `Widerrufserklärung eingegangen · ${receiptId}`, text: content });
    if (owner.error || !owner.data?.id) throw new Error('Owner delivery failed');
    await query`UPDATE withdrawal_receipts SET status='owner_notified', owner_message_id=${owner.data.id}, updated_at=now() WHERE id=${receiptId}::uuid`;
    const confirmation = await resend.emails.send({ from: process.env.INTAKE_FROM_EMAIL || 'Human Architecture <intake@human-architecture.info>', to: [email], replyTo: 'hello@human-architecture.info', subject: 'Eingangsbestätigung Ihrer Widerrufserklärung', text: `Wir bestätigen den Eingang Ihrer Widerrufserklärung. Dies ist keine Entscheidung über deren rechtliche Wirksamkeit.\n\n${content}` });
    if (confirmation.error || !confirmation.data?.id) {
      await query`UPDATE withdrawal_receipts SET status='acknowledgement_failed', updated_at=now() WHERE id=${receiptId}::uuid`;
      return res.status(202).json({ ok: true, acknowledged: false, receiptId, message: 'Ihre Erklärung wurde protokolliert und an uns übermittelt. Die automatische Eingangsbestätigung konnte nicht versandt werden; wir kümmern uns um eine manuelle Bestätigung.' });
    }
    await query`UPDATE withdrawal_receipts SET status='acknowledged', acknowledgement_message_id=${confirmation.data.id}, acknowledged_at=now(), updated_at=now() WHERE id=${receiptId}::uuid`;
    return res.status(200).json({ ok: true, acknowledged: true, receiptId, message: 'Ihre Widerrufserklärung wurde protokolliert und übermittelt. Eine Eingangsbestätigung wurde per E-Mail versandt.' });
  } catch (error) {
    console.error('Withdrawal submission failed', error);
    try { await query`UPDATE withdrawal_receipts SET status='delivery_failed', updated_at=now() WHERE id=${receiptId}::uuid`; } catch (updateError) { console.error('Withdrawal receipt status update failed', updateError); }
    return res.status(503).json({ ok: false, error: 'Der Online-Versand konnte nicht bestätigt werden. Bitte sende deinen Widerruf unmittelbar per E-Mail an hello@human-architecture.info.' });
  }
};
