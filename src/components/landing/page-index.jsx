"use client";

import { useEffect, useState } from "react";
import Icon from "./icon";

// "On this page" index. Sticks to the side on laptops and becomes a sliding
// bar on phones. The item for the section you are reading lights up.
// items = [{ id, label, icon }]
export default function PageIndex({ items }) {
  const [active, setActive] = useState(items[0]?.id);

  // the lit item is the last section whose top has passed 35% of the screen
  useEffect(() => {
    const els = items
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);
    if (!els.length) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current = els[0].id;
      for (const el of els) {
        if (el.getBoundingClientRect().top <= line) current = el.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items]);

  // keep the lit item visible when the bar scrolls sideways (phones)
  useEffect(() => {
    const el = document.querySelector(`.pp-index a[data-id="${active}"]`);
    const bar = el?.parentElement;
    if (bar && bar.scrollWidth > bar.clientWidth) {
      bar.scrollTo({ left: el.offsetLeft - 16, behavior: "smooth" });
    }
  }, [active]);

  return (
    <nav className="pp-index" aria-label="On this page">
      <span className="pp-index-title">On this page</span>
      <div className="pp-index-list">
        {items.map((item, n) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            data-id={item.id}
            className={active === item.id ? "on" : undefined}
            aria-current={active === item.id ? "location" : undefined}
          >
            <i>
              <Icon name={item.icon} />
            </i>
            <span>
              <small>{String(n + 1).padStart(2, "0")}</small>
              {item.label}
            </span>
          </a>
        ))}
      </div>
    </nav>
  );
}
