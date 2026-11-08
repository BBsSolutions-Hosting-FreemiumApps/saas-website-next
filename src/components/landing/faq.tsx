import { Icon } from "@/components/ui/icon";
import { appUrl } from "@/config/site";
import { PLANS } from "@/lib/stripe/plans";

const faqs = [
  {
    q: "Can I use the automations today?",
    a: appUrl
      ? "Use Sign in to open the connected application. Check available integrations and plan details before purchasing."
      : "This website is a product preview. Registration and payments are not open on this page yet. The examples use illustrative data.",
  },
  {
    q: "Is the 14-day pass a monthly subscription?",
    a: `No. The €${PLANS.trial.priceEur} pass is listed as a one-time purchase. The other plans are billed quarterly. Access and cancellation terms need to be available before checkout opens.`,
  },
  {
    q: "Will email replies be sent automatically?",
    a: "The Email Replier workflow is designed around drafts that you review before sending. The examples on this website do not connect to your inbox or send email.",
  },
  {
    q: "Which integrations and usage limits are included?",
    a: "Gmail is the intended email integration. Supported forms, calendars, usage limits and setup support still need to be confirmed before launch.",
  },
  {
    q: "How is my information handled?",
    a: "This preview does not ask for inbox access or payment details. Before connecting an account, review the application’s privacy notice, requested permissions and service terms.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="shell section faq">
      <div className="section-heading">
        <p className="eyebrow">Before you get started</p>
        <h2>
          A few <em>useful answers.</em>
        </h2>
        <p>Clear expectations from the first click.</p>
      </div>
      <div className="faq-list">
        {faqs.map((item, i) => (
          <details key={item.q} open={i === 0}>
            <summary>
              {item.q}
              <span className="toggle" aria-hidden="true">
                <Icon name="plus" />
              </span>
            </summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
