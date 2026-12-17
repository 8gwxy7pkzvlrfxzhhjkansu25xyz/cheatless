import { getAuth } from "@/lib/auth";
import { getStripe } from "@/lib/stripe";
import { SITE_URL } from "@/lib/config";
import { products } from "@/lib/products";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Starts a Stripe Checkout for the logged-in user and one product.
// Send { "productId": "..." }. Returns { url } to redirect to.
export async function POST(request) {
  const auth = getAuth();
  if (!auth) {
    return Response.json({ error: "Login is not set up yet." }, { status: 503 });
  }

  const session = await auth.api.getSession({ headers: request.headers });
  if (!session) {
    return Response.json({ error: "Please log in first." }, { status: 401 });
  }

  let body = {};
  try {
    body = await request.json();
  } catch {}

  const product = products.find((p) => p.id === body.productId);
  if (!product) {
    return Response.json({ error: "Unknown product." }, { status: 400 });
  }
  if (!product.available) {
    return Response.json({ error: "This product is not available yet." }, { status: 400 });
  }

  const stripe = getStripe();
  const price = process.env[product.priceEnv];
  if (!stripe || !price) {
    return Response.json({ error: "Payments are not set up yet." }, { status: 503 });
  }

  try {
    const checkout = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [{ price, quantity: 1 }],
      customer_email: session.user.email,
      client_reference_id: session.user.id,
      metadaa: { product_id: product.id },\n      success_url: `${process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin}/account?paid=1`,\n      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin}/shop`,\n    });\n\n    return Response.json({ url: checkout.url });\n  } catch {\n    return Response.json({ error: "Could not create checkout session." }, { status: 500 });\n  }\n}\n