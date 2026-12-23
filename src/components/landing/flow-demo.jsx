"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./icon";

const steps = [
  [
    "inbox",
    "An enquiry comes in",
    "A student or parent fills in your form or sends a message. It lands in your lead manager.",
  ],
  [
    "message",
    "A welcome message goes out",
    "Coachfyx replies on a connected channel and sets a follow-up reminder for your team.",
  ],
  [
    "card",
    "They book a demo and pay",
    "Share a payment link for full fees or an instalment plan.",
  ],
  [
    "book",
    "They start learning",
    "A receipt is sent and the student gets access to the right course.",
  ],
];

export default function FlowDemo() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const root = useRef(null);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.35 },
    );
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  const playing = visible && !paused && !reduced;

  return (
    <div className={`flow${playing ? " playing" : ""}`} ref={root}>
      <div className="flow-side">
        <div className="flow-steps">
          {steps.map(([icon, title, text], i) => (
            <button
              key={title}
              type="button"
              className={`flow-step${i === active ? " active" : ""}`}
              aria-current={i === active ? "step" : undefined}
              onClick={() => setActive(i)}
            >
              <span className="flow-num">
                <Icon name={icon} />
              </span>
              <span>
                <strong>{title}</strong>
                <small>{text}</small>
              </span>
              {i === active && (
                <span
                  className="bar"
                  onAnimationEnd={(e) => {
                    if (e.target === e.currentTarget)
                      setActive((n) => (n + 1) % steps.length);
                  }}
                />
              )}
            </button>
          ))}
        </div>
        {!reduced && (
          <button
            type="button"
            className="pause"
            aria-pressed={paused}
            onClick={() => setPaused(!paused)}
          >
            {paused ? "Play animation" : "Pause animation"}
          </button>
        )}
      </div>

      <div className="stage" aria-live="off">
        <div className={`panel${active === 0 ? " on" : ""}`} aria-hidden={active !== 0}>
          <div className="ui-card">
            <div className="ui-head">
              <span className="avatar">PS</span>
              <div>
                <strong>Priya Sharma</strong>
                <small>Class 10 Maths batch</small>
              </div>
              <span className="tag blue">New lead</span>
            </div>
            <div className="ui-rows">
              <div>
                <small>Source</small>
                <b>Website enquiry</b>
              </div>
              <div>
                <small>Owner</small>
                <b>Admissions team</b>
              </div>
              <div>
                <small>Status</small>
                <b>To contact</b>
              </div>
            </div>
          </div>
          <div className="ui-card mini">
            <Icon name="bell" /> Follow-up reminder set for tomorrow, 10:00
          </div>
        </div>

        <div className={`panel${active === 1 ? " on" : ""}`} aria-hidden={active !== 1}>
          <div className="ui-card chat">
            <div className="bubble out">
              Hi Priya! Thanks for your interest in our Class 10 Maths batch.
              Would you like to join a free demo class this Saturday?
            </div>
            <div className="bubble in">Yes please! 🙌</div>
            <div className="bubble out">Booked! We’ll remind you before it starts.</div>
          </div>
          <div className="ui-card mini">
            <Icon name="calendar" /> Demo class booked · Reminder scheduled
          </div>
        </div>

        <div className={`panel${active === 2 ? " on" : ""}`} aria-hidden={active !== 2}>
          <div className="ui-card">
            <div className="ui-head">
              <span className="box-icon sm">
                <Icon name="card" />
              </span>
              <div>
                <strong>Class 10 Maths · Batch A</strong>
                <small>Payment link</small>
              </div>
              <span className="tag purple">Sent</span>
            </div>
            <div className="ui-rows">
              <div>
                <small>Course fee</small>
                <b>₹18,000</b>
              </div>
              <div>
                <small>Plan</small>
                <b>3 instalments</b>
              </div>
              <div>
                <small>Each</small>
                <b>₹6,000</b>
              </div>
            </div>
            <div className="fake-btn">Pay securely</div>
          </div>
        </div>

        <div className={`panel${active === 3 ? " on" : ""}`} aria-hidden={active !== 3}>
          <div className="ui-card success">
            <span className="tick">
              <Icon name="check" />
            </span>
            <strong>Payment received</strong>
            <small>Invoice and receipt sent automatically</small>
          </div>
          <div className="ui-card mini">
            <Icon name="book" /> Access unlocked: Class 10 Maths · Batch A
          </div>
        </div>
        <p className="stage-note">Illustrative example</p>
      </div>
    </div>
  );
}
