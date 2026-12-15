import Link from "next/link";
import MobileNav from "@/components/MobileNav";
import {
  profile,
  skills,
  projects,
  experience,
  education,
  publication,
  researchInterests,
  certifications,
} from "@/data/content";

const sections = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Experience", href: "#experience" },
  { label: "Gallery", href: "/gallery" },
  { label: "Equipment", href: "/equipment" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080d18] text-slate-200">

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080d18]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-extrabold tracking-tight text-white">
            MO<span className="text-cyan-400">.</span>
          </Link>
          <MobileNav />

          <div className="hidden items-center gap-8 md:flex">
            {sections.map((item) => (
              <a
                key={item.label}
                href={item.href.startsWith("#") ? item.href : undefined} {...(!item.href.startsWith("#") && { href: item.href })}
                className="text-sm font-medium text-slate-400 transition hover:text-cyan-400"
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href={"mailto:" + profile.email}
            className="rounded-full border border-cyan-400/40 px-5 py-2.5 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400 hover:text-slate-950"
          >
            Let's Connect
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative border-b border-white/10">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[130px]" />
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-blue-600/10 blur-[130px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 md:grid-cols-[1.4fr_0.6fr] md:py-36">

          <div>
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-cyan-300">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              BIOMEDICAL SCIENCE / ENGINEERING / AI
            </div>

            <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-slate-500">
              Hello, I am
            </p>

            <h1 className="max-w-4xl text-5xl font-bold leading-[1.1] tracking-tight text-white md:text-7xl">
              Matthew Olushola
              <span className="mt-2 block text-cyan-400">Oke.</span>
            </h1>

            <h2 className="mt-8 max-w-2xl text-xl font-semibold leading-relaxed text-slate-200 md:text-2xl">
              {profile.title}
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
              {profile.summary}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-lg bg-cyan-400 px-7 py-4 font-bold text-slate-950 transition hover:-translate-y-1 hover:bg-cyan-300"
              >
                Explore My Projects
              </a>

              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-white/15 px-7 py-4 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-300"
              >
                Download CV
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-500">
              <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-cyan-400">
                GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-cyan-400">
                LinkedIn
              </a>
              <a href={profile.orcid} target="_blank" rel="noreferrer" className="hover:text-cyan-400">
                ORCID
              </a>
              <span>{profile.location}</span>
            </div>
          </div>

          {/* PROFESSIONAL IDENTITY */}
          <div className="hidden md:block">
            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-800/80 to-slate-950 p-8 shadow-2xl">
              <div className="mb-8 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Professional Profile
                </span>
                <span className="text-2xl text-cyan-400">*</span>
              </div>

              <div className="space-y-7">
                                {[
                  ["01", "Microbiology & Wet-Lab Research", "Laboratory investigations, bacteriology, parasitology and experimental research."],
                  ["02", "Biomedical Engineering", "Medical devices, instrumentation, prototyping and biomedical technology."],
                  ["03", "Data Science", "Statistical analysis, data analytics, visualisation and scientific interpretation."],
                  ["04", "Bioinformatics", "Genomics, sequence analysis and computational biology."],
                  ["05", "Artificial Intelligence & Machine Learning", "Predictive modelling, computer vision and intelligent biomedical applications."],
                  ["06", "Software Engineering", "Programming, application development, automation, production systems and scientific software."],
                ].map(([number, title, description]) => (
                  <div key={number} className="flex gap-4 border-b border-white/10 pb-6 last:border-0">
                    <span className="text-sm font-bold text-cyan-400">{number}</span>
                    <div>
                      <h3 className="font-semibold text-white">{title}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-500">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl bg-cyan-400/5 p-5">
                <p className="text-xs uppercase tracking-widest text-cyan-400">
                  Research Direction
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Prioritized direction: AI-driven computational biology and biomedical engineering - developing intelligent computational and engineering solutions for biomedical research, healthcare technology, biological data analysis, and laboratory science.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO STATISTICS */}
      <section className="border-b border-white/10 bg-white/[0.02]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4">
          {[
            ["42+", "GitHub Repositories"],
            ["01", "Research Publication"],
            [String(certifications.length).padStart(2, "0"), "Certifications"],
            [String(education.length).padStart(2, "0"), "Academic Qualifications"],
          ].map(([number, label]) => (
            <div key={label} className="text-center">
              <p className="text-4xl font-bold tracking-tight text-white">{number}</p>
              <p className="mt-2 text-sm text-slate-500">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24">
        <div className="grid gap-12 md:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-400">
              01 / About Me
            </p>
            <h2 className="mt-5 text-4xl font-bold leading-tight text-white">
              Where science meets technology.
            </h2>
          </div>

          <div className="space-y-6 text-base leading-8 text-slate-400">
            <p>
              My professional journey is rooted in medical microbiology,
              where laboratory research introduced me to the challenges
              of biological investigation, diagnostics and scientific analysis.
            </p>
            <p>
              This foundation led me into computational biomedical engineering,
              bioinformatics, machine learning and software development.
              I am particularly interested in applying computational methods
              to biological datasets and developing intelligent tools that
              support biomedical research.
            </p>
            <p>
              My work combines scientific understanding with practical
              engineering, from computer vision systems for microbial
              colony analysis to biomedical hardware prototypes and
              mathematical modelling.
            </p>

            <Link
              href="/about"
              className="inline-block font-semibold text-cyan-400 hover:text-cyan-300"
            >
              Discover My Background
            </Link>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="scroll-mt-24 border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-400">
                02 / Selected Work
              </p>
              <h2 className="mt-4 text-4xl font-bold text-white md:text-5xl">
                Featured Projects
              </h2>
              <p className="mt-4 max-w-2xl text-slate-400">
                Practical applications of biomedical science, engineering and computational technology.
              </p>
            </div>

            <a href={profile.github} target="_blank" rel="noreferrer" className="text-sm font-semibold text-cyan-400 hover:text-cyan-300">
              GitHub Profile
            </a>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project, index) => (
              <Link
                key={project.slug}
                href={"/projects/" + project.slug}
                className="group rounded-2xl border border-white/10 bg-[#0d1422] p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-[#111d30]"
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-sm font-semibold tracking-widest text-cyan-400">
                    PROJECT / {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xl text-slate-500 transition group-hover:translate-x-1 group-hover:text-cyan-400">
                    ↗
                  </span>
                </div>

                <h3 className="text-xl font-bold leading-relaxed text-white transition group-hover:text-cyan-300">
                  {project.title}
                </h3>

                <p className="mt-4 min-h-20 text-sm leading-7 text-slate-400">
                  {project.shortDescription}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-8 border-t border-white/10 pt-5 text-sm font-semibold text-cyan-400">
                  Explore Project
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24">
        <div className="mb-14">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-400">
            03 / Career
          </p>
          <h2 className="mt-4 text-4xl font-bold text-white">
            Professional Experience
          </h2>
          <p className="mt-4 text-slate-400">
            Research, laboratory and professional experience.
          </p>
        </div>

        <div className="max-w-4xl space-y-10 border-l border-white/10 pl-7 md:pl-10">
          {experience.map((item, index) => (
            <article key={item.role + "-" + index} className="relative">
              <span className="absolute -left-[33px] top-2 h-3 w-3 rounded-full border-2 border-cyan-400 bg-[#080d18] md:-left-[45px]" />

              <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                {item.period}
              </p>

              <h3 className="mt-3 text-xl font-bold text-white">
                {item.role}
              </h3>

              <p className="mt-1 text-sm font-medium text-slate-400">
                {item.org}
              </p>

              <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-400">
                {item.bullets.map((bullet, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-cyan-400">-</span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-400">
            04 / Academic Background
          </p>
          <h2 className="mt-4 text-4xl font-bold text-white">
            Education & Qualifications
          </h2>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {education.map((item, index) => (
              <article key={index} className="rounded-2xl border border-white/10 bg-[#0d1422] p-7">
                <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                  {item.period}
                </p>
                <h3 className="mt-5 text-lg font-bold leading-7 text-white">
                  {item.degree}
                </h3>
                <p className="mt-3 text-sm text-slate-400">{item.school}</p>
                {item.detail && (
                  <p className="mt-5 border-t border-white/10 pt-5 text-sm leading-7 text-slate-500">
                    {item.detail}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-400">
          05 / Capabilities
        </p>
        <h2 className="mt-4 text-4xl font-bold text-white">
          Technical Expertise
        </h2>
        <p className="mt-4 max-w-2xl leading-7 text-slate-400">
          Laboratory competencies, computational tools and engineering knowledge.
        </p>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {skills.map((group) => (
            <div key={group.category}>
              <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-cyan-400">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* RESEARCH */}
      <section id="research" className="scroll-mt-24 border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-400">
            06 / Academic Research
          </p>
          <h2 className="mt-4 text-4xl font-bold text-white">
            Research & Publications
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-[#0d1422] p-8">
              <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                Peer-Reviewed Publication / 2025
              </p>
              <h3 className="mt-5 text-xl font-bold leading-8 text-white">{publication.citation}</h3>
              {publication.contribution && <p className="mt-4 text-sm leading-7 text-slate-400">{publication.contribution}</p>}


              <a
                href={publication.doi}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-block font-semibold text-cyan-400 hover:text-cyan-300"
              >
                View Publication
              </a>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0d1422] p-8">
              <h3 className="text-xl font-bold text-white">
                Research Interests
              </h3>
              <div className="mt-7 space-y-5">
                {researchInterests.map((interest) => (
                  <div key={interest.title}>
                    <h4 className="font-semibold text-slate-200">
                      {interest.title}
                    </h4>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      {interest.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-[#0d1422] p-8">
            <h3 className="text-xl font-bold text-white">
              Professional Certifications
            </h3>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {certifications.map((cert) => (
                <div key={cert} className="flex gap-3 text-sm text-slate-400">
                  <span className="text-cyan-400">*</span>
                  {cert}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="scroll-mt-24 px-6 py-28">
        <div className="mx-auto max-w-5xl rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/10 to-blue-500/5 p-10 text-center md:p-16">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-400">
            07 / Get In Touch
          </p>

          <h2 className="mt-6 text-4xl font-bold text-white md:text-5xl">
            Let's build something meaningful.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-400">
            I welcome opportunities for biomedical research,
            engineering collaboration, computational biology,
            academic development and technology innovation.
          </p>

          <a
            href={"mailto:" + profile.email}
            className="mt-9 inline-block rounded-lg bg-cyan-400 px-8 py-4 font-bold text-slate-950 transition hover:bg-cyan-300"
          >
            Contact Me
          </a>

          <p className="mt-8 text-sm text-slate-500">
            {profile.location} / {profile.email}
          </p>
        </div>
      </section>

    </main>
  );
}