import Link from "next/link";

export default function CurrentFocusWidget({ title, content, link }) {
  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-900">
      <h2 className="text-base font-semibold text-zinc-950 dark:text-white">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">{content}</p>
      <Link
        className="mt-4 inline-flex items-center gap-1 rounded-md bg-[var(--accent)] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[var(--accent-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] dark:bg-[var(--accent)] dark:text-white dark:hover:bg-[var(--accent-hover)]"
        href={link}
      >
        See projects <span aria-hidden="true">↗</span>
      </Link>
    </section>
  );
}
