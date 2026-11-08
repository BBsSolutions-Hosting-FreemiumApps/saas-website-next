import { Icon } from "@/components/ui/icon";
import { appUrl } from "@/config/site";

export function Cta() {
  return (
    <section id="availability" className="shell cta">
      <p className="eyebrow">{appUrl ? "Your next step" : "Product preview"}</p>
      <h2>
        {appUrl ? (
          <>
            Ready to <em>explore the application?</em>
          </>
        ) : (
          <>
            A better workday is <em>taking shape.</em>
          </>
        )}
      </h2>
      <p>
        {appUrl
          ? "Open the application to check availability and account options."
          : "Sign-up and payments are not available yet. For now, explore the examples and compare plans — no account or payment required."}
      </p>
      <a className="button light" href={appUrl || "#demo"}>
        {appUrl ? "Open application" : "Try the interactive demo"}
        <Icon name="arrow-right" />
      </a>
      <div className="cta-tiles" aria-hidden="true">
        <span>
          <Icon name="mail" />
        </span>
        <span>
          <Icon name="send" />
        </span>
        <span>
          <Icon name="chart" />
        </span>
      </div>
    </section>
  );
}
