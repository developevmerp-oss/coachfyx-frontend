import "./landing.css";
import SiteHeader from "./site-header";
import SiteFooter from "./site-footer";
import RevealObserver from "./reveal-observer";

export default function LandingShell({ children }) {
  return (
    <div className="coachfyx-landing js">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
      <RevealObserver />
    </div>
  );
}

