import { prisma } from "@/lib/db";
import { ALL_FIELD_NAMES, type FieldName } from "@/lib/fields";

export const dynamic = "force-dynamic";

function timeAgo(date: Date) {
  const diff = Date.now() - date.getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default async function Home({
  searchParams,
}: {
  searchParams: { field?: string; q?: string };
}) {
  const field = searchParams.field as FieldName | undefined;
  const q = searchParams.q?.trim();

  const where: Record<string, unknown> = { matchedFields: { isEmpty: false } };
  if (field && (ALL_FIELD_NAMES as string[]).includes(field)) {
    where.matchedFields = { has: field };
  }
  if (q) {
    where.OR = [
      { title: { contains: q, mode: "insensitive" } },
      { company: { contains: q, mode: "insensitive" } },
      { location: { contains: q, mode: "insensitive" } },
    ];
  }

  const [jobs, totalMatched, lastRun] = await Promise.all([
    prisma.job.findMany({ where, orderBy: { firstSeenAt: "desc" }, take: 200 }),
    prisma.job.count({ where: { matchedFields: { isEmpty: false } } }),
    prisma.scrapeRun.findFirst({ orderBy: { startedAt: "desc" } }),
  ]);

  return (
    <>
      <div className="masthead">
        <div className="masthead-inner">
          <p className="eyebrow">Job Search Malawi · Field-filtered board</p>
          <h1 className="title">
            Vacancies in Agriculture, Economics, Statistics, Agribusiness &amp;
            Business Administration
          </h1>
          <p className="subtitle">
            Automatically pulled from jobsearchmalawi.com and filtered down to
            the qualification fields that matter to you. Refreshed on a
            schedule — no manual browsing required.
          </p>
          <div className="stat-strip">
            <div className="stat">
              <span className="n">{totalMatched}</span>
              <span className="l">matched vacancies</span>
            </div>
            <div className="stat">
              <span className="n">{ALL_FIELD_NAMES.length}</span>
              <span className="l">tracked fields</span>
            </div>
            <div className="stat">
              <span className="n">
                {lastRun ? timeAgo(lastRun.startedAt) : "—"}
              </span>
              <span className="l">last scrape</span>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className="filters">
          <a className={`chip ${!field ? "active" : ""}`} href="/">
            All fields
          </a>
          {ALL_FIELD_NAMES.map((f) => (
            <a
              key={f}
              className={`chip ${field === f ? "active" : ""}`}
              href={`/?field=${encodeURIComponent(f)}`}
            >
              {f}
            </a>
          ))}
        </div>

        <form className="search-row" action="/" method="get">
          {field ? <input type="hidden" name="field" value={field} /> : null}
          <input
            className="search-input"
            type="text"
            name="q"
            placeholder="Search title, company, or location…"
            defaultValue={q ?? ""}
          />
        </form>

        {jobs.length === 0 ? (
          <div className="job-list">
            <div className="empty">
              No matching vacancies yet. Once the scrape job runs (see
              /api/scrape), matches will appear here.
            </div>
          </div>
        ) : (
          <div className="job-list">
            {jobs.map((job) => (
              <a
                key={job.id}
                className="job-card"
                href={job.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="job-top">
                  <h2 className="job-title">{job.title}</h2>
                  <span className="job-meta">{timeAgo(job.firstSeenAt)}</span>
                </div>
                <div className="job-sub">
                  {[job.company, job.location, job.jobType]
                    .filter(Boolean)
                    .join(" · ")}
                </div>
                {job.excerpt ? (
                  <p className="job-excerpt">{job.excerpt}</p>
                ) : null}
                <div className="field-tags">
                  {job.matchedFields.map((f) => (
                    <span className="field-tag" key={f}>
                      {f}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        )}

        <footer className="note">
          Source: jobsearchmalawi.com — this board links out to original
          listings and does not host application content. Matching is
          keyword-based against job titles and descriptions; edit
          lib/fields.ts to tune it.
        </footer>
      </div>
    </>
  );
}
