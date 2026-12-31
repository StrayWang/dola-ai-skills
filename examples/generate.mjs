/**
 * DolaCreator REST API Quickstart (Node.js 18+)
 * Usage: DOLACREATOR_API_KEY=sk_dola_xxx node examples/generate.mjs
 */

import crypto from 'node:crypto';

const BASE_URL = (process.env.DOLACREATOR_BASE_URL || 'https://dolacreator.com').replace(/\/+$/, '');
const API_KEY = process.env.DOLACREATOR_API_KEY;

if (!API_KEY) {
  console.error('Missing DOLACREATOR_API_KEY. Create one at https://dolacreator.com/studio/api-keys');
  process.exit(1);
}

const headers = {
  Authorization: `Bearer ${API_KEY}`,
  'Content-Type': 'application/json',
};

async function main() {
  // 1. Quote upfront credit cost
  const quoteRes = await fetch(`${BASE_URL}/api/generate/quote`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      mode: 0,
      modelId: 'nano-banana',
      resolutionOrDuration: '2K',
      inputCount: 0,
    }),
  });
  const quote = await quoteRes.json();
  console.log('Credit quote:', quote);

  // 2. Submit idempotent generation task
  const createRes = await fetch(`${BASE_URL}/api/generate/create`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      clientRequestId: `req_${crypto.randomUUID()}`,
      mode: 0,
      modelId: 'nano-banana',
      prompt: 'Minimalist frosted amber serum bottle on warm travertine stone, soft morning daylight, crisp edges, no text',
      aspectRatio: '1:1',
      resolutionOrDuration: '2K',
      referenceUrls: [],
    }),
  });
  const created = await createRes.json();
  if (!createRes.ok) {
    console.error('Create failed:', created);
    process.exit(1);
  }
  console.log('Submitted task:', created);

  // 3. Poll until completed or failed
  const messageId = created.messageId;
  for (let i = 0; i < 40; i++) {
    await new Promise((r) => setTimeout(r, 3000));
    const statusRes = await fetch(
      `${BASE_URL}/api/generate/status?messageId=${encodeURIComponent(messageId)}`,
      { headers }
    );
    const status = await statusRes.json();
    console.log(`Poll #${i + 1}:`, status.status);
    if (status.status === 'completed' || status.status === 'failed') {
      console.log('Final result:', JSON.stringify(status, null, 2));
      break;
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
