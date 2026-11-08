import { Icon } from "@/components/ui/icon";
import { appUrl, checkoutUrl } from "@/config/site";
import { PLANS } from "@/lib/stripe/plans";

const tiers = [
  {
    id: "starter",
    apps: 1,
    blurb: "Choose the workflow you need most.",
  },
  {
    id: "pro",
    apps: 2,
    blurb: "Bring two everyday workflows together.",
  },
  {
    id: "business",
    apps: 3,
    blurb: "Email, lead follow-up and daily reporting.",
    note: "Full collection",
    featured: true,
  },
] as const;

const number = new Intl.NumberFormat("en", { maximumFractionDigits: 2 });
const words: Record<number, string> = { 2: "two", 3: "three" };

export function Pricing() {
  // Price of buying every app separately, used for the "saves" hint.
  const singleApp = PLANS.starter.priceEur;

  return (
    <section id="pricing" className="pricing-section">
      <div className="shell section">
        <div className="section-heading">
          <p className="eyebrow">Keep it simple</p>
          <h2>
            Choose what <em>works for you.</em>
          </h2>
          <p>
            One workflow or all three. Clear quarterly prices, with the monthly
            equivalent shown for easy comparison.
          </p>
        </div>
        <div className="price-grid">
          {tiers.map((tier) => {
            const p = PLANS[tier.id];
            const featured = "featured" in tier;
            const note = "note" in tier ? tier.note : "";
            const saving = singleApp * tier.apps - p.priceEur;
            return (
              <article
                className={"price-card" + (featured ? " featured" : "")}
                key={tier.id}
              >
                {featured && <span className="badge">Best value</span>}
                <div className="slots" aria-hidden="true">
                  {[1, 2, 3].map((n) => (
                    <i key={n} className={n <= tier.apps ? "on" : undefined} />
                  ))}
                </div>
                <h3 className="plan-name">
                  {p.name}
                  {note ? " · " + note : ""}
                </h3>
                <p className="price">
                  <span className="currency">€</span>
                  {p.priceEur}
                  <span className="per">/ quarter</span>
                </p>
                <p className="monthly">
                  Equivalent to €{number.format(p.priceEur / 3)} per month
                </p>
                <div className="saving-slot">
                  {saving > 0 && (
                    <p className="saving">
                      Saves €{number.format(saving)} vs. {words[tier.apps]} 1-App
                      plans
                    </p>
                  )}
                </div>
                <hr />
                <p className="desc">{tier.blurb}</p>
                <a
                  className={"button" + (featured ? " light" : "")}
                  href={checkoutUrl(tier.id)}
                >
                  {appUrl ? "Choose " + p.name : "Check availability"}
                  <Icon name="arrow-right" />
                </a>
              </article>
            );
          })}
        </div>
        <div className="trial">
          <span className="trial-icon" aria-hidden="true">
            <Icon name="calendar" />
          </span>
          <div className="trial-text">
            <p className="eyebrow">Prefer to explore first?</p>
            <h3>All three apps. 14 days. €{PLANS.trial.priceEur}.</h3>
            <p>A one-time pass, separate from the quarterly plans.</p>
          </div>
          <a className="button" href={checkoutUrl("trial")}>
            {appUrl ? "Start 14-day pass" : "View launch information"}
            <Icon name="arrow-right" />
          </a>
        </div>
        <p className="fine">
          All prices exclude VAT. Quarterly plans are billed every three months,
          not monthly.
        </p>
      </div>
    </section>
  );
}
