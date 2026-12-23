"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./icon";
import { Checks } from "./ui";
import { HomeScreen } from "./phones";
import { brandCards } from "./content";

const tabs = [
  { label: "Mobile app", icon: "phone", card: 0 },
  { label: "Own domain", icon: "globe", card: 1 },
  { label: "Website plugin", icon: "plug", card: 2 },
];

function AppVisual() {
  return <HomeScreen notice />;
}

function DomainVisual() {
  return (
    <div className="bbrowser" aria-hidden="true">
      <div className="mock-bar">
        <i />
        <i />
        <i />
        <span>learn.yourinstitute.com</span>
      </div>
      <div className="bsite">
        <div className="bsite-nav">
          <span className="blogo">Y</span>
          <b>Your Institute</b>
          <span className="bsite-pill">Sign in</span>
        </div>
        <h4>Learn with Your Institute</h4>
        <p>Your courses, your classes, your brand.</p>
        <div className="p-btn">Browse courses</div>
        <div className="swatches">
          <span style={{ background: "#155e63" }} />
          <span style={{ background: "#d69b53" }} />
          <span style={{ background: "#dcebe5" }} />
          <small>Your colours</small>
        </div>
      </div>
    </div>
  );
}

function PluginVisual() {
  return (
    <div className="bbrowser" aria-hidden="true">
      <div className="mock-bar">
        <i />
        <i />
        <i />
        <span>yourwebsite.com/courses</span>
      </div>
      <div className="bsite">
        <div className="bsite-nav">
          <b>Your website</b>
          <span className="bsite-pill">Contact</span>
        </div>
        <div className="p-card plug">
          <b>Class 10 Maths</b>
          <small>Pay in full or in instalments</small>
          <div className="p-btn">Enrol now</div>
        </div>
        <small className="p-note">Students enrol without leaving your page</small>
      </div>
    </div>
  );
}

const visuals = [AppVisual, DomainVisual, PluginVisual];

// The tabs switch by themselves every 3 seconds. Hover to pause, or click a
// tab to choose.
export default function BrandTabs() {
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const root = useRef(null);
  const tablist = useRef(null);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.3,
    });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  // keep the active tab in view when the tab bar scrolls sideways (phones)
  useEffect(() => {
    const list = tablist.current;
    const btn = list?.children[active];
    if (list && btn && list.scrollWidth > list.clientWidth) {
      list.scrollTo({
        left: btn.offsetLeft - (list.clientWidth - btn.offsetWidth) / 2,
        behavior: "smooth",
      });
    }
  }, [active]);

  const playing = visible && !hold && !reduced;

  return (
    <div
      className={`brand-tabs${playing ? " playing" : ""}`}
      ref={root}
      onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setHold(true)}
      onMouseLeave={() => setHold(false)}
    >
      <div
        className="seg-tabs"
        role="tablist"
        aria-label="Brand options"
        ref={tablist}
      >
        {tabs.map((t, i) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            id={`bt-${i}`}
            aria-selected={i === active}
            aria-controls="brand-panel"
            onClick={() => setActive(i)}
          >
            <Icon name={t.icon} /> {t.label}
          </button>
        ))}
      </div>
      <div
        className="brand-panel stack-stage"
        id="brand-panel"
        role="tabpanel"
        aria-labelledby={`bt-${active}`}
      >
        {tabs.map((t, i) => {
          const [, title, text, bullets] = brandCards[t.card];
          const Visual = visuals[i];
          return (
            <div
              className={`bp stack-item${i === active ? " on" : ""}`}
              key={t.label}
              aria-hidden={i !== active}
              inert={i !== active}
            >
              <div className="bp-copy">
                <span className="step-badge static">{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
                <Checks items={bullets} />
              </div>
              <div className="brand-visual">
                <Visual />
              </div>
            </div>
          );
        })}
        <span
          key={`p${active}`}
          className="fx-progress"
          onAnimationEnd={() => setActive((v) => (v + 1) % tabs.length)}
        />
      </div>
    </div>
  );
}
