import { Icon, type IconName } from "@/components/ui/icon";

const steps: {
  icon: IconName;
  title: string;
  copy: string;
  status: string;
  tone: "draft" | "next" | "time";
}[] = [
  {
    icon: "mail",
    title: "A reply, ready to review",
    copy: "Email draft · You stay in control",
    status: "Draft",
    tone: "draft",
  },
  {
    icon: "send",
    title: "A lead, followed up",
    copy: "Next step · A meeting invitation",
    status: "Next up",
    tone: "next",
  },
  {
    icon: "chart",
    title: "Your day, in one place",
    copy: "Daily report · The useful details",
    status: "17:00",
    tone: "time",
  },
];

const assurances = [
  "You review every draft",
  "Clear quarterly prices",
  "Three focused workflows",
];

export function Hero() {
  return (
    <div className="hero-wrap">
      <section className="shell hero">
        <div className="hero-copy">
          <p className="eyebrow chip">
            <span className="dot" /> A little less busywork
          </p>
          <h1>
            Your back office.
            <br />
            <em>Room to breathe.</em>
          </h1>
          <p className="intro">
            Reply to customers. Follow up on leads. See how your day went. Three
            automations designed to take repetitive work off your plate.
          </p>
          <div className="actions">
            <a className="button" href="#demo">
              Try it for yourself
              <Icon name="arrow-down" />
            </a>
            <a className="text-link" href="#pricing">
              Explore pricing
              <Icon name="arrow-right" />
            </a>
          </div>
          <ul className="assurances">
            {assurances.map((item) => (
              <li key={item}>
                <Icon name="check" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="hero-visual"
          role="group"
          aria-label="Illustrative daily overview"
        >
          <div className="day-card">
            <div className="card-top">
              <span>Your workday, simplified</span>
              <span className="tag">Example</span>
            </div>
            <p className="card-title">
              Small tasks.
              <br />
              <em>Taken care of.</em>
            </p>
            <ol className="timeline">
              {steps.map((step) => (
                <li key={step.title}>
                  <span className="step-icon">
                    <Icon name={step.icon} />
                  </span>
                  <div className="step-text">
                    <strong>{step.title}</strong>
                    <p>{step.copy}</p>
                  </div>
                  <span className={"status " + step.tone}>{step.status}</span>
                </li>
              ))}
            </ol>
            <div className="card-bottom">
              <span className="dot" /> More time for the work that matters.
            </div>
          </div>
          <div className="float-chip a" aria-hidden="true">
            <Icon name="check" /> 8 drafts prepared
          </div>
          <div className="float-chip b" aria-hidden="true">
            <Icon name="send" /> 3 leads followed up
          </div>
        </div>
      </section>
    </div>
  );
}
