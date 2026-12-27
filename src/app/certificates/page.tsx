import Link from "next/link";

export default function CertificatesPage() {
  const categories = [
    {
      title: "Software Engineering, AI & Data Science",
      subtitle: "Applied computing, programming, and machine learning training",
      items: [
        {
          title: "Software Development",
          issuer: "Federal Government of Nigeria (3MTT Initiative)",
          year: "2025",
          credential: "Certificate of Completion",
          verify: "https://app.3mtt.training/verify?id=FE/24/8910330672",
          file: "/certificates/softwaredevelopment.pdf",
          type: "PDF",
        },
        {
          title: "Data Science / Machine Learning",
          issuer: "Federal Government of Nigeria (3MTT) & Data Science Nigeria (DSN)",
          year: "2025",
          credential: "Certificate of Completion",
          verify: "https://app.3mtt.training/verify?id=FE/24/8910330672",
          file: "/certificates/datascience.pdf",
          type: "PDF",
        },
      ],
    },
    {
      title: "Bioinformatics, Genomics & Computational Biology",
      subtitle: "Genomics, virology, sequence analysis, and computational research training",
      items: [
        {
          title: "Research Internship in Genomics & Bioinformatics (Participation)",
          issuer: "Genomac Institute Inc.",
          year: "2025",
          credential: "Certificate of Participation",
          verify: "",
          file: "/certificates/bioinformatics1.png",
          type: "Image",
        },
        {
          title: "Research Internship in Genomics & Bioinformatics (Completion)",
          issuer: "Genomac Institute Inc.",
          year: "2025",
          credential: "Certificate of Completion",
          verify: "",
          file: "/certificates/bioinformatics2.png",
          type: "Image",
        },
        {
          title: "Workshop on Comparative Genomics",
          issuer: "Genomac Institute Inc.",
          year: "2025",
          credential: "Certificate of Participation",
          verify: "",
          file: "/certificates/bioinformatics3.png",
          type: "Image",
        },
        {
          title: "Viral Genomics Training & Mini Project",
          issuer: "Genomac Institute Inc.",
          year: "2025",
          credential: "Certificate of Completion",
          verify: "",
          file: "/certificates/bioinformatics4.png",
          type: "Image",
        },
        {
          title: "Research Writing in Bioinformatics",
          issuer: "Genomac Institute Inc.",
          year: "2025",
          credential: "Certificate of Participation",
          verify: "",
          file: "/certificates/bioinformatics5.png",
          type: "Image",
        },
        {
          title: "Explore AI in Bioinformatics",
          issuer: "Genomac Institute Inc.",
          year: "2025",
          credential: "Certificate of Attendance",
          verify: "",
          file: "/certificates/bioinformatics6.png",
          type: "Image",
        },
        {
          title: "Training in Bioinformatics",
          issuer: "Helix Biogen Institute & American Society for Microbiology (ASM)",
          year: "2022",
          credential: "Certificate of Participation",
          verify: "",
          file: "/certificates/bioinformatics7.jpg",
          type: "Image",
        },
        {
          title: "NCBI Data Collection, Primer Design & Molecular Analysis Techniques",
          issuer: "Genomac Institute Inc.",
          year: "2024",
          credential: "Certificate of Learning",
          verify: "",
          file: "/certificates/bioinformatics8.pdf",
          type: "PDF",
        },
        {
          title: "Training in Immunoinformatics",
          issuer: "Helix Biogen Institute",
          year: "2022",
          credential: "Certificate of Participation",
          verify: "",
          file: "/certificates/bioinformatics9.jpg",
          type: "Image",
        },
      ],
    },
    {
      title: "Biomedical, Global Health & Research Methods",
      subtitle: "Epidemiology, infectious diseases, and digital health data analysis",
      items: [
        {
          title: "Endemic and Pandemic Infectious Diseases and Their Disruptive Impact in Society",
          issuer: "Barcelona Institute for Global Health (ISGlobal)",
          year: "2023",
          credential: "Certificate of Completion",
          verify: "",
          file: "/certificates/isglobal1.pdf",
          type: "PDF",
        },
        {
          title: "Analysing Time Series Data Collected with Digital Technologies",
          issuer: "Barcelona Institute for Global Health (ISGlobal)",
          year: "2023",
          credential: "Certificate of Completion",
          verify: "",
          file: "/certificates/isglobal2.pdf",
          type: "PDF",
        },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-[#080d18] text-slate-200 font-sans selection:bg-cyan-500/30">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 py-14 sm:py-20">
        <Link href="/" className="text-sm font-medium text-cyan-400 hover:text-cyan-300 mb-8 inline-block">
          &larr; Back to Home
        </Link>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
          Certifications &amp; Professional Training
        </h1>
        <p className="text-slate-400 max-w-2xl mb-12 text-sm sm:text-base text-justify">
          Short courses, internships, technical workshops and professional development certificates across Software Engineering, AI/Data Science, Bioinformatics and Global Health.
        </p>

        <div className="space-y-16">
          {categories.map((cat, catIndex) => (
            <section key={catIndex}>
              <div className="mb-6 border-b border-white/10 pb-3">
                <h2 className="text-xl sm:text-2xl font-bold text-cyan-400">{cat.title}</h2>
                <p className="mt-1 text-sm text-slate-400">{cat.subtitle}</p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {cat.items.map((item, i) => (
                  <div
                    key={i}
                    className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0d1422] p-5 sm:p-6 hover:border-cyan-400/40 transition"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="rounded-full bg-cyan-400/10 border border-cyan-400/30 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-300">
                          {item.year}
                        </span>
                        <span className="text-xs text-slate-500">{item.credential}</span>
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-400">{item.issuer}</p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-3 pt-4 border-t border-white/10">
                      <a
                        href={item.file}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-300 transition"
                      >
                        {item.type === "PDF" ? "View / Download PDF" : "View Certificate"} &rarr;
                      </a>

                      {item.verify && (
                        <a
                          href={item.verify}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-slate-300 hover:border-cyan-400 transition"
                        >
                          Verify Credential
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}