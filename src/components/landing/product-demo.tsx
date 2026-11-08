"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/icon";

const scenarios = [
  {
    label: "A new project",
    sender: "Alex Morgan",
    subject: "A fresh website for our studio",
    message:
      "Hi! We're opening a design studio and need a new website. Could you tell me how to get started? We'd love to launch next month.",
    reply:
      "Hi Alex,\n\nThanks for getting in touch — congratulations on the new studio! I'd love to hear more about the website you have in mind.\n\nCould you share the pages you need and your preferred launch date? We can then arrange a short introductory call to discuss the scope.\n\nBest wishes,\nThe team",
  },
  {
    label: "A customer question",
    sender: "Sam Taylor",
    subject: "Can we move our meeting?",
    message:
      "Hello, something has come up on Tuesday. Could we move our introductory call to later in the week? Thursday afternoon would be ideal.",
    reply:
      "Hi Sam,\n\nThanks for letting us know. Let's find another time for our introductory call.\n\nThursday afternoon sounds like a good starting point. I'll check availability and send you a confirmed time.\n\nBest wishes,\nThe team",
  },
];
const workflows = [
  {
    id: "email",
    title: "Email replies",
    copy: "From blank page to reviewed draft",
    icon: "mail",
  },
  {
    id: "leads",
    title: "Lead follow-up",
    copy: "Give every enquiry a next step",
    icon: "send",
  },
  {
    id: "report",
    title: "Daily overview",
    copy: "Know what needs your attention",
    icon: "chart",
  },
] as const;
type Workflow = (typeof workflows)[number]["id"];

export function ProductDemo() {
  const [workflow, setWorkflow] = useState<Workflow>("email");
  const [scenario, setScenario] = useState(0);
  const [draft, setDraft] = useState("");
  const [prepared, setPrepared] = useState(false);
  const [approved, setApproved] = useState(false);
  const [scheduled, setScheduled] = useState(false);
  const current = scenarios[scenario];
  function reset() {
    setPrepared(false);
    setDraft("");
    setApproved(false);
    setScheduled(false);
  }
  return (
    <section id="demo" className="demo-section">
      <div className="shell">
        <div className="demo-heading">
          <div>
            <p className="eyebrow">Less explaining. More experiencing.</p>
            <h2>
              Meet your next
              <br />
              <em>working day.</em>
            </h2>
          </div>
          <p>
            Take a small task from start to finish. Try the examples below — no
            sign-up, inbox access or payment needed.
          </p>
        </div>
        <div className="demo-workspace">
          <aside className="demo-sidebar">
            <div className="demo-brand">
              <span className="dot" /> Your workspace <span>DEMO</span>
            </div>
            <div className="workflow-switch" aria-label="Choose a workflow">
              {workflows.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  aria-pressed={workflow === item.id}
                  onClick={() => {
                    setWorkflow(item.id);
                    reset();
                  }}
                >
                  <Icon name={item.icon} />
                  <span>
                    <strong>{item.title}</strong>
                    <small>{item.copy}</small>
                  </span>
                  <span aria-hidden="true">↗</span>
                </button>
              ))}
            </div>
            <p className="demo-note">
              <Icon name="check" /> Sample data only.
              <br />
              Nothing leaves this page.
            </p>
          </aside>
          <div className="demo-main">
            <div className="demo-toolbar">
              <span>
                {workflow === "email"
                  ? "01 / Reply with confidence"
                  : workflow === "leads"
                    ? "02 / Keep the momentum"
                    : "03 / Finish with clarity"}
              </span>
              <button type="button" className="demo-reset" onClick={reset}>
                Reset example ↺
              </button>
            </div>
            {workflow === "email" && (
              <div className="email-demo">
                <div
                  className="demo-scenarios"
                  aria-label="Choose an example email"
                >
                  {scenarios.map((item, index) => (
                    <button
                      type="button"
                      key={item.label}
                      aria-pressed={scenario === index}
                      onClick={() => {
                        setScenario(index);
                        reset();
                      }}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <div className="demo-columns">
                  <article className="message-card">
                    <p className="demo-label">Incoming email</p>
                    <div className="sender">
                      <span className="avatar">
                        {current.sender
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                      <div>
                        <strong>{current.sender}</strong>
                        <small>Sample customer · 09:14</small>
                      </div>
                    </div>
                    <h3>{current.subject}</h3>
                    <p>{current.message}</p>
                    <div className="message-tag">
                      <span className="dot" /> Ready for a thoughtful reply
                    </div>
                  </article>
                  <div className="draft-card">
                    <div className="draft-heading">
                      <p className="demo-label">Your reply</p>
                      <span className="tag">
                        {approved
                          ? "Approved in demo"
                          : draft
                            ? "Your review"
                            : "Ready when you are"}
                      </span>
                    </div>
                    {!prepared ? (
                      <div className="draft-empty">
                        <Icon name="mail" />
                        <h3>A head start, not a handover.</h3>
                        <p>
                          Open a sample draft, make it yours, then try the
                          approval step.
                        </p>
                        <button
                          type="button"
                          className="button"
                          onClick={() => {
                            setDraft(current.reply);
                            setPrepared(true);
                          }}
                        >
                          Prepare sample draft <Icon name="arrow-right" />
                        </button>
                        <small>
                          Prewritten example · no live AI connection
                        </small>
                      </div>
                    ) : (
                      <>
                        <label className="sr-only" htmlFor="demo-reply">
                          Edit your sample reply
                        </label>
                        <textarea
                          id="demo-reply"
                          value={draft}
                          readOnly={approved}
                          onChange={(e) => setDraft(e.target.value)}
                          rows={10}
                        />
                        <div className="draft-actions">
                          {approved ? (
                            <button
                              className="button"
                              type="button"
                              onClick={() => setApproved(false)}
                            >
                              Keep editing
                            </button>
                          ) : (
                            <button
                              className="button"
                              type="button"
                              onClick={() => setApproved(true)}
                            >
                              Approve in demo <Icon name="check" />
                            </button>
                          )}
                          <span>
                            {approved
                              ? "Not sent. This is a simulation."
                              : "You decide when it’s ready."}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}
            {workflow === "leads" && (
              <div className="lead-demo">
                <article className="message-card">
                  <p className="demo-label">New enquiry / example</p>
                  <div className="sender">
                    <span className="avatar">AM</span>
                    <div>
                      <strong>Alex Morgan</strong>
                      <small>Studio website · New lead</small>
                    </div>
                  </div>
                  <h3>A promising conversation.</h3>
                  <p>
                    “We’re opening a studio and would love to launch next
                    month.”
                  </p>
                  <dl className="lead-facts">
                    <div>
                      <dt>Interest</dt>
                      <dd>Website design</dd>
                    </div>
                    <div>
                      <dt>Timeline</dt>
                      <dd>Next month</dd>
                    </div>
                    <div>
                      <dt>Next step</dt>
                      <dd>Introductory call</dd>
                    </div>
                  </dl>
                </article>
                <article className="draft-card">
                  <p className="demo-label">Suggested follow-up</p>
                  <h3>Make the next step easy.</h3>
                  <p>
                    Review the enquiry, confirm the scope and offer a short
                    call.
                  </p>
                  <ol className="followup-steps">
                    <li>
                      <Icon name="check" /> Capture the enquiry
                    </li>
                    <li>
                      <Icon name="check" /> Identify the project and timeline
                    </li>
                    <li>
                      <Icon name="calendar" /> Offer a meeting invitation
                    </li>
                  </ol>
                  <button
                    type="button"
                    className="button"
                    disabled={scheduled}
                    onClick={() => setScheduled(true)}
                  >
                    {scheduled
                      ? "Invitation prepared"
                      : "Try preparing an invitation"}
                    <Icon name="arrow-right" />
                  </button>
                  <p className="demo-feedback" role="status">
                    {scheduled
                      ? "Example invitation ready: a 20-minute introductory call. No calendar was connected and no invitation was sent."
                      : "Explore the next step without connecting a calendar."}
                  </p>
                </article>
              </div>
            )}
            {workflow === "report" && (
              <div className="report-demo">
                <div className="report-top">
                  <div>
                    <p className="demo-label">Your daily brief / sample data</p>
                    <h3>A little clarity at 17:00.</h3>
                  </div>
                  <span className="tag">Example report</span>
                </div>
                <div className="report-metrics">
                  {[
                    ["8", "Drafts prepared"],
                    ["3", "Leads followed up"],
                    ["2", "Need your review"],
                  ].map(([value, label]) => (
                    <div key={label}>
                      <strong>{value}</strong>
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
                <div className="report-attention">
                  <div>
                    <Icon name="mail" />
                    <span>
                      <strong>Two drafts need a final look.</strong>
                      <small>Review the tone and details before sending.</small>
                    </span>
                    <button
                      className="text-link"
                      type="button"
                      onClick={() => {
                        setWorkflow("email");
                        reset();
                      }}
                    >
                      Try reviewing →
                    </button>
                  </div>
                  <div>
                    <Icon name="calendar" />
                    <span>
                      <strong>One meeting to confirm.</strong>
                      <small>A new lead is ready for a conversation.</small>
                    </span>
                    <button
                      className="text-link"
                      type="button"
                      onClick={() => {
                        setWorkflow("leads");
                        reset();
                      }}
                    >
                      See next step →
                    </button>
                  </div>
                </div>
                <p className="demo-note">
                  Illustrative activity, not live customer results.
                </p>
              </div>
            )}
            <p className="sr-only" aria-live="polite">
              {approved
                ? "Sample reply approved. No email was sent."
                : draft
                  ? "Sample draft ready to edit."
                  : ""}
            </p>
          </div>
        </div>
        <div className="demo-footnote">
          <span>
            <Icon name="check" /> You stay in control
          </span>
          <span>
            <Icon name="check" /> No account required
          </span>
          <span>
            <Icon name="check" /> No real messages sent
          </span>
        </div>
      </div>
    </section>
  );
}
