import LandingShell from "@/components/landing/LandingShell";
import Link from "next/link";
import Icon from "@/components/landing/icon";
import { PageHero } from "@/components/landing/ui";
import { posts } from "@/components/landing/content";

export const metadata = {
  title: "Educator Guides & Coaching Platform Blog",
  description:
    "Read practical guides for coaching institutes on admissions automation, online payments, and owning your LMS platform. Explore insights now!",
  alternates: { canonical: "/blog" },
};

export default function Blog() {
  return (
    <LandingShell>
    <>
      <PageHero
        eyebrow="Blog"
        title={
          <>
            Ideas for people who <em>teach.</em>
          </>
        }
        text="Practical guides on automating your institute, collecting fees and owning your platform. Our first articles are on the way."
      />
      <section className="section tight">
        <div className="wrap">
          <div className="cards three">
            {posts.map((post, i) => (
              <article
                className="card reveal"
                style={{ "--d": `${i * 0.1}s` }}
                key={post.title}
              >
                <span className="tag purple self-start">Coming soon</span>
                <h3>{post.title}</h3>
                <p>{post.text}</p>
              </article>
            ))}
          </div>
          <div className="center-cta">
            <Link className="btn secondary" href="/contact">
              Get in touch <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>
    </>
  
    </LandingShell>
  );
}
