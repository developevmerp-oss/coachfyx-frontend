"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./icon";
import { navLinks } from "./content";
import { featureMenu } from "./product-pages";
import { openDemoPopup } from "@/utils/demoPopup";
import GlobalDemoPopup from "./GlobalDemoPopup";

// small icon in front of each link in the phone menu
const navIcons = {
  "/features": "grid",
  "/how-it-works": "rocket",
  "/ownership": "key",
  "/portfolio": "layers",
  "/pricing": "card",
  "/webinar": "video",
  "/faq": "message",
};

// Header that floats over the top of every page. On laptops: logo, a pill of
// links with a Features mega menu, and a "Book a demo" button. Below 1024px
// the links move into a menu panel opened by a plain hamburger icon.
export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [feat, setFeat] = useState(false); // Features menu open
  const hoverTimer = useRef(null);
  const header = useRef(null);
  const toggle = useRef(null);
  const nav = useRef(null);
  const placed = useRef(false);
  const [ind, setInd] = useState(null); // sliding highlight: { x, w, snap }

  // move the highlight under a link (or back under the current page)
  const place = (el) => {
    if (!el || !nav.current) return;
    const n = nav.current.parentElement.getBoundingClientRect(); // the island
    const r = el.getBoundingClientRect();
    setInd({ x: r.left - n.left, w: r.width, snap: !placed.current });
    placed.current = true;
  };
  const restore = () => {
    const cur = nav.current?.querySelector('[aria-current="page"]');
    if (cur) place(cur);
    else setInd(null);
  };

  useEffect(() => {
    setOpen(false);
    setFeat(false);
  }, [pathname]);

  useEffect(() => {
    restore();
    window.addEventListener("resize", restore);
    return () => window.removeEventListener("resize", restore);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // open on hover with a mouse (laptops only), with a small delay so it does not flicker
  const hoverOpen = (on) => {
    if (!window.matchMedia("(hover: hover) and (min-width: 1024px)").matches) return;
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setFeat(on), on ? 60 : 160);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open && !feat) return;
    const closeOutside = (event) => {
      if (!header.current?.contains(event.target)) {
        setOpen(false);
        setFeat(false);
      }
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        setFeat(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("click", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("click", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open, feat]);

  // the page behind does not scroll while the phone menu is open
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    return () => document.documentElement.classList.remove("menu-open");
  }, [open]);

  // the Features menu: four groups, each item jumps to its own section
  function megaMenu() {
    return (
      <div
        id="feature-menu"
        className={`mega${feat ? " show" : ""}`}
        onMouseEnter={() => hoverOpen(true)}
        onMouseLeave={() => hoverOpen(false)}
      >
        <Link className="mega-top" href="/features" onClick={() => setFeat(false)}>
          <span className="mega-ic">
            <Icon name="grid" />
          </span>
          <span>
            <strong>All features</strong>
            <small>Every tool and how it works, with pictures.</small>
          </span>
          <Icon name="arrow" />
        </Link>
        <div className="mega-grid">
          {featureMenu.map((group) => (
            <div className={`mega-col ${group.tone}`} key={group.id}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map(([icon, title, text, href]) => (
                  <li key={title}>
                    <Link href={href} onClick={() => setFeat(false)}>
                      <span className="mega-ic">
                        <Icon name={icon} />
                      </span>
                      <span>
                        <strong>{title}</strong>
                        <small>{text}</small>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
    <header
      className={`top${scrolled || open ? " scrolled" : ""}`}
      ref={header}
    >
      <div className="top-in">
        <Link className="mark" href="/" aria-label="Coachfyx home">
          <img src="/assets/logo.png" alt="Coachfyx" width="140" height="38" />
        </Link>

        <nav
          id="navlinks"
          aria-label="Main navigation"
          className={`top-nav${open ? " open" : ""}`}
          ref={nav}
          onMouseLeave={restore}
        >
          <span
            className={`nav-ind${ind ? " on" : ""}${ind?.snap ? " snap" : ""}`}
            style={ind ? { "--x": `${ind.x}px`, "--w": `${ind.w}px` } : undefined}
            aria-hidden="true"
          />
          {navLinks.map(([href, label]) =>
            href === "/features" ? (
              <div
                className="nav-feat"
                key={href}
                onMouseEnter={() => hoverOpen(true)}
                onMouseLeave={() => hoverOpen(false)}
              >
                <button
                  type="button"
                  className={`feat-btn${feat ? " on" : ""}`}
                  aria-expanded={feat}
                  aria-controls="feature-menu"
                  aria-current={
                    pathname === href || pathname.startsWith("/products")
                      ? "page"
                      : undefined
                  }
                  onClick={() => setFeat(!feat)}
                  onMouseEnter={(e) => place(e.currentTarget)}
                  onFocus={(e) => place(e.currentTarget)}
                >
                  <span className="nav-lead">
                    <i className="nav-ic">
                      <Icon name={navIcons[href]} />
                    </i>
                    {label}
                  </span>
                  <Icon name="chevron" />
                </button>
                {megaMenu()}
              </div>
            ) : (
              <Link
                key={href}
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                onMouseEnter={(e) => place(e.currentTarget)}
                onFocus={(e) => place(e.currentTarget)}
              >
                <span className="nav-lead">
                  <i className="nav-ic">
                    <Icon name={navIcons[href]} />
                  </i>
                  {label}
                </span>
                <Icon className="nav-go" name="arrow" />
              </Link>
            ),
          )}
          <button
            type="button"
            className="talk talk-mobile"
            onClick={() => {
              setOpen(false);
              openDemoPopup();
            }}
          >
            Book a demo
            <span className="talk-arrow">
              <Icon name="arrow" />
            </span>
          </button>
        </nav>

        <button
          type="button"
          className="talk talk-desktop"
          onClick={openDemoPopup}
        >
          Book a demo
          <span className="talk-arrow">
            <Icon name="arrow" />
          </span>
        </button>

        <button
          className="menu"
          type="button"
          aria-expanded={open}
          aria-controls="navlinks"
          ref={toggle}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "x" : "menu"} />
          <span className="sr">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
    </header>
    <GlobalDemoPopup />
    </>
  );
}
