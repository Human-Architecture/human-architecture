const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const Module = require('node:module');

const calls = [];
const sent = [];
const original = Module._load;
Module._load = function (request, ...args) {
  if (request === 'resend') return { Resend: class { emails = { send: async (message) => { sent.push(message); return { data: { id: `message-${sent.length}` }, error: null }; } }; } };
  if (request === '@neondatabase/serverless') return { neon: () => async (strings, ...values) => { calls.push({ sql: strings.raw.join('?'), values }); return []; } };
  return original.call(this, request, ...args);
};
const handler = require('../api/withdrawal');
Module._load = original;

const response = () => ({ code: 200, headers: {}, setHeader(key, value) { this.headers[key] = value; return this; }, status(code) { this.code = code; return this; }, json(body) { this.body = body; return this; } });
const request = (body) => ({ method: 'POST', headers: { origin: 'https://www.human-architecture.info', 'content-type': 'application/json', 'content-length': String(JSON.stringify(body).length) }, body });
const valid = { name: 'Test Person', contract: 'Testangebot vom 01.12.2026', email: 'test@example.org', website: '' };

(async () => {
  delete process.env.RESEND_API_KEY;
  delete process.env.HA_POSTGRES_URL;
  let res = response();
  await handler(request(valid), res);
  assert.equal(res.code, 503);

  process.env.RESEND_API_KEY = 'test-key';
  process.env.HA_POSTGRES_URL = 'postgres://test';
  process.env.WITHDRAWAL_LOG_ENCRYPTION_KEY = crypto.randomBytes(32).toString('base64');
  res = response();
  await handler(request(valid), res);
  assert.equal(res.code, 200);
  assert.equal(res.body.ok, true);
  assert.equal(res.body.acknowledged, true);
  assert.equal(sent.length, 2);
  assert.ok(calls.some((call) => call.sql.includes('INSERT INTO withdrawal_receipts')));
  assert.ok(calls.some((call) => call.sql.includes("status='acknowledged'")));
  console.log('Withdrawal receipt logging and acknowledgement tests passed.');
})().catch((error) => { console.error(error); process.exitCode = 1; });
