import Link from "next/link";
import {
  profile,
  skills,
  projects,
  experience,
  researchExperience,
  professionalExperience,
  education,
  publication,
  researchInterests,
  certifications,
  fullSummary,
} from "@/data/content";
import MobileNav from "@/components/MobileNav";
import ReadMoreSummary from "@/components/ReadMoreSummary";

const sections = [
  { label: "About", href: "#about" },
  { label: "Research", href: "#research" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Credentials", href: "/certificates" },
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

          <div className="hidden items-center gap-6 md:flex lg:gap-7">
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
              className="hidden rounded-full border border-cyan-400/40 px-5 py-2.5 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/10 sm:inline-block"
            >
              Let's Connect
            </a>
            <MobileNav />
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative border-b border-white/10 bg-gradient-to-b from-[#0b1324] to-[#080d18]">
        <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16 md:grid-cols-[1.35fr_0.65fr] md:gap-10 md:pt-16 md:pb-20">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              BIOMEDICAL RESEARCH | SOFTWARE &amp; AI | COMPUTATIONAL BIOLOGY
            </div>

            <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
              Hello, I am
            </p>

            <div className="text-center md:text-left">
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-[0.08em] text-white leading-tight">
                Matthew Olushola Oke
              </h1>
              <p className="mt-2 font-serif text-lg sm:text-xl md:text-2xl font-bold uppercase tracking-[0.06em] text-slate-100">
                Biomedical Technology &amp; Research
              </p>
              <p className="mt-1.5 text-xs sm:text-sm md:text-base font-semibold text-slate-300 tracking-wide">
                Biomedical &amp; Wet-Lab Research | Software &amp; AI/ML Engineering | Bioinformatics &amp; Computational Biology
              </p>
            </div>

            <ReadMoreSummary text={fullSummary} />

            <div className="mt-6 flex flex-wrap gap-3 sm:gap-4">
              <a href="#projects" className="rounded-lg bg-cyan-400 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300">
                Explore My Projects
              </a>
              <a href={profile.cvUrl} target="_blank" rel="noreferrer" className="rounded-lg border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-400">
                Download CV
              </a>
              <Link href="/research-proposal" className="rounded-lg border border-cyan-400/40 px-6 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/10">
                Research Proposal
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-slate-500 sm:gap-6 sm:text-sm">
              <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-cyan-400">GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-cyan-400">LinkedIn</a>
              <a href={profile.orcid} target="_blank" rel="noreferrer" className="hover:text-cyan-400">ORCID</a>
              <a href={profile.researcherIdUrl} target="_blank" rel="noreferrer" className="hover:text-cyan-400">Web of Science</a>
              <span>{profile.location}</span>
            </div>
          </div>

          {/* PROFESSIONAL POSITIONING CARD */}
          <div className="rounded-2xl border border-white/10 bg-[#0d1422]/90 p-5 shadow-xl sm:p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">
                Professional Positioning
              </span>
              <span className="text-sm text-cyan-400">*</span>
            </div>

            <div className="mt-4 space-y-4 text-sm">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400">Primary Focus</p>
                <p className="mt-1 font-semibold leading-snug text-white text-sm sm:text-base">
                  Biomedical Technology &amp; Research | Biomedical &amp; Wet-Lab Research | Software &amp; AI/ML Engineering | Bioinformatics &amp; Computational Biology
                </p>
              </div>

              <div className="border-t border-white/5 pt-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400">Specialisations</p>
                <ul className="mt-2 space-y-1.5 text-xs text-slate-300 leading-relaxed">
                  <li>• Biomedical &amp; Wet-Lab Research</li>
                  <li>• Biotechnology &amp; Biomedical Sciences</li>
                  <li>• Biomedical Engineering &amp; Medical Technology</li>
                  <li>• Software Engineering &amp; Biomedical Software Systems</li>
                  <li>• Artificial Intelligence, Machine Learning &amp; Computer Vision</li>
                  <li>• Bioinformatics &amp; Computational Biology</li>
                  <li>• Data Science &amp; Scientific Analytics</li>
                </ul>
              </div>

              <div className="border-t border-white/5 pt-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400">Additional Capability</p>
                <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                  Digital Education, STEM Training &amp; Technical Mentorship
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

            {/* STATS STRIP */}
      <section className="border-b border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
          <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-3 md:gap-4">
            {[
              ["42+", "GitHub Repositories"],
              ["01", "Research Publication"],
              ["12", "Total Certificates"],
              ["03", "Academic Programmes"],
              ["04+", "Years Professional Experience"],
              ["03+", "Years Research Experience"],
            ].map(([number, label]) => (
              <div key={label} className="text-left">
                <p className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">{number}</p>
                <p className="mt-1 text-[11px] sm:text-xs font-medium uppercase tracking-wider text-slate-400 leading-snug">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THREE PRIMARY PILLARS */}
      <section id="expertise" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 sm:text-sm">
          Core Competencies
        </p>
        <h2 className="mt-2 text-2xl font-bold text-white sm:mt-3 sm:text-3xl md:text-4xl">
          Three Primary Focus Areas
        </h2>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            ["01", "Biomedical & Wet-Lab Research", "Medical Microbiology · Pharmaceutical Microbiology · Biotechnology · Laboratory Research · Antimicrobial Testing"],
            ["02", "Software & AI/ML Engineering", "Software Engineering · Biomedical Software · Python · Artificial Intelligence · Machine Learning · Computer Vision"],
            ["03", "Bioinformatics & Computational Biology", "Genomics · Comparative Genomics · Viral Genomics · Sequence Analysis · Computational Biological Research"],
          ].map(([num, title, desc]) => (
            <div key={num} className="rounded-xl border border-white/10 bg-[#0d1422] p-5">
              <span className="text-xs font-bold text-cyan-400">{num}</span>
              <h3 className="mt-2 font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20">
          <div className="grid gap-8 md:grid-cols-[0.7fr_1.3fr] md:gap-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 sm:text-sm">01 / About Me</p>
              <h2 className="mt-3 text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
                Where science meets technology.
              </h2>
            </div>
            <div className="space-y-4 text-sm leading-7 text-slate-400 sm:space-y-5 sm:text-base sm:leading-8 text-justify">
              <p>
                My professional journey is rooted in medical microbiology, where laboratory research introduced me to the challenges of biological investigation, diagnostics and scientific analysis.
              </p>
              <p>
                This foundation led me into computational biomedical engineering, bioinformatics, machine learning and software development. I am particularly interested in applying computational methods to biological datasets and developing intelligent tools that support biomedical research.
              </p>
              <p>
                My work combines scientific understanding with practical engineering, from computer vision systems for microbial colony analysis to biomedical hardware prototypes and mathematical modelling.
              </p>
              <Link href="/about" className="inline-block font-semibold text-cyan-400 hover:text-cyan-300">
                Discover My Background &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 sm:text-sm">02 / Selected Work</p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl md:text-4xl">Featured Projects</h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Practical applications of biomedical science, engineering, AI and computational technology.
            </p>
          </div>
          <a href={profile.github} target="_blank" rel="noreferrer" className="text-sm font-semibold text-cyan-400 hover:text-cyan-300">
            GitHub Profile &rarr;
          </a>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
          {projects.map((project, index) => (
            <Link
              key={project.slug}
              href={"/projects/" + project.slug}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0d1422] p-6 transition hover:border-cyan-400/50"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-widest text-cyan-400">
                    PROJECT / {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-lg text-slate-500 transition group-hover:text-cyan-400">&#8599;</span>
                </div>
                <h3 className="text-lg font-bold leading-snug text-white group-hover:text-cyan-300 sm:text-xl">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-slate-400">{project.shortDescription}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-slate-400">
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

            {/* EXPERIENCE */}
      <section id="experience" className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20">
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 sm:text-sm">03 / Career</p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl md:text-4xl">Experience</h2>
          </div>

          {/* RESEARCH EXPERIENCE */}
          <div className="mb-16">
            <h3 className="mb-8 text-lg font-bold text-cyan-400 uppercase tracking-wider">Research Experience</h3>
            <div className="max-w-4xl space-y-8 border-l border-white/10 pl-6 md:pl-10">
              {researchExperience.map((item, index) => (
                <article key={item.role + "-" + index} className="relative">
                  <span className="absolute -left-[30px] top-2 h-3 w-3 rounded-full border-2 border-cyan-400 bg-[#080d18]" />
                  <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">{item.period}</p>
                  <h4 className="mt-2 text-xl font-bold text-white">{item.role}</h4>
                  <p className="mt-0.5 text-sm font-medium text-slate-400">{item.org}</p>
                  <ul className="mt-4 space-y-2 text-sm leading-7 text-slate-400">
                    {item.bullets.map((bullet, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="text-cyan-400">-</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          {/* PROFESSIONAL EXPERIENCE */}
          <div>
            <h3 className="mb-8 text-lg font-bold text-cyan-400 uppercase tracking-wider">Professional Experience</h3>
            <div className="max-w-4xl space-y-8 border-l border-white/10 pl-6 md:pl-10">
              {professionalExperience.map((item, index) => (
                <article key={item.role + "-" + index} className="relative">
                  <span className="absolute -left-[30px] top-2 h-3 w-3 rounded-full border-2 border-cyan-400 bg-[#080d18]" />
                  <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">{item.period}</p>
                  <h4 className="mt-2 text-xl font-bold text-white">{item.role}</h4>
                  <p className="mt-0.5 text-sm font-medium text-slate-400">{item.org}</p>
                  <ul className="mt-4 space-y-2 text-sm leading-7 text-slate-400">
                    {item.bullets.map((bullet, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="text-cyan-400">-</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION & SKILLS */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 sm:text-sm">04 / Academic & Technical</p>
        <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl md:text-4xl">Education & Technical Skills</h2>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {education.map((ed, i) => (
            <div key={i} className="rounded-2xl border border-white/10 bg-[#0d1422] p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">{ed.period}</p>
              <h3 className="mt-3 text-lg font-bold text-white">{ed.degree}</h3>
              {ed.award && (
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-cyan-300/90">
                  {ed.award}
                </p>
              )}
              <p className="mt-2 text-sm text-slate-400">{ed.school}</p>
              {ed.detail && (
                <p className="mt-4 border-t border-white/10 pt-4 text-sm text-slate-500">
                  {ed.detail}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {skills.map((group) => (
            <div key={group.category}>
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-cyan-400">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-slate-300">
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
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 sm:text-sm">05 / Academic Research</p>
          <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl md:text-4xl">Research & Publications</h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-[#0d1422] p-6 md:p-8">
              <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">Peer-Reviewed Publication / 2025</p>
              <p className="mt-4 text-base font-semibold leading-8 text-white">{publication.citation}</p>
              <p className="mt-4 text-sm leading-7 text-slate-400">{publication.contribution}</p>
              <a href={publication.doi} target="_blank" rel="noreferrer" className="mt-6 inline-block text-sm font-semibold text-cyan-400 hover:text-cyan-300">
                View Publication &rarr;
              </a>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0d1422] p-6 md:p-8">
              <h3 className="text-lg font-bold text-white">Research Interests</h3>
              <div className="mt-5 space-y-4">
                {researchInterests.slice(0, 8).map((interest) => (
                  <div key={interest.title}>
                    <h4 className="text-sm font-semibold text-slate-200">{interest.title}</h4>
                    <p className="mt-0.5 text-sm leading-6 text-slate-500">{interest.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-[#0d1422] p-6 md:p-8">
            <h3 className="text-lg font-bold text-white">Selected Certifications &amp; Professional Training</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {certifications.map((cert) => (
                <div key={cert} className="flex gap-3 text-sm text-slate-400">
                  <span className="text-cyan-400">•</span>
                  <span>{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-4xl rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-[#0d1422] to-[#080d18] px-6 py-12 text-center sm:px-10 sm:py-16">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400 sm:text-sm">06 / Get In Touch</p>
          <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl md:text-4xl">Let's build something meaningful.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
            Open to opportunities in Computational Biomedical Science, Biomedical AI, Bioinformatics, Biomedical Engineering, and Scientific Software Development.
          </p>
          <a href={"mailto:" + profile.email} className="mt-8 inline-block rounded-lg bg-cyan-400 px-8 py-4 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 sm:text-base">
            Contact Me
          </a>
          <p className="mt-6 text-xs text-slate-500 sm:text-sm">{profile.location} / {profile.email}</p>
        </div>
      </section>
    </main>
  );
}