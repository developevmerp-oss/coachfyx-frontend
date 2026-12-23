"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Icon from "./icon";
import { pendulum } from "./content";

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const W0 = 1.0; // swing speed (rad/s): a slow, readable swing of about 7 seconds each way and back

// width of the widest line of text inside a node
function textWidth(node) {
  if (!node) return 0;
  const range = document.createRange();
  range.selectNodeContents(node);
  return Math.max(0, ...[...range.getClientRects()].map((r) => r.width));
}

// A glossy tile hangs on a cord. The cord is a wiper: to its left the page is
// deep teal and shows the ANSWER, to its right it is ivory and shows the
// QUESTION. Each swing wipes one into the other and brings the next question.
// The swing is made wide enough that, at each end, the whole headline sits on
// one colour — text is never left sliced in half. You can grab and throw it.
export default function PendulumHero({
  items = pendulum,
  eyebrow = "Your institute. Your platform.",
  title = "Everything your institute needs. One platform you own.",
  tag = "Buy it once. Own it forever.",
  ctas = [
    { href: "/contact", label: "Book a free demo", solid: true },
    { href: "/features", label: "Explore platform" },
  ],
  compact = false,
}) {
  const n = items.length;
  const [idx, setIdx] = useState({ q: 0, a: 0 });
  const [reduced, setReduced] = useState(false);

  const root = useRef(null);
  const swing = useRef(null);
  const tile = useRef(null);
  const layerQ = useRef(null);
  const layerA = useRef(null);
  const sim = useRef(null);

  useEffect(() => {
    const el = root.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(reduce);

    const m = { W: 0, H: 0, px: 0, py: 0, S: 0, L: 0, max: 0.9 };
    const s = {
      theta: -0.8,
      omega: 0,
      dragging: false,
      visible: true,
      raf: 0,
      last: 0,
      q: 0,
      a: 0,
      track: { t: 0, th: 0, w: 0 },
      recalc: () => {},
      dead: false, // set once the component has been removed from the page
    };
    sim.current = s;

    // how far it must swing so the headline is fully on one side at each end
    function calcMax() {
      const need = Math.max(
        textWidth(layerQ.current?.querySelector(".pd-head")),
        textWidth(layerA.current?.querySelector(".pd-head")),
        160,
      );
      const dEff = Math.max(80, m.L * 0.46 - 80);
      const wanted = Math.atan((need / 2 + 36) / dEff);
      const reach = Math.asin(Math.min(0.95, (0.9 * m.W) / m.L));
      m.max = clamp(wanted, 0.45, Math.min(1.12, reach));
    }
    s.recalc = calcMax;

    function measure() {
      m.W = el.clientWidth;
      m.H = el.clientHeight;
      m.px = m.W / 2;
      m.py = m.W < 700 ? 76 : 92;
      m.S = clamp(m.W * 0.1, 72, 118);
      m.L = Math.max(
        220,
        Math.min(m.H - m.py - m.S - (m.W < 700 ? 150 : 108), 720),
      );
      el.style.setProperty("--py", m.py + "px");
      el.style.setProperty("--L", m.L + "px");
      el.style.setProperty("--S", m.S + "px");
      calcMax();
      if (Math.abs(s.theta) > m.max) s.theta = Math.sign(s.theta) * m.max;
    }

    function render() {
      // React removes the elements before this effect's cleanup runs, so a
      // frame that was already queued can still arrive. Do nothing then.
      if (
        s.dead ||
        !swing.current ||
        !tile.current ||
        !layerA.current ||
        !layerQ.current
      )
        return;
      const { px, py } = m;
      const th = reduce ? 0 : s.theta;
      const lag = clamp(-s.omega * 0.035, -0.22, 0.22);
      swing.current.style.transform = `translate(${px}px, ${py}px) rotate(${-th}rad)`;
      tile.current.style.transform = `perspective(700px) rotate(${lag}rad) rotateY(${clamp(s.omega * 7, -18, 18)}deg)`;
      tile.current.style.setProperty("--gx", `${50 + th * 70}%`);
      if (reduce) {
        layerA.current.style.clipPath = "polygon(0 0, 0 0, 0 0)";
        layerQ.current.style.clipPath = "none";
        return;
      }
      const B = 6000;
      const fx = px + Math.sin(th) * B;
      const fy = py + Math.cos(th) * B;
      layerA.current.style.clipPath = `polygon(-9000px ${py}px, ${px}px ${py}px, ${fx}px ${fy}px, -9000px ${fy}px)`;
      layerQ.current.style.clipPath = `polygon(${px}px ${py}px, 9000px ${py}px, 9000px ${fy}px, ${fx}px ${fy}px)`;
    }

    function frame(now) {
      s.raf = 0;
      if (s.dead || !s.visible) return;
      const dt = Math.min((now - s.last) / 1000 || 0.016, 0.033);
      s.last = now;
      if (!s.dragging) {
        const prev = s.omega;
        let alpha = -W0 * W0 * Math.sin(s.theta);
        const E = 0.5 * s.omega * s.omega + W0 * W0 * (1 - Math.cos(s.theta));
        const Et = W0 * W0 * (1 - Math.cos(m.max));
        const c = E > Et * 1.06 ? 0.9 : E < Et * 0.97 ? -0.32 : 0;
        alpha -= c * s.omega;
        s.omega = clamp(s.omega + alpha * dt, -9, 9);
        s.theta += s.omega * dt;
        if (Math.abs(s.theta) > 1.4) {
          s.theta = Math.sign(s.theta) * 1.4;
          s.omega *= -0.4;
        }
        // turned around at one end: bring in the next question / answer
        if (prev * s.omega < 0 && Math.abs(s.theta) > m.max * 0.5) {
          if (s.theta > 0) s.q = s.a + 1;
          else s.a = s.q;
          setIdx({ q: s.q, a: s.a });
        }
      }
      render();
      s.raf = requestAnimationFrame(frame);
    }

    function start() {
      if (!s.dead && !s.raf && !reduce) {
        s.last = performance.now();
        s.raf = requestAnimationFrame(frame);
      }
    }

    measure();
    s.theta = -m.max * 0.95;
    render();
    const ro = new ResizeObserver(() => {
      measure();
      render();
    });
    ro.observe(el);
    const io = new IntersectionObserver(
      ([entry]) => {
        s.visible = entry.isIntersecting;
        if (s.visible) start();
      },
      { threshold: 0 },
    );
    io.observe(el);
    start();

    // --- grab and throw ---
    const tileEl = tile.current;
    function angleFrom(e) {
      const r = el.getBoundingClientRect();
      return clamp(
        Math.atan2(e.clientX - r.left - m.px, e.clientY - r.top - m.py),
        -1.3,
        1.3,
      );
    }
    function down(e) {
      if (reduce) return;
      s.dragging = true;
      try {
        tileEl.setPointerCapture(e.pointerId);
      } catch {}
      s.track = { t: performance.now(), th: angleFrom(e), w: 0 };
      s.theta = s.track.th;
      s.omega = 0;
      tileEl.classList.add("grabbing");
      render();
      start();
    }
    function move(e) {
      if (!s.dragging) return;
      const now = performance.now();
      const th = angleFrom(e);
      const dt = Math.max((now - s.track.t) / 1000, 0.001);
      s.track.w = s.track.w * 0.6 + ((th - s.track.th) / dt) * 0.4;
      s.track.t = now;
      s.track.th = th;
      s.theta = th;
      s.omega = s.track.w;
      render();
    }
    function up() {
      if (!s.dragging) return;
      s.dragging = false;
      s.omega = clamp(s.track.w, -9, 9);
      tileEl.classList.remove("grabbing");
      s.last = performance.now();
    }
    function key(e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        s.omega += s.theta >= 0 ? -2.6 : 2.6;
        start();
      }
    }
    tileEl.addEventListener("pointerdown", down);
    tileEl.addEventListener("pointermove", move);
    tileEl.addEventListener("pointerup", up);
    tileEl.addEventListener("pointercancel", up);
    tileEl.addEventListener("keydown", key);

    return () => {
      s.dead = true;
      cancelAnimationFrame(s.raf);
      ro.disconnect();
      io.disconnect();
      tileEl.removeEventListener("pointerdown", down);
      tileEl.removeEventListener("pointermove", move);
      tileEl.removeEventListener("pointerup", up);
      tileEl.removeEventListener("pointercancel", up);
      tileEl.removeEventListener("keydown", key);
    };
  }, []);

  // the text changed: work out how wide the next swing needs to be
  useEffect(() => {
    sim.current?.recalc();
  }, [idx]);

  function nextQuestion() {
    setIdx((i) => ({ q: i.q + 1, a: i.q + 1 }));
  }

  const question = items[idx.q % n][0];
  const answer = items[idx.a % n][1];
  const [, , href, label, tileIcon = "spark"] = items[idx.q % n];

  return (
    <section className={`pd${compact ? " compact" : ""}`} ref={root}>
      <h1 className="sr">{title}</h1>

      {/* ivory side: the question */}
      <div className="pd-layer q" ref={layerQ} aria-hidden="true">
        <div className="pd-copy">
          <span className="pd-eyebrow">{eyebrow}</span>
          <p className="pd-head" key={`q${idx.q}`}>
            {question}
          </p>
        </div>
      </div>

      {/* teal side: the answer */}
      <div
        className={`pd-layer a ${idx.a % 2 ? "warm" : "cool"}`}
        ref={layerA}
        aria-hidden="true"
      >
        <div className="pd-copy">
          <span className="pd-eyebrow">{eyebrow}</span>
          <p className="pd-head" key={`a${idx.a}`}>
            {answer}
          </p>
        </div>
      </div>

      <div className="pd-swing" ref={swing}>
        <span className="pd-cord" />
        <span className="pd-pin" />
        <button
          type="button"
          className="pd-tile"
          ref={tile}
          aria-label="Coachfyx logo tile. Drag to swing it, or press Enter to give it a push."
        >
          <span className="pd-face">
            <span className="pd-icon" key={`i${idx.q}`}>
              <Icon name={tileIcon} />
            </span>
            <span className="pd-gloss" />
          </span>
        </button>
      </div>

      <Link className="pd-link" href={href}>
        {label} <Icon name="arrow" />
      </Link>

      {reduced && (
        <button type="button" className="pd-next" onClick={nextQuestion}>
          Next question
        </button>
      )}

      <div className="pd-bottom">
        <span className="pd-tag">{tag}</span>
        <div className="pd-cta">
          {ctas.map((c) => (
            <Link
              key={c.href + c.label}
              className={`pd-btn${c.solid ? " solid" : ""}`}
              href={c.href}
            >
              {c.label} {c.solid && <Icon name="arrow" />}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
