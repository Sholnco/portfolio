import Link from "next/link";

export default function ResearchProposalPage() {
  return (
    <main className="min-h-screen bg-[#080d18] text-slate-200 font-sans selection:bg-cyan-500/30">
      <div className="max-w-4xl mx-auto px-5 sm:px-6 py-14 sm:py-20">
        <Link href="/" className="text-sm font-medium text-cyan-400 hover:text-cyan-300 mb-8 inline-block">
          &larr; Back to Home
        </Link>

        <div className="inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300 mb-4">
          Graduate Research Proposals
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
          Research Proposals
        </h1>
        <p className="text-slate-400 max-w-2xl mb-12 text-sm sm:text-base text-justify">
          A selection of research proposals developed for Master&apos;s and PhD applications, focused on computational biology, biomedical AI, and genomic surveillance.
        </p>

        {/* PROPOSAL 1 - SUBMITTED */}
        <article className="mb-10 rounded-2xl border border-white/10 bg-[#0d1422] p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="rounded-full bg-cyan-400/10 border border-cyan-400/30 px-3 py-1 text-xs font-semibold text-cyan-300">
              SUBMITTED · 2026
            </span>
            <span className="text-xs text-slate-500">Bioinformatics · Tuberculosis · AMR</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">
            Bioinformatics Analysis of Antimicrobial Resistance-associated Genetic Variations in <em>Mycobacterium tuberculosis</em>
          </h2>

          <div className="space-y-4 text-sm sm:text-base leading-7 text-slate-400 text-justify">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-1">Research Rationale</h3>
              <p>
                Tuberculosis remains a major global public health challenge, and the emergence of drug-resistant <em>M. tuberculosis</em> complicates treatment and control. Whole-genome sequencing (WGS) enables systematic detection of resistance-associated genetic variations. Using the WHO 3rd edition catalogue of resistance-associated mutations (2026) — integrating genomic and phenotypic data from over 71,000 clinical isolates across 75+ countries — this study proposes a computational analysis of publicly available <em>M. tuberculosis</em> genomic data to identify and characterize resistance-associated variations.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-1">Objectives</h3>
              <ul className="list-disc list-inside space-y-1 text-slate-400">
                <li>Retrieve and curate publicly available WGS data with drug-susceptibility metadata.</li>
                <li>Identify genetic variations associated with resistance to selected anti-TB drugs.</li>
                <li>Compare identified variations with the WHO mutation catalogue.</li>
                <li>Analyze distribution and frequency of resistance-associated variants.</li>
                <li>Summarize relevance to genomic drug-resistance surveillance and molecular diagnostics.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-1">Methodology</h3>
              <p>
                Public genomic datasets will be retrieved from NCBI SRA and related repositories, followed by quality assessment and preprocessing. Resistance-associated variations will be identified using established TB bioinformatics pipelines (e.g., TB-Profiler), compared against the latest WHO mutation catalogue, and interpreted alongside available phenotypic drug-susceptibility data. Results will be visualized and documented in a reproducible workflow.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-1">Expected Deliverables</h3>
              <p>
                A curated genomic dataset with metadata, identified resistance-associated variants, a documented bioinformatics workflow, comparative visualizations, and a final analysis report with reproducible scripts.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <a
              href="/research-proposal-tb.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-300 transition"
            >
              Download Full Proposal (PDF) &rarr;
            </a>
          </div>
        </article>

        {/* PROPOSAL 2 - IN PROGRESS */}
        <article className="rounded-2xl border border-dashed border-white/15 bg-[#0d1422]/50 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="rounded-full bg-amber-400/10 border border-amber-400/30 px-3 py-1 text-xs font-semibold text-amber-300">
              IN PROGRESS
            </span>
            <span className="text-xs text-slate-500">Computational Biology · Biomedical AI</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
            Second Research Proposal (In Development)
          </h2>
          <p className="text-sm sm:text-base leading-7 text-slate-400 text-justify">
            A second proposal is currently being developed in the areas of computational biomedical science, biomedical AI, and intelligent laboratory systems. Details and the full PDF will be added once finalized.
          </p>
        </article>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/statement"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200 hover:border-cyan-400 transition"
          >
            Read Research Statement
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200 hover:border-cyan-400 transition"
          >
            &larr; Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}