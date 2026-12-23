import Link from "next/link";

export const hostOf = (url) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

// Browser-framed screenshot of a customer project.
export function Shot({ project, href }) {
  const frame = (
    <>
      <span className="mock-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>{hostOf(project.url)}</span>
      </span>
      <img
        src={project.image}
        alt={project.imageAlt}
        width="800"
        height="600"
        loading="lazy"
      />
    </>
  );
  return href ? (
    <Link className="pf-shot" href={href}>
      {frame}
    </Link>
  ) : (
    <div className="pf-shot static">{frame}</div>
  );
}
