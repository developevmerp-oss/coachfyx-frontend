"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Icon from "./icon";
import FeatureVisual from "./feature-visual";
import { HomeScreen } from "./phones";
import { Shot } from "./portfolio";
import { Checks } from "./ui";

// Project details open in a side sheet on the same page. The address ends in
// #p-<id>, so the browser Back button closes it and the link can be shared.
// Arrow keys move to the next / previous item, Escape closes.
export default function ProjectSheet({ items }) {
  const [openId, setOpenId] = useState(null);
  const [closing, setClosing] = useState(false);
  const closeBtn = useRef(null);
  const body = useRef(null);
  const lastFocus = useRef(null);

  // open whatever the address says
  useEffect(() => {
    const read = () => {
      const m = window.location.hash.match(/^#p-(.+)$/);
      const hit = m && items.find((i) => i.id === m[1]);
      setClosing(false);
      setOpenId(hit ? hit.id : null);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [items]);

  const close = useCallback(() => {
    setClosing(true);
    window.setTimeout(() => {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
      setOpenId(null);
      setClosing(false);
    }, 260);
  }, []);

  const index = items.findIndex((i) => i.id === openId);
  const go = useCallback(
    (step) => {
      const next = items[(index + step + items.length) % items.length];
      window.location.hash = `p-${next.id}`;
    },
    [index, items],
  );

  // scroll lock, focus, keyboard
  useEffect(() => {
    if (!openId) return;
    lastFocus.current = document.activeElement;
    document.documentElement.classList.add("sheet-open");
    closeBtn.current?.focus({ preventScroll: true });
    const onKey = (event) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("sheet-open");
      document.removeEventListener("keydown", onKey);
      lastFocus.current?.focus?.({ preventScroll: true });
    };
  }, [openId, close, go]);

  // every new item starts at the top
  useEffect(() => {
    if (body.current) body.current.scrollTop = 0;
  }, [openId]);

  if (!openId || index < 0) return null;
  const it = items[index];

  return (
    <div
      className={`sheet${closing ? " out" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="sheet-title"
    >
      <button
        type="button"
        className="sheet-bg"
        aria-label="Close details"
        tabIndex={-1}
        onClick={close}
      />
      <aside className="sheet-panel">
        <header className="sheet-bar">
          <div className="sheet-nav">
            <button type="button" onClick={() => go(-1)} aria-label="Previous">
              <Icon name="arrow" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next">
              <Icon name="arrow" />
            </button>
            <span>
              {index + 1} / {items.length}
            </span>
          </div>
          <button
            type="button"
            className="sheet-x"
            ref={closeBtn}
            onClick={close}
          >
            <Icon name="x" />
            <span className="sr">Close details</span>
          </button>
        </header>

        <div className="sheet-body" ref={body}>
          <div key={it.id}>
            {it.type === "project" ? <ProjectBody it={it} /> : <ModuleBody it={it} />}
          </div>
        </div>
      </aside>
    </div>
  );
}

function ProjectBody({ it }) {
  return (
    <>
      <div className="sh-hero sh-r" style={{ "--k": 0 }}>
        <span className="sh-mesh" aria-hidden="true" />
        <div className="sh-hero-copy">
          <span className="sh-kind">{it.kind}</span>
          <h2 id="sheet-title">{it.title}</h2>
          <p>{it.summary}</p>
          <div className="sh-actions">
            <a
              className="btn amber"
              href={it.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit live site <Icon name="upright" />
              <span className="sr"> (opens in a new tab)</span>
            </a>
            <Link className="btn ghost" href="/contact">
              Book a free demo
            </Link>
          </div>
        </div>
        <div className="sh-shot">
          <Shot project={it} />
        </div>
      </div>

      <ul className="sh-stats sh-r" style={{ "--k": 1 }}>
        {it.stats.map(([value, label]) => (
          <li key={label}>
            <b>{value}</b>
            <span>{label}</span>
          </li>
        ))}
      </ul>

      <div className="sh-two sh-r" style={{ "--k": 2 }}>
        <div>
          <div className="eyebrow">The academy</div>
          <h3>Teaching a craft, building creators.</h3>
          {it.about.map((t) => (
            <p className="sh-text" key={t}>
              {t}
            </p>
          ))}
        </div>
        <div className="sh-box">
          <div className="eyebrow">The challenge</div>
          <h4>{it.challenge.title}</h4>
          <p>{it.challenge.text}</p>
          <ol className="sh-gaps">
            {it.challenge.gaps.map((g, i) => (
              <li key={g}>
                <span>{i + 1}</span>
                {g}
              </li>
            ))}
          </ol>
        </div>
      </div>

      <section className="sh-sec sh-r" style={{ "--k": 3 }}>
        <div className="eyebrow">What runs on Coachfyx</div>
        <h3>Everything the academy needs, in one place.</h3>
        <ul className="sh-cards">
          {it.runs.map(([icon, title, text]) => (
            <li key={title}>
              <span className="box-icon sm">
                <Icon name={icon} />
              </span>
              <h4>{title}</h4>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="sh-sec sh-r" style={{ "--k": 4 }}>
        <div className="eyebrow">The student journey</div>
        <h3>From a free class to a creative business.</h3>
        <ol className="sh-steps">
          {it.journey.map(([title, text], i) => (
            <li key={title}>
              <span>{i + 1}</span>
              <h4>{title}</h4>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="sh-out sh-r" style={{ "--k": 5 }}>
        <h3>
          A platform that feels like <em>their own.</em>
        </h3>
        <Checks items={it.outcomes} />
        <Link className="btn amber" href="/contact">
          Book a free demo <Icon name="arrow" />
        </Link>
      </section>
    </>
  );
}

function ModuleBody({ it }) {
  return (
    <>
      <div className={`sh-mod ${it.tone} sh-r`} style={{ "--k": 0 }}>
        <div className="sh-mod-vis">
          {it.visual === "phone" ? (
            <div className="sh-phone">
              <HomeScreen notice />
            </div>
          ) : (
            <FeatureVisual kind={it.visual} />
          )}
        </div>
        <div className="sh-mod-copy">
          <span className="sh-kind light">{it.kind}</span>
          <h2 id="sheet-title">{it.title}</h2>
          <p>{it.text}</p>
          <Checks items={it.points} />
          <div className="sh-actions">
            <Link className="btn primary" href="/contact">
              Book a free demo <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </div>

      <section className="sh-sec sh-r" style={{ "--k": 1 }}>
        <div className="eyebrow">How it works</div>
        <h3>Four simple steps.</h3>
        <ol className="sh-steps">
          {it.steps.map(([title, text], i) => (
            <li key={title}>
              <span>{i + 1}</span>
              <h4>{title}</h4>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <p className="sh-note">
          The screens shown are illustrations of the Coachfyx module. Names and
          numbers in them are examples.
        </p>
      </section>
    </>
  );
}
