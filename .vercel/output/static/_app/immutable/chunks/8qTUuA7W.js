const e=`---
title: Webhooks
module: 11
order: 5
concepts:
  - POST /api/webhooks/stripe
  - Signature verification
  - checkout.session.completed, customer.subscription.*
  - Idempotency
---

## Key Concepts

- **Webhook** — Stripe POSTs to our URL when events occur
- **Verify signature** — Prevents fake events
- **Idempotency** — Process same event twice safely (check if purchase exists)
- **Stripe CLI** — stripe listen for local testing

## Teaching

Stripe signs each webhook with your \`STRIPE_WEBHOOK_SECRET\`. We verify the signature with \`stripe.webhooks.constructEvent(rawBody, signature, secret)\`. If verification fails, reject the request. Always use the raw body (string), not the parsed JSON, for verification.

## Step 1: Webhook Handler

Create \`src/routes/api/webhooks/stripe/+server.ts\`:

\`\`\`typescript
import Stripe from 'stripe';
import { env } from '$env/dynamic/private';
import { createServerClient } from '$lib/server/supabase';

const stripe = new Stripe(env.STRIPE_SECRET_KEY!);
const webhookSecret = env.STRIPE_WEBHOOK_SECRET!;

export async function POST({ request }) {
  const signature = request.headers.get('stripe-signature');
  if (!signature) return new Response('Missing signature', { status: 400 });

  const rawBody = await request.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (err) {
    console.error('Webhook signature verification failed:', err);
    return new Response('Invalid signature', { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    const userId = session.metadata?.userId;
    const indicatorId = session.metadata?.indicatorId;
    if (userId && indicatorId) {
      const supabase = createServerClient();
      await supabase.from('purchases').upsert({
        user_id: userId,
        indicator_id: indicatorId,
        stripe_session_id: session.id,
      }, { onConflict: 'stripe_session_id' });
    }
  }

  return new Response(JSON.stringify({ received: true }), {
    headers: { 'Content-Type': 'application/json' },
  });
}
\`\`\`

## Step 2: Local Testing

\`\`\`bash
stripe listen --forward-to localhost:5173/api/webhooks/stripe
\`\`\`

Use the webhook signing secret that the CLI outputs in your \`.env\` as \`STRIPE_WEBHOOK_SECRET\`.

## Expected Output

- Stripe sends event → handler receives it, verifies, processes
- Invalid signature → 400 response
- Idempotency: \`upsert\` with \`onConflict\` avoids duplicate purchases if Stripe retries

## Git Checkpoint

\`\`\`bash
git add .
git commit -m "Add Stripe webhook handler"
\`\`\`
`;export{e as default};
