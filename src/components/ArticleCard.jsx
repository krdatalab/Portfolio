import Link from "next/link";

export default function ArticleCard({ date, dateTime, title, content, link }) {
  return (
    <article className="group py-5 first:pt-4" data-testid="articleCard">
      <time
        className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400"
        data-testid="articleCardDate"
        dateTime={dateTime}
      >
        {date}
      </time>
      <h3
        className="mt-2 text-lg font-semibold leading-snug text-zinc-900 transition group-hover:text-[color:var(--accent-hover)] dark:text-zinc-100 dark:group-hover:text-[color:var(--accent)]"
        data-testid="articleCardTitle"
      >
        {title}
      </h3>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-600 dark:text-zinc-300" data-testid="articleCardContent">
        {content}
      </p>
      <Link
        className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-[color:var(--accent)] transition hover:text-[color:var(--accent-hover)] dark:text-[color:var(--accent)] dark:hover:text-[color:var(--accent-hover)]"
        href={link}
        data-testid="articleCardLink"
      >
        Read more <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
