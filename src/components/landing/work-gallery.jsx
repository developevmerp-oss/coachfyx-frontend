"use client";

import { useState } from "react";
import Icon from "./icon";
import FeatureVisual from "./feature-visual";
import { HomeScreen } from "./phones";

// Filter chips + a gallery that re-flows when you pick a category. Each card
// has a soft spotlight that follows the pointer.
export default function WorkGallery({ cards, filters: workFilters }) {
  const labels = Object.fromEntries(workFilters);
  const [active, setActive] = useState("all");
  const shown = cards.filter((c) => active === "all" || c.cats.includes(active));

  // each card fades up the first time it scrolls into view
  const seen = (el) => {
    if (!el || el.hasAttribute("data-in")) return;
    if (!("IntersectionObserver" in window)) {
      el.setAttribute("data-in", "");
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.setAttribute("data-in", "");
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
  };

  const spot = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
  };

  return (
    <div className="wk">
      <div className="wk-filters" role="group" aria-label="Filter the work">
        {workFilters.map(([key, label]) => (
          <button
            key={key}
            type="button"
            className={active === key ? "on" : undefined}
            aria-pressed={active === key}
            onClick={() => setActive(key)}
          >
            {label}
            <em>
              {key === "all"
                ? cards.length
                : cards.filter((c) => c.cats.includes(key)).length}
            </em>
          </button>
        ))}
      </div>

      <div className="wk-grid">
        {shown.map((c, i) => (
          <a
            key={`${c.id}-${active}`}
            href={`#p-${c.id}`}
            ref={seen}
            className={`wk-card ${c.tone}${c.wide ? " wide" : ""}`}
            style={{ "--i": i }}
            onPointerMove={spot}
          >
            <div className="wk-vis">
              {c.image ? (
                <img
                  src={c.image}
                  alt={c.imageAlt}
                  width="800"
                  height="600"
                  loading="lazy"
                />
              ) : c.visual === "phone" ? (
                <div className="wk-phone">
                  <HomeScreen notice />
                </div>
              ) : (
                <div className="wk-mock">
                  <FeatureVisual kind={c.visual} />
                </div>
              )}
            </div>
            <div className="wk-info">
              <div className="wk-tags">
                <b>{c.kind}</b>
                {c.cats.slice(0, 2).map((k) => (
                  <span key={k}>{labels[k]}</span>
                ))}
              </div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <span className="wk-go">
                {c.image ? "Open the project" : "See how it works"}
                <i>
                  <Icon name="arrow" />
                </i>
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
