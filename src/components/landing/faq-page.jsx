"use client";

import { useState } from "react";
import Link from "next/link";
import Icon from "./icon";
import FaqList from "./faq-list";

const slug = (name) => "faq-" + name.toLowerCase().replace(/[^a-z]+/g, "-");

// A help-centre style page: a big search box up top, topics on the left and
// every group of questions on the right. Typing filters the questions.
export default function FaqPage({ groups }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const shown = groups
    .map((g) => ({
      ...g,
      items: q
        ? g.items.filter(
            ([question, answer]) =>
              question.toLowerCase().includes(q) ||
              answer.toLowerCase().includes(q),
          )
        : g.items,
    }))
    .filter((g) => g.items.length);

  return (
    <>
      <section className="fh">
        <div className="wrap">
          <div className="pill reveal">
            <span /> FAQ
          </div>
          <h1 className="reveal" style={{ "--d": ".08s" }}>
            Got a question? <em>We have answers.</em>
          </h1>
          <label className="fh-search reveal" style={{ "--d": ".16s" }}>
            <Icon name="search" />
            <span className="sr">Search the questions</span>
            <input
              type="search"
              placeholder="Search: ownership, hosting, data, support…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <div className="fh-chips reveal" style={{ "--d": ".24s" }}>
            <span>Popular topics</span>
            {groups.map((g) => (
              <a key={g.name} href={`#${slug(g.name)}`}>
                {g.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight" id="questions">
        <div className="wrap faqp">
          <aside className="faqp-side">
            <nav aria-label="Question topics">
              {groups.map((g) => {
                const count =
                  shown.find((s) => s.name === g.name)?.items.length ?? 0;
                return (
                  <a key={g.name} href={`#${slug(g.name)}`}>
                    {g.name}
                    <em>{count}</em>
                  </a>
                );
              })}
            </nav>
            <div className="faqp-help">
              <h3>Still stuck?</h3>
              <p>Ask us in a free walkthrough.</p>
              <Link className="btn primary" href="/contact">
                Talk to the team <Icon name="arrow" />
              </Link>
            </div>
          </aside>

          <div className="faqp-main" aria-live="polite">
            {shown.length ? (
              shown.map((g) => (
                <section key={g.name} id={slug(g.name)} className="faqp-group">
                  <h2>{g.name}</h2>
                  <FaqList items={g.items} />
                </section>
              ))
            ) : (
              <p className="faq-empty">
                No questions match “{query}”. Try another word, or ask us in a
                free walkthrough.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
