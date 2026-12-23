import Link from "next/link";

export default function ResearchProposalPage() {
  return (
    <main className="min-h-screen bg-[#080d18] text-slate-200 font-sans selection:bg-cyan-500/30">
      <div className="max-w-3xl mx-auto px-5 sm:px-6 py-14 sm:py-20">
        <Link href="/" className="text-sm font-medium text-cyan-400 hover:text-cyan-300 mb-8 inline-block">
          &larr; Back to Home
        </Link>

        <div className="inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300 mb-4">
          Master's / PhD Research Proposal
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-6">
          AI-Driven Computational Biology and Biomedical Engineering
        </h1>

        <p className="text-slate-300 leading-relaxed text-lg mb-8 text-justify">
          Developing intelligent, reproducible computational and engineering systems that translate wet-lab biological data into reliable diagnostic and laboratory solutions.
        </p>

        <div className="bg-[#0d1422] border border-white/10 rounded-2xl p-6 sm:p-8 mb-10">
          <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-400 mb-4">Proposal Overview</h2>
          <div className="space-y-6 text-slate-300 leading-relaxed text-justify">
            <div>
              <h3 className="font-semibold text-white mb-1">Research Problem</h3>
              <p className="text-sm sm:text-base text-slate-400">
                Biomedical research and clinical diagnostics still depend heavily on manual, subjective, and fragmented laboratory processes. Microbial analysis, genomic interpretation, and diagnostic workflows often suffer from inter-operator variability, slow turnaround, and poor reproducibility, especially in low-resource settings.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-1">Aim & Objectives</h3>
              <p className="text-sm sm:text-base text-slate-400">
                To design, build, and validate intelligent biomedical software and engineering systems — beginning with automated microbial colony analysis (BCCAS) and extending toward genomic data pipelines and clinical decision support — that improve accuracy, reproducibility, and accessibility of laboratory data.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-1">Proposed Methodology</h3>
              <p className="text-sm sm:text-base text-slate-400">
                Combining computer vision and machine learning (segmentation, morphological characterization, calibration/QC), mathematical and numerical modelling (differential equations, RK4), bioinformatics pipelines (comparative/viral genomics), and deployed software systems (Python APIs, databases, and web interfaces).
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-1">Expected Outcomes & Impact</h3>
              <p className="text-sm sm:text-base text-slate-400">
                Reproducible, open laboratory tools; peer-reviewed methodological publications; and practical intelligent systems that reduce diagnostic error, speed up laboratory workflows, and support biomedical research in resource-limited regions.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <a
            href="/research-proposal.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-300 transition"
          >
            Download Full Proposal (PDF) &rarr;
          </a>
          <Link
            href="/statement"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200 hover:border-cyan-400 transition"
          >
            Read Research Statement
          </Link>
        </div>
      </div>
    </main>
  );
}