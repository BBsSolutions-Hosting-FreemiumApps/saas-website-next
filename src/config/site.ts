export const siteConfig = {
  name: "BBS Solutions",
  description:
    "Less admin. More time for customers. Explore email replies, lead follow-up and daily reporting.",
};
export const appUrl = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") ?? "";
export const checkoutUrl = (plan: string) =>
  appUrl
    ? `${appUrl}/api/checkout?plan=${encodeURIComponent(plan)}`
    : "#availability";
