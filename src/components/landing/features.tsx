import { Icon, type IconName } from "@/components/ui/icon";

const features: {
  n: string;
  icon: IconName;
  label: string;
  title: string;
  copy: string;
  example: string;
  caption: string;
  flow: string;
}[] = [
  {
    n: "01",
    icon: "mail",
    label: "Email Replier",
    title: "An inbox with a head start.",
    copy: "Start with an AI-written draft instead of a blank reply. Review the wording before anything is sent.",
    example:
      "Thanks for your enquiry, Alex. I’d be happy to discuss the project. Would Tuesday afternoon work for a quick call?",
    caption: "Example reply · awaiting your review",
    flow: "Incoming email → Draft reply → Your review",
  },
  {
    n: "02",
    icon: "send",
    label: "Lead Follow-up",
    title: "Keep the conversation going.",
    copy: "Give new enquiries a clear next step, from the first response to a meeting invitation.",
    example:
      "New enquiry: website redesign. Next step: ask about the project timeline and offer an introductory call.",
    caption: "Example lead · suggested next step",
    flow: "New enquiry → Follow-up → Meeting invitation",
  },
  {
    n: "03",
    icon: "chart",
    label: "Daily Operations Reporter",
    title: "Close the day with clarity.",
    copy: "Bring activity and outstanding tasks into one concise report, so you know what needs your attention.",
    example:
      "Today: 8 reply drafts prepared, 3 leads followed up. Needs attention: review 2 drafts and confirm tomorrow’s meeting.",
    caption: "Illustrative report · sample data",
    flow: "Daily activity → Summary → Your next actions",
  },
];

export function Features() {
  return (
    <section id="features" className="section shell">
      <div className="section-heading">
        <p className="eyebrow">Built around your day</p>
        <h2>
          Three workflows.
          <br />
          <em>Fewer loose ends.</em>
        </h2>
        <p>
          Explore what each automation is designed to do, with a sample of the
          output you can expect.
        </p>
      </div>
      <div id="examples" className="feature-grid">
        {features.map((f) => (
          <article className="feature-card" key={f.n}>
            <div className="feature-top">
              <span className="feature-icon">
                <Icon name={f.icon} />
              </span>
              <span className="feature-number" aria-hidden="true">
                {f.n}
              </span>
            </div>
            <p className="feature-label">{f.label}</p>
            <h3>{f.title}</h3>
            <p className="feature-copy">{f.copy}</p>
            <figure className="sample">
              <blockquote>
                <p>{f.example}</p>
              </blockquote>
              <figcaption>{f.caption}</figcaption>
            </figure>
            <ol className="flow" aria-label="Workflow steps">
              {f.flow.split(" → ").map((step) => (
                <li key={step}>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>
      <p className="fine">
        Examples illustrate the intended workflows; they are not live customer
        activity.
      </p>
    </section>
  );
}
