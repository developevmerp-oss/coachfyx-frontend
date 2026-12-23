"use client";

import { useEffect, useRef, useState } from "react";

// A product tour: pictures that change by themselves every 3 seconds.
// Hover (or tab into) the tour to pause it, or click a label to jump.
// slides = [{ src, alt, title, text }]
export default function AutoSlides({ slides, url = "app.yourinstitute.com" }) {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const root = useRef(null);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.3,
    });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  const playing = visible && !hold && !reduced;

  return (
    <div
      className={`slides${playing ? " playing" : ""}`}
      ref={root}
      onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setHold(true)}
      onBlur={() => setHold(false)}
    >
      <div className="sl-frame">
        <div className="mock-bar" aria-hidden="true">
          <i />
          <i />
          <i />
          <span>{url}</span>
        </div>
        <div className="sl-stage" aria-live="off">
          {slides.map((s, n) => (
            <img
              key={s.src}
              src={s.src}
              alt={n === i ? s.alt : ""}
              aria-hidden={n !== i}
              className={n === i ? "on" : undefined}
              loading={n === 0 ? "eager" : "lazy"}
              draggable="false"
            />
          ))}
        </div>
      </div>

      <div className="sl-caps stack-stage">
        {slides.map((s, n) => (
          <p
            className={`sl-cap stack-item${n === i ? " on" : ""}`}
            key={s.src}
            aria-hidden={n !== i}
          >
            <strong>{s.title}</strong>
            <span>{s.text}</span>
          </p>
        ))}
      </div>

      <div className="sl-tabs" role="group" aria-label="Product tour">
        {slides.map((s, n) => (
          <button
            key={s.src}
            type="button"
            className={`sl-tab${n === i ? " active" : ""}`}
            aria-pressed={n === i}
            onClick={() => setI(n)}
          >
            {s.title}
            {n === i && (
              <span
                className="bar"
                onAnimationEnd={(e) => {
                  if (e.target === e.currentTarget)
                    setI((v) => (v + 1) % slides.length);
                }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
