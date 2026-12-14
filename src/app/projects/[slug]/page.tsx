import { projects } from "@/data/content";
import { notFound } from "next/navigation";
import Link from "next/link";

export const instant = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const params = await props.params;
  const project = projects.find((item) => item.slug === params.slug);

  if (!project) notFound();

  const projectIndex = projects.findIndex(
    (item) => item.slug === project.slug
  );

  return (
    <main className="min-h-screen bg-slate-950 text-slate-200 selection:bg-sky-500/30">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-16">

        {/* Navigation */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-sky-400"
          >
            <span aria-hidden="true">←</span>
            Back to portfolio
          </Link>

          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Selected project / {String(projectIndex + 1).padStart(2, "0")}
          </span>
        </div>

        {/* Project introduction */}
        <header className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-7 sm:p-10 lg:p-14">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" />

          <div className="relative max-w-4xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-sky-400">
              Project case study
            </p>

            <h1 className="mb-6 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>

            <p className="max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
              {project.shortDescription}
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-sky-400/20 bg-sky-400/5 px-3 py-1.5 text-xs font-medium text-sky-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
                      {project.link && (
          <div className="mt-10">
            <a href={project.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-cyan-400 hover:bg-cyan-300 text-slate-950 px-6 py-3 rounded-lg font-bold transition-colors">
              Visit Live Platform &rarr;
            </a>
          </div>
        )}

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-sky-400"
                >
                  View source code
                  <span aria-hidden="true">↗</span>
                </a>
              )}

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/60 px-5 py-3 text-sm font-semibold text-white transition hover:border-sky-400/50 hover:bg-slate-800"
                >
                  View project
                  <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </div>
        </header>

        {/* Case study sections */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">

          <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-7 sm:p-9">
            <div className="mb-5 flex items-center gap-3">
              <span className="text-sm font-bold text-sky-400">01</span>
              <div className="h-px flex-1 bg-slate-800" />
            </div>
            <h2 className="mb-4 text-xl font-bold text-white sm:text-2xl">
              The problem
            </h2>
            <p className="leading-8 text-slate-300">
              {project.problem}
            </p>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-7 sm:p-9">
            <div className="mb-5 flex items-center gap-3">
              <span className="text-sm font-bold text-sky-400">02</span>
              <div className="h-px flex-1 bg-slate-800" />
            </div>
            <h2 className="mb-4 text-xl font-bold text-white sm:text-2xl">
              My approach
            </h2>
            <p className="leading-8 text-slate-300">
              {project.approach}
            </p>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-7 sm:p-9 lg:col-span-2">
            <div className="mb-5 flex items-center gap-3">
              <span className="text-sm font-bold text-sky-400">03</span>
              <div className="h-px flex-1 bg-slate-800" />
            </div>
            <h2 className="mb-4 text-xl font-bold text-white sm:text-2xl">
              Outcome and results
            </h2>
            <p className="max-w-4xl leading-8 text-slate-300">
              {project.result}
            </p>
          </section>

          <section className="rounded-2xl border border-sky-400/20 bg-sky-400/[0.04] p-7 sm:p-9">
            <div className="mb-5 flex items-center gap-3">
              <span className="text-sm font-bold text-sky-400">04</span>
              <div className="h-px flex-1 bg-sky-400/20" />
            </div>
            <h2 className="mb-4 text-xl font-bold text-white sm:text-2xl">
              My contribution
            </h2>
            <p className="leading-8 text-slate-300">
              {project.contribution}
            </p>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-7 sm:p-9">
            <div className="mb-5 flex items-center gap-3">
              <span className="text-sm font-bold text-sky-400">05</span>
              <div className="h-px flex-1 bg-slate-800" />
            </div>
            <h2 className="mb-4 text-xl font-bold text-white sm:text-2xl">
              Future improvements
            </h2>
            <p className="leading-8 text-slate-300">
              {project.improvement}
            </p>
          </section>

        </div>

        {/* Closing navigation */}
        <div className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-slate-800 pt-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-semibold text-white">
              Interested in this work?
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Explore more projects and research from my portfolio.
            </p>
          </div>

          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-sky-400 hover:text-sky-400"
          >
            Explore more projects
            <span aria-hidden="true">→</span>
          </Link>
        </div>

      </div>
    </main>
  );
}
