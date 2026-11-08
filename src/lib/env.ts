/**
 * Thin typed accessor for env vars. Keeps `.env.example` as source of truth.
 * Replace with @t3-oss/env-nextauth later if stricter validation is needed.
 */
export const env = {
  DATABASE_URL: process.env.DATABASE_URL!,
  AUTH_SECRET: process.env.AUTH_SECRET,
  AUTH_URL: process.env.AUTH_URL ?? process.env.NEXTAUTH_URL,
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID ?? process.env.AUTH_GOOGLE_ID,
  GOOGLE_CLIENT_SECRET:
    process.env.GOOGLE_CLIENT_SECRET ?? process.env.AUTH_GOOGLE_SECRET,
  STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
  STRIPE_PRICE_STARTER_EUR: process.env.STRIPE_PRICE_STARTER_EUR,
  STRIPE_PRICE_PRO_EUR: process.env.STRIPE_PRICE_PRO_EUR,
  STRIPE_PRICE_BUSINESS_EUR: process.env.STRIPE_PRICE_BUSINESS_EUR,
  STRIPE_PRICE_TRIAL_EUR: process.env.STRIPE_PRICE_TRIAL_EUR,
} as const;
