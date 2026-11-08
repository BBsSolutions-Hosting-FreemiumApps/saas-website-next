export default function BillingSuccessPage() {
  // Stub: verify the Checkout Session (or rely on Stripe webhook) later.
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 text-center">
      <h1 className="text-2xl font-semibold">Payment received</h1>
      <p className="mt-2 text-neutral-500">
        Your subscription is being activated. You can close this page.
      </p>
    </div>
  );
}
