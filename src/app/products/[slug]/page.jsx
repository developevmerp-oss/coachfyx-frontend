import LandingShell from "@/components/landing/LandingShell";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/landing/icon";
import FaqList from "@/components/landing/faq-list";
import FeatureVisual from "@/components/landing/feature-visual";
import PageIndex from "@/components/landing/page-index";
import { Checks, CtaBand, SectionHead } from "@/components/landing/ui";
import { products } from "@/components/landing/content";
import { productPages } from "@/components/landing/product-pages";

export function generateStaticParams() {
  return Object.keys(products).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = products[slug];
  if (!product) return {};
  return {
    title: `${product.name} for Teaching Institutes`,
    description: `${product.text} See how Coachfyx helps your institute own its workflow. Book a free demo today!`,
    alternates: { canonical: `/products/${slug}` },
  };
}

export default async function Product({ params }) {
  const { slug } = await params;
  const product = products[slug];
  const page = productPages[slug];
  if (!product || !page) notFound();

  const others = Object.entries(products).filter(([key]) => key !== slug);
  const index = page.sections.map((s) => ({
    id: s.id,
    label: s.label,
    icon: s.icon,
  }));

  return (
    <LandingShell>
    <>
      {/* hero: words on the left, the product on the right */}
      <section className="pp-hero">
        <div className="blob b1" aria-hidden="true" />
        <div className="wrap pp-hero-grid">
          <div>
            <div className="pill reveal">
              <Icon name={product.icon} /> {product.name}
            </div>
            <h1 className="reveal" style={{ "--d": ".08s" }}>
              {product.title}
            </h1>
            <p className="lead reveal" style={{ "--d": ".16s" }}>
              {product.text}
            </p>
            <div className="hero-actions reveal" style={{ "--d": ".24s" }}>
              <Link className="btn primary" href="/contact">
                Book a free demo <Icon name="arrow" />
              </Link>
              <Link className="btn secondary" href="/features">
                All features
              </Link>
            </div>
          </div>
          <div className="pp-hero-visual reveal zoom" style={{ "--d": ".16s" }}>
            <FeatureVisual kind={page.hero} />
          </div>
        </div>
      </section>

      {/* index on the side, one sheet per feature */}
      <section className="section tight pp-body">
        <div className="wrap pp-layout">
          <PageIndex items={index} />
          <div className="pp-main">
            {page.sections.map((s, i) => (
              <article className="pp-sec reveal" id={s.id} key={s.id}>
                <div className="pp-sec-copy">
                  <div className="pp-sec-top">
                    <span className="pp-num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="box-icon">
                      <Icon name={s.icon} />
                    </span>
                  </div>
                  <h2>{s.title}</h2>
                  <p>{s.text}</p>
                  <Checks items={s.points} />
                </div>
                <div className="pp-sec-visual">
                  <FeatureVisual kind={s.visual} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* four steps */}
      <section className="section alt">
        <div className="wrap">
          <SectionHead
            center
            eyebrow="How it works"
            title={
              <>
                Up and running in <em>four steps.</em>
              </>
            }
          />
          <ol className="pp-steps">
            {page.steps.map(([title, text], i) => (
              <li className="reveal" key={title} style={{ "--d": `${i * 0.08}s` }}>
                <span>{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* who it suits + questions */}
      <section className="section">
        <div className="wrap pp-end">
          <div className="reveal">
            <div className="eyebrow">Made for</div>
            <h2>
              Works for every <em>kind of teacher.</em>
            </h2>
            <ul className="pp-cases">
              {page.cases.map((c) => (
                <li key={c}>
                  <Icon name="check" /> {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal" style={{ "--d": ".1s" }}>
            <div className="eyebrow">Quick answers</div>
            <FaqList items={page.faq} />
          </div>
        </div>
      </section>

      {/* other products */}
      <section className="section alt">
        <div className="wrap">
          <SectionHead
            center
            eyebrow="Part of one platform"
            title="Works together with everything else."
          />
          <div className="pp-others">
            {others.map(([key, p], i) => (
              <Link
                href={`/products/${key}`}
                className="pp-other reveal"
                style={{ "--d": `${i * 0.05}s` }}
                key={key}
              >
                <span className="box-icon">
                  <Icon name={p.icon} />
                </span>
                <span>
                  <strong>{p.name}</strong>
                  <small>{p.title}</small>
                </span>
                <Icon name="arrow" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  
    </LandingShell>
  );
}
