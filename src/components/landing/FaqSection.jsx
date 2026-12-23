import Link from "next/link";
import Icon from "./icon";
import FaqList from "./faq-list";
import { SectionHead } from "./ui";
import { faqList } from "./content";

export default function FaqSection() {
  return (
    <section className="section" id="faq">
      <div className="wrap faq-grid">
        <SectionHead
          eyebrow="FAQ"
          title={
            <>
              Good <em>questions.</em>
            </>
          }
          text="What to know before choosing Coachfyx."
        />
        <div className="reveal" style={{ "--d": ".1s" }}>
          <FaqList items={faqList.slice(0, 6)} />
          <Link className="text-link" href="/faq">
            More questions <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}

