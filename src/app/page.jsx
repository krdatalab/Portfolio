import ArticleCard from "../components/ArticleCard";
import CurrentFocusWidget from "../components/CurrentFocusWidget";
import Link from "next/link";
import WorkWidget from "../components/WorkWidget";
import SkillsWidget from "../components/SkillsWidget";
import { experiences } from "../data/experience";

export const metadata = {
  title: "Portfolio - Home",
  description: "Home page of my portfolio.",
};

const articles = [
  {
    date: "Nov 2026",
    dateTime: "2026-11",
    title: "Accessible Canvas course development",
    content:
      "At Ensign College, I adapt institute materials into structured Canvas courses, assessments, and HTML lessons for judiciary-impacted learners.",
    link: "/projects",
  },
  {
    date: "2024",
    dateTime: "2024",
    title: "Research and laboratory analysis",
    content:
      "My research experience includes reproducible laboratory methods, experimental data analysis, safety documentation, and clear reporting of findings.",
    link: "/projects",
  },
  {
    date: "Jul 2026",
    dateTime: "2026-07",
    title: "Data-informed project delivery",
    content:
      "Through SQL, Python, Power BI, Tableau, and Scrum leadership, I organize tasks, analyze progress, and communicate project priorities.",
    link: "/projects",
  },
];

const skills = [
  { name: "Python", icon: "/portfolio/javascript.png", proficiency: 30 },
  { name: "SQL", icon: "/portfolio/gt.png", proficiency: 20 },
  { name: "Power BI", icon: "/portfolio/blu.png", proficiency: 20 },
  { name: "Tableau", icon: "/portfolio/html5.png", proficiency: 20 },
  { name: "GitHub", icon: "/portfolio/uses/github.svg", proficiency: 20 },
];

export default function Home() {
  return (
    <main className="mx-auto grid w-full max-w-[1100px] grid-cols-1 gap-12 px-5 pb-16 pt-3 sm:px-8 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14 lg:px-10">
      <section className="min-w-0" aria-labelledby="intro-title">
        <div className="mb-12 flex flex-col items-start">
          <img
            className="mb-5 h-14 w-14 rounded-full border-2 border-white object-cover shadow-sm dark:border-zinc-800"
            src="/portfolio/KR.jpeg"
            alt="Kirti Bandana Ram"
            width="56"
            height="56"
          />
          <p className="mb-2 text-sm font-medium text-zinc-500 dark:text-zinc-400">
            Business Intelligence Engineering student
          </p>
          <h1
            id="intro-title"
            className="max-w-2xl text-left text-4xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl"
          >
            Kirti Bandana Ram
          </h1>
          <p className="mt-4 max-w-2xl text-left text-base leading-7 text-zinc-600 dark:text-zinc-300">
            Detail-oriented professional combining education, research, laboratory science, data analysis, and
            administrative support.
          </p>
          <nav className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm" aria-label="Profile links">
            <a
              className="font-medium text-zinc-600 underline decoration-zinc-300 underline-offset-4 transition hover:text-[color:var(--accent-hover)] dark:text-zinc-300 dark:decoration-zinc-600"
              href="mailto:kbr820@ensign.edu"
            >
              Email
            </a>
            <Link
              className="font-medium text-zinc-600 underline decoration-zinc-300 underline-offset-4 transition hover:text-[color:var(--accent-hover)] dark:text-zinc-300 dark:decoration-zinc-600"
              href="/about"
            >
              About me
            </Link>
          </nav>
        </div>

        <section aria-labelledby="latest-title">
          <div className="mb-2 flex items-baseline justify-between gap-4">
            <h2 id="latest-title" className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">
              Latest
            </h2>
            <Link
              className="text-sm font-medium text-[color:var(--accent)] transition hover:text-[color:var(--accent-hover)] dark:text-[color:var(--accent-hover)]"
              href="/projects"
            >
              View projects <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="divide-y divide-zinc-200 dark:divide-white/10">
            {articles.map((article) => (
              <ArticleCard key={article.title} {...article} />
            ))}
          </div>
        </section>
      </section>

      <aside className="min-w-0 space-y-5" aria-label="Portfolio details">
        <CurrentFocusWidget
          title="What I’m doing"
          content="Completing an AAS in Business Intelligence Engineering at Ensign College while applying SQL and Python to data and project work."
          link="/projects"
        />
        <WorkWidget title="Work" content="Places I have worked at." experiences={experiences} />
        <SkillsWidget
          title="Skills"
          content="Tools and methods supported by my education and professional experience."
          skills={skills}
        />
      </aside>
    </main>
  );
}
