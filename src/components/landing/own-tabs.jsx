"use client";

import { useState } from "react";
import Icon from "./icon";
import { Checks } from "./ui";
import { ownershipExplained } from "./content";

const tabs = [
  ["key", "What you buy", "buy", "The complete platform, ready to run under your name."],
  ["users", "What you control", "control", "Day-to-day decisions stay with you."],
  ["receipt", "What may be separate", "separate", "Third-party and optional costs, listed up front."],
];

export default function OwnTabs() {
  const [active, setActive] = useState(0);

  return (
    <div className="own-tabs">
      <div className="seg-tabs" role="tablist" aria-label="What owning means">
        {tabs.map(([tabIcon, label], i) => (
          <button
            key={label}
            type="button"
            role="tab"
            id={`ot-${i}`}
            aria-selected={i === active}
            aria-controls="own-panel"
            onClick={() => setActive(i)}
          >
            <Icon name={tabIcon} /> {label}
          </button>
        ))}
      </div>
      <div
        className="own-panel stack-stage"
        id="own-panel"
        role="tabpanel"
        aria-labelledby={`ot-${active}`}
      >
        {tabs.map(([icon, label, key, note], i) => (
          <div
            className={`op stack-item${i === active ? " on" : ""}`}
            key={label}
            aria-hidden={i !== active}
            inert={i !== active}
          >
            <div className="own-panel-copy">
              <span className="box-icon">
                <Icon name={icon} />
              </span>
              <h3>{label}</h3>
              <p>{note}</p>
            </div>
            <div className="own-panel-list">
              <Checks items={ownershipExplained[key]} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
