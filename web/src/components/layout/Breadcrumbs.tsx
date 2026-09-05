import Link from "next/link";
import { breadcrumbJsonLd, type Crumb } from "@/lib/seo";

// Quiet tracked-caps trail + BreadcrumbList structured data. The last crumb
// is the current page and is not a link.
export function Breadcrumbs({
  crumbs,
  tone = "day",
  className = "",
}: {
  crumbs: Crumb[];
  tone?: "day" | "night";
  className?: string;
}) {
  const text = tone === "night" ? "text-ink-night/70" : "text-muted";
  const strong = tone === "night" ? "text-ink-night" : "text-ink";
  return (
    <nav aria-label="Breadcrumb" className={`label-caps ${text} ${className}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd(crumbs)),
        }}
      />
      <ol className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <li>
          <Link href="/" className="nav-link">
            Home
          </Link>
        </li>
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={c.path} className="flex items-center gap-x-3">
              <span aria-hidden="true">/</span>
              {last ? (
                <span className={strong} aria-current="page">
                  {c.name}
                </span>
              ) : (
                <Link href={c.path} className="nav-link">
                  {c.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
