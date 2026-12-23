import Link from "next/link";
import { social } from "./content";

const columns = [
  [
    "Platform",
    [
      ["/features", "Features"],
      ["/how-it-works", "How it works"],
      ["/ownership", "Ownership explained"],
      ["/data-security", "Data & security"],
      ["/pricing", "Pricing"],
    ],
  ],
  [
    "Products",
    [
      ["/products/lead-manager", "Lead manager"],
      ["/products/lead-filter", "Ad lead filter"],
      ["/products/learning-platform", "Learning platform"],
      ["/products/ai-chatbot", "AI chatbot"],
      ["/products/whatsapp", "WhatsApp"],
      ["/products/instagram", "Instagram"],
      ["/products/zoom-classes", "Zoom classes"],
      ["/products/email", "Email"],
    ],
  ],
  [
    "Company",
    [
      ["/about", "About us"],
      ["/who-its-for", "Who it’s for"],
      ["/blog", "Blog"],
      ["/portfolio", "Portfolio"],
      ["/faq", "FAQ"],
      ["/contact", "Contact us"],
    ],
  ],
  [
    "Legal",
    [
      ["/privacy", "Privacy policy"],
      ["/terms", "Terms & conditions"],
      ["/refund", "Refund policy"],
    ],
  ],
];

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <Link href="/" aria-label="Coachfyx home">
              <img src="/assets/logo.webp" alt="Coachfyx" width="150" height="52" loading="lazy" />
            </Link>
            <p>One teaching platform. Yours to run.</p>
            {social.length > 0 && (
              <div className="social">
                {social.map(([name, url]) => (
                  <a key={name} href={url} target="_blank" rel="noopener noreferrer">
                    {name}
                  </a>
                ))}
              </div>
            )}
          </div>
          <nav aria-label="Footer navigation" className="footer-cols">
            {columns.map(([title, links]) => (
              <div key={title}>
                <h4>{title}</h4>
                {links.map(([href, label]) => (
                  <Link key={href} href={href}>
                    {label}
                  </Link>
                ))}
              </div>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getUTCFullYear()} Coachfyx. All rights reserved.</span>
          <Link href="/contact">Book a free demo →</Link>
        </div>
      </div>
    </footer>
  );
}
