import Link from "next/link";
import ReadMoreSummary from "@/components/ReadMoreSummary";
import {
  profile, skills, projects, experience, education, publication, researchInterests, certifications,
  fullSummary,
} from "@/data/content";
import MobileNav from "@/components/MobileNav";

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
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 sm:py-5">
          <Link href="/" className="text-2xl font-extrabold tracking-tight text-white">
            MO<span className="text-cyan-400">.</span>
          </Link>

          <div className="hidden items-center gap-6 md:flex lg:gap-8">
            {sections.map((item) =>
              item.href.startsWith("#") ? (
                <a key={item.label} href={item.href} className="text-sm font-medium text-slate-400 transition hover:text-cyan-400">
                  {item.label}
                </a>
              ) : (
                <Link key={item.label} href={item.href} className="text-sm font-medium text-slate-400 transition hover:text-cyan-400">
                  {item.label}
                </Link>
              )
            )}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={"mailto:" + profile.email}
              className="hidden rounded-full border border-cyan-400/40 px-4 py-2 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-400/10 sm:inline-block lg:px-5 lg:py-2.5 lg:text-sm"
            >
              Let's Connect
            </a>
            <MobileNav />
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative border-b border-white/10">
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 md:grid-cols-[1.2fr_0.8fr] md:gap-12 md:py-24">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-300 sm:mb-8 sm:px-4 sm:py-1.5 sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              Biomedical Science / Engineering / AI
            </div>

            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-slate-500 sm:mb-5 sm:text-sm">
              Hello, I am
            </p>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
              Matthew Olushola <span className="block text-cyan-400">Oke.</span>
            </h1>

            <h2 className="mt-5 text-base font-semibold leading-relaxed text-slate-200 sm:mt-8 sm:text-lg md:text-xl">
              {profile.title}
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-400 sm:mt-6 sm:text-base md:text-lg">
              <ReadMoreSummary text={fullSummary} />
            </p>

            <div className="mt-8 flex flex-wrap gap-3 sm:mt-10 sm:gap-4">
              <a href="#projects" className="rounded-lg bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 sm:px-7 sm:py-4 sm:text-base">
                Explore My Projects
              </a>
              <a href={profile.cvUrl} target="_blank" rel="noreferrer" className="rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400 sm:px-7 sm:py-4 sm:text-base">
                Download CV
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-4 text-xs text-slate-500 sm:mt-10 sm:gap-6 sm:text-sm">
              <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-cyan-400">GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-cyan-400">LinkedIn</a>
              <a href={profile.orcid} target="_blank" rel="noreferrer" className="hover:text-cyan-400">ORCID</a>
              <span>{profile.location}</span>
            </div>
          </div>

          {/* PROFESSIONAL PROFILE */}
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/80 to-[#0d1422] p-5 sm:p-6 md:p-8">
            <div className="mb-5 flex items-center justify-between sm:mb-7">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400 sm:text-xs">
                Areas of Expertise
              </span>
              <span className="text-xl text-cyan-400">*</span>
            </div>

            <div className="space-y-4 sm:space-y-5">
              {[
                ["01", "Microbiology & Wet-Lab Research", "Laboratory investigations, bacteriology, parasitology and experimental research."],
                ["02", "Biomedical Engineering", "Medical devices, instrumentation, prototyping and biomedical technology."],
                ["03", "Data Science", "Statistical analysis, data analytics, visualisation and scientific interpretation."],
                ["04", "Bioinformatics", "Genomics, sequence analysis and computational biology."],
                ["05", "Artificial Intelligence & Machine Learning", "Predictive modelling, computer vision and intelligent biomedical applications."],
                ["06", "Software Engineering", "Programming, application development, automation, production systems and scientific software."],
              ].map(([number, title, description]) => (
                <div key={number} className="flex gap-3 border-b border-white/10 pb-4 last:border-b-0 last:pb-0 sm:gap-4 sm:pb-5">
                  <span className="text-xs font-bold text-cyan-400 sm:text-sm">{number}</span>
                  <div>
                    <h3 className="text-sm font-semibold text-white sm:text-base">{title}</h3>
                    <p className="mt-0.5 text-xs leading-5 text-slate-500 sm:mt-1 sm:text-sm sm:leading-6">{description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-xl bg-cyan-400/5 p-4 sm:mt-6 sm:p-5">
              <p className="text-[10px] uppercase tracking-widest text-cyan-400 sm:text-xs">Research Direction</p>
              <p className="mt-1.5 text-xs leading-5 text-slate-300 sm:mt-2 sm:text-sm sm:leading-6">
                AI-driven computational biology and biomedical engineering - developing intelligent solutions for biomedical research, healthcare technology, biological data analysis and laboratory science.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-b border-white/10 bg-white/[0.02]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-8 sm:px-6 sm:py-10 md:grid-cols-4 md:gap-8 md:py-12">
          {[
            ["42+", "GitHub Repositories"],
            ["01", "Research Publication"],
            ["09", "Certifications"],
            ["03", "Academic Qualifications"],
          ].map(([number, label]) => (
            <div key={label} className="text-center">
              <p className="text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">{number}</p>
              <p className="mt-1 text-xs text-slate-500 sm:mt-2 sm:text-sm">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20 md:py-24">
        <div className="grid gap-8 md:grid-cols-[0.7fr_1.3fr] md:gap-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 sm:text-sm">01 / About Me</p>
            <h2 className="mt-3 text-2xl font-bold leading-tight text-white sm:mt-5 sm:text-3xl md:text-4xl">
              Where science meets technology.
            </h2>
          </div>
          <div className="space-y-4 text-sm leading-7 text-slate-400 sm:space-y-6 sm:text-base sm:leading-8">
            <p>
              My professional journey is rooted in medical microbiology, where laboratory research introduced me to the challenges of biological investigation, diagnostics and scientific analysis.
            </p>
            <p>
              This foundation led me into computational biomedical engineering, bioinformatics, machine learning and software development. I am particularly interested in applying computational methods to biological datasets and developing intelligent tools that support biomedical research.
            </p>
            <p>
              My work combines scientific understanding with practical engineering, from computer vision systems for microbial colony analysis to biomedical hardware prototypes and mathematical modelling.
            </p>
            <Link href="/about" className="inline-block text-sm font-semibold text-cyan-400 hover:text-cyan-300 sm:text-base">
              Discover My Background &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="scroll-mt-20 border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 md:py-24">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-12 sm:gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 sm:text-sm">02 / Selected Work</p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:mt-4 sm:text-3xl md:text-4xl">
                Featured Projects
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:mt-4 sm:text-base">
                Practical applications of biomedical science, engineering and computational technology.
              </p>
            </div>
            <a href={profile.github} target="_blank" rel="noreferrer" className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 sm:text-sm">
              GitHub Profile &rarr;
            </a>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
            {projects.map((project, index) => (
              <Link
                key={project.slug}
                href={"/projects/" + project.slug}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0d1422] p-5 transition hover:border-cyan-400/50 sm:p-6 md:p-7"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between sm:mb-6">
                    <span className="text-xs font-semibold tracking-widest text-cyan-400">
                      PROJECT / {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-lg text-slate-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-400">&#8599;</span>
                  </div>
                  <h3 className="text-base font-bold leading-snug text-white transition group-hover:text-cyan-300 sm:text-lg md:text-xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-400 sm:mt-3 sm:text-sm">
                    {project.shortDescription}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-1.5 sm:mt-6 sm:gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] font-medium text-slate-400 sm:px-3 sm:text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20 md:py-24">
        <div className="mb-8 sm:mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 sm:text-sm">03 / Career</p>
          <h2 className="mt-2 text-2xl font-bold text-white sm:mt-4 sm:text-3xl md:text-4xl">
            Professional Experience
          </h2>
          <p className="mt-2 text-sm text-slate-400 sm:mt-4 sm:text-base">
            Research, laboratory and professional experience.
          </p>
        </div>

        <div className="max-w-4xl space-y-7 border-l border-white/10 pl-5 sm:space-y-10 sm:pl-7 md:pl-10">
          {experience.map((item, index) => (
            <article key={item.role + "-" + index} className="relative">
              <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-cyan-400 bg-[#080d18] sm:-left-[34px] sm:top-2 sm:h-3 sm:w-3" />
              <p className="text-[10px] font-bold uppercase tracking-widest text-cyan-400 sm:text-xs">
                {item.period}
              </p>
              <h3 className="mt-1.5 text-lg font-bold text-white sm:mt-3 sm:text-xl">
                {item.role}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-slate-400 sm:mt-1 sm:text-sm">{item.org}</p>
              <ul className="mt-3 space-y-2 text-xs leading-6 text-slate-400 sm:mt-5 sm:space-y-3 sm:text-sm sm:leading-7">
                {item.bullets.map((bullet, i) => (
                  <li key={i} className="flex gap-2 sm:gap-3">
                    <span className="text-cyan-400">-</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 md:py-24">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 sm:text-sm">04 / Academic Background</p>
          <h2 className="mt-2 text-2xl font-bold text-white sm:mt-4 sm:text-3xl md:text-4xl">
            Education & Qualifications
          </h2>

          <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 md:grid-cols-3">
            {education.map((item, index) => (
              <article key={index} className="rounded-2xl border border-white/10 bg-[#0d1422] p-5 sm:p-6">
                <p className="text-[10px] font-bold uppercase tracking-widest text-cyan-400 sm:text-xs">{item.period}</p>
                <h3 className="mt-3 text-base font-bold leading-snug text-white sm:mt-4 sm:text-lg">{item.degree}</h3>
                <p className="mt-1.5 text-xs text-slate-400 sm:mt-2 sm:text-sm">{item.school}</p>
                {item.detail && (
                  <p className="mt-3 border-t border-white/10 pt-3 text-xs leading-6 text-slate-500 sm:mt-4 sm:pt-4 sm:text-sm">
                    {item.detail}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 md:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 sm:text-sm">05 / Capabilities</p>
        <h2 className="mt-2 text-2xl font-bold text-white sm:mt-4 sm:text-3xl md:text-4xl">Technical Expertise</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400 sm:mt-4 sm:text-base sm:leading-7">
          Laboratory competencies, computational tools and engineering knowledge.
        </p>

        <div className="mt-8 grid gap-6 sm:mt-10 sm:gap-8 md:grid-cols-2 md:gap-10">
          {skills.map((group) => (
            <div key={group.category}>
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-cyan-400 sm:mb-4 sm:text-sm">{group.category}</h3>
              <div className="flex flex-wrap gap-1.5 sm:gap-2.5">
                {group.items.map((item) => (
                  <span key={item} className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-slate-300 sm:px-3.5 sm:py-1.5 sm:text-sm">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* RESEARCH & PUBLICATION */}
      <section id="research" className="scroll-mt-20 border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 md:py-24">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 sm:text-sm">06 / Academic Research</p>
          <h2 className="mt-2 text-2xl font-bold text-white sm:mt-4 sm:text-3xl md:text-4xl">Research & Publications</h2>

          <div className="mt-8 grid gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2 md:gap-8">
            <div className="rounded-2xl border border-white/10 bg-[#0d1422] p-5 sm:p-6 md:p-8">
              <p className="text-[10px] font-bold uppercase tracking-widest text-cyan-400 sm:text-xs">Peer-Reviewed Publication / 2025</p>
              <h3 className="mt-3 text-sm font-semibold leading-7 text-white sm:mt-4 sm:text-base sm:leading-8">
                {publication.citation}
              </h3>
              {publication.contribution && (
                <p className="mt-3 text-xs leading-6 text-slate-400 sm:mt-4 sm:text-sm sm:leading-7">
                  {publication.contribution}
                </p>
              )}
              <a href={publication.doi} target="_blank" rel="noreferrer" className="mt-5 inline-block text-xs font-semibold text-cyan-400 hover:text-cyan-300 sm:mt-6 sm:text-sm">
                View Publication &rarr;
              </a>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0d1422] p-5 sm:p-6 md:p-8">
              <h3 className="text-base font-bold text-white sm:text-lg md:text-xl">Research Interests</h3>
              <div className="mt-4 space-y-4 sm:mt-6 sm:space-y-5">
                {researchInterests.map((interest) => (
                  <div key={interest.title}>
                    <h4 className="text-sm font-semibold text-slate-200 sm:text-base">{interest.title}</h4>
                    <p className="mt-0.5 text-xs leading-5 text-slate-500 sm:mt-1 sm:text-sm sm:leading-6">{interest.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-white/10 bg-[#0d1422] p-5 sm:mt-6 sm:p-6 md:p-8">
            <h3 className="text-base font-bold text-white sm:text-lg md:text-xl">Professional Certifications</h3>
            <div className="mt-4 grid gap-2.5 sm:mt-5 sm:gap-3 sm:grid-cols-2">
              {certifications.map((cert) => (
                <div key={cert} className="flex gap-2 text-xs text-slate-400 sm:gap-3 sm:text-sm">
                  <span className="text-cyan-400">*</span>
                  <span>{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20 md:py-28">
        <div className="mx-auto max-w-5xl rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-[#0d1422] to-[#080d18] px-5 py-10 text-center sm:px-8 sm:py-14 md:px-12 md:py-16">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 sm:text-sm">07 / Get In Touch</p>
          <h2 className="mt-4 text-2xl font-bold text-white sm:mt-6 sm:text-3xl md:text-4xl">
            Let's build something meaningful.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:mt-6 sm:text-base sm:leading-8">
            I welcome opportunities for biomedical research, engineering collaboration, computational biology, academic development and technology innovation.
          </p>
          <a href={"mailto:" + profile.email} className="mt-6 inline-block rounded-lg bg-cyan-400 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 sm:mt-9 sm:px-8 sm:py-4 sm:text-base">
            Contact Me
          </a>
          <p className="mt-5 text-xs text-slate-500 sm:mt-8 sm:text-sm">
            {profile.location} / {profile.email}
          </p>
        </div>
      </section>
    </main>
  );
}