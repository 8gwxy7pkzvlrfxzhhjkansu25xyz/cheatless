import { getStripe } from "@/lib/stripe";
import { getPool } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Stripe calls this after a payment. We check Stripe's signature, then record the purchase.
export async function POST(request) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const pool = getPool();
  if (!stripe || !secret || !pool) {
    return Response.json({ error: "Payments are not set up yet." }, { status: 503 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return Response.json({ error: "Missing signature." }, { status: 400 });
  }

  const body = await request.text();

  let event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, secret);
  } catch {
    return Response.json({ error: "Bad signature." }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    if (session.payment_status === "paid") {
      await pool.query(
        `insert into purchases (stripe_session_id, user_id, email, amount_total, currency)
         values ($1, $2, $3, $4, $5)
         on conflict (stripe_session_id) do nothing`,
        [
          session.id,
          session.client_reference_id,
          session.customer_details?.email ?? session.customer_email ?? null,
          session.amount_total,
          session.currency,
        ]
      );
    }
  }

  return Response.json({ received: true });
}
