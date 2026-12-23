"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Icon from "./icon";
import { Checks } from "./ui";
import { features as allFeatures } from "./content";

// the three newest features (AI chatbot, WhatsApp & Instagram, Zoom) come first
const features = [...allFeatures.slice(10), ...allFeatures.slice(0, 10)];

// One picture per feature, in the same order as `features` in content.js.
// Swap these files in public/assets/slides for real screenshots any time.
const shots = [
  "ai-chatbot",
  "instagram",
  "zoom-classes",
  "classes",
  "webinar",
  "one-to-one",
  "courses",
  "chat",
  "certificate",
  "batches",
  "payments",
  "international",
  "integrations",
];

// Vertical tabs for every feature. The picture and tab change on their own
// every 3 seconds; hover over the panel to pause, or click a tab to jump.
export default function FeatureExplorer() {
  const [selected, setSelected] = useState(0);
  const [hold, setHold] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const wrap = useRef(null);
  const tablist = useRef(null);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.25,
    });
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  // keep the active tab in view when the tab list scrolls sideways (phones)
  useEffect(() => {
    const list = tablist.current;
    const tab = list?.children[selected];
    if (list && tab && list.scrollWidth > list.clientWidth) {
      list.scrollTo({ left: tab.offsetLeft - 16, behavior: "smooth" });
    }
  }, [selected]);

  const playing = visible && !hold && !reduced;

  function onTabKey(event, i) {
    const target = {
      ArrowDown: i + 1,
      ArrowRight: i + 1,
      ArrowUp: i - 1,
      ArrowLeft: i - 1,
      Home: 0,
      End: features.length - 1,
    }[event.key];
    if (typeof target !== "number") return;
    event.preventDefault();
    const next = (target + features.length) % features.length;
    setSelected(next);
    tablist.current?.children[next]?.focus();
  }

  return (
    <div
      className={`feature-panel${playing ? " playing" : ""}`}
      ref={wrap}
      onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setHold(true)}
      onMouseLeave={() => setHold(false)}
    >
      <div
        ref={tablist}
        className="feature-tabs"
        role="tablist"
        aria-label="Platform features"
        aria-orientation="vertical"
      >
        {features.map(([tabIcon, label], i) => (
          <button
            key={label}
            id={`fx-tab-${i}`}
            role="tab"
            type="button"
            aria-controls="fx-panel"
            aria-selected={i === selected}
            tabIndex={i === selected ? 0 : -1}
            onClick={() => setSelected(i)}
            onKeyDown={(event) => onTabKey(event, i)}
          >
            <Icon name={tabIcon} />
            {label}
          </button>
        ))}
      </div>
      <div
        id="fx-panel"
        className="feature-content"
        role="tabpanel"
        tabIndex={0}
        aria-labelledby={`fx-tab-${selected}`}
      >
        <div className="fx-grid">
          <div className="stack-stage fx-copy">
            {features.map(([icon, title, promise, items], i) => (
              <div
                className={`stack-item${i === selected ? " on" : ""}`}
                key={title}
                aria-hidden={i !== selected}
                inert={i !== selected}
              >
                <div className="box-icon">
                  <Icon name={icon} />
                </div>
                <h3>{title}</h3>
                <p>{promise}</p>
                <Checks items={items} />
                <Link className="text-link" href="/contact">
                  See it in a demo <Icon name="arrow" />
                </Link>
              </div>
            ))}
          </div>

          <div className="fx-shot" aria-hidden="true">
            <div className="mock-bar">
              <i />
              <i />
              <i />
              <span>app.yourinstitute.com</span>
            </div>
            <div className="fx-shot-stage">
              {shots.map((name, n) => (
                <img
                  key={name + n}
                  src={`/assets/slides/${name}.svg`}
                  alt=""
                  className={n === selected ? "on" : undefined}
                  loading={n === 0 ? "eager" : "lazy"}
                  draggable="false"
                />
              ))}
            </div>
          </div>
        </div>
        <span
          key={selected}
          className="fx-progress"
          onAnimationEnd={() => setSelected((v) => (v + 1) % features.length)}
        />
      </div>
    </div>
  );
}
