import { env } from "@/lib/env";

export type PlanId = "starter" | "pro" | "business" | "trial";
export type BillingMode = "subscription" | "one_time";

interface Plan {
  id: PlanId;
  name: string;
  /** Short marketing copy shown on the pricing card. */
  tagline: string;
  /** Quarterly (3-month) billing price in EUR. */
  priceEur: number;
  billing: BillingMode;
  /** Stripe price ID (set per environment). */
  priceEnvKey: keyof typeof env;
}

export const PLANS: Record<PlanId, Plan> = {
  starter: {
    id: "starter",
    name: "1 App",
    tagline: "Automate one workflow end to end.",
    priceEur: 54,
    billing: "subscription",
    priceEnvKey: "STRIPE_PRICE_STARTER_EUR",
  },
  pro: {
    id: "pro",
    name: "2 Apps",
    tagline: "Connect two workflows, twice the leverage.",
    priceEur: 99,
    billing: "subscription",
    priceEnvKey: "STRIPE_PRICE_PRO_EUR",
  },
  business: {
    id: "business",
    name: "3 Apps",
    tagline: "The full automation stack for your SMB.",
    priceEur: 123,
    billing: "subscription",
    priceEnvKey: "STRIPE_PRICE_BUSINESS_EUR",
  },
  trial: {
    id: "trial",
    name: "14-Day All-Access Pass",
    tagline: "Try every automation, one-time payment.",
    priceEur: 14,
    billing: "one_time",
    priceEnvKey: "STRIPE_PRICE_TRIAL_EUR",
  },
};

export function isPlanId(value: string): value is PlanId {
  return Object.prototype.hasOwnProperty.call(PLANS, value);
}

export function getStripePriceId(planId: PlanId): string | null {
  return (env[PLANS[planId].priceEnvKey] as string | undefined) ?? null;
}
