import { auth } from "@/lib/auth";
import { getStripeClient } from "@/lib/stripe/client";
import { PLANS, getStripePriceId, isPlanId } from "@/lib/stripe/plans";

/**
 * Resolves a plan to a Stripe Checkout URL. Stub: refine success/cancel URLs,
 * customer reuse, metadata, and trial behavior when wiring real billing.
 */
async function createCheckoutUrl(origin: string, planId: string) {
  if (!isPlanId(planId)) {
    return {
      error: "Unknown plan",
      allowedPlans: Object.keys(PLANS),
      status: 400 as const,
    };
  }

  const plan = PLANS[planId];
  const priceId = getStripePriceId(planId);
  if (!priceId) {
    return {
      error: `Missing Stripe price ID for plan "${planId}"`,
      status: 500 as const,
    };
  }

  const stripe = getStripeClient();
  const checkoutSession = await stripe.checkout.sessions.create({
    mode: plan.billing === "one_time" ? "payment" : "subscription",
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${origin}/billing/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/#pricing`,
    metadata: { planId },
  });

  return { url: checkoutSession.url as string };
}

/** Link-style checkout, e.g. "Start 14-Day Trial" → /api/checkout?plan=trial */
export async function GET(req: Request) {
  const { origin, searchParams } = new URL(req.url);

  const session = await auth();
  if (!session?.user) {
    const signInUrl = new URL("/api/auth/signin/google", origin);
    signInUrl.searchParams.set("callbackUrl", req.url);
    return Response.redirect(signInUrl, 302);
  }

  const result = await createCheckoutUrl(origin, searchParams.get("plan") ?? "");
  if ("error" in result) {
    return Response.json(result, { status: result.status });
  }
  return Response.redirect(result.url, 303);
}

/** JSON checkout for programmatic use: POST { "planId": "pro" } */
export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  let planId: string;
  try {
    ({ planId } = await req.json());
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const result = await createCheckoutUrl(new URL(req.url).origin, planId);
  if ("error" in result) {
    return Response.json(result, { status: result.status });
  }
  return Response.json({ url: result.url });
}
