import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#080d18] text-slate-200 font-sans selection:bg-cyan-500/30">
      <div className="max-w-3xl mx-auto px-5 sm:px-6 py-14 sm:py-20">
        <Link href="/" className="text-sm font-medium text-cyan-400 hover:text-cyan-300 mb-8 inline-block">
          &larr; Back to Home
        </Link>

        <div className="mb-10 overflow-hidden rounded-2xl border border-white/10 bg-[#0d1422]">
          <img
            src="/images/profile-banner.png"
            alt="Matthew Olushola Oke - Computational Biomedical Science Banner"
            className="w-full h-auto object-cover"
          />
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">About Me</h1>
        <p className="text-cyan-400 font-semibold mb-10 text-base sm:text-lg">
          Biomedical Technology & Research Professional
        </p>

        <div className="space-y-8 text-slate-300 leading-relaxed text-base sm:text-lg text-justify">

          <section className="space-y-4">
            <p>
              I am <strong className="text-white">Matthew Olushola Oke</strong>, a Biomedical Technology and Research Professional working at the intersection of biomedical sciences, microbiology, biotechnology, biomedical engineering, software engineering, and artificial intelligence.
            </p>
            <p>
              My professional journey began in the microbiology laboratory, where I developed practical experience in biological investigations, laboratory procedures, and scientific research. This foundation inspired my interest in integrating experimental science with computational and engineering approaches to address biomedical challenges.
            </p>
            <p>
              My academic and professional development spans microbiology, biomedical engineering, computer science, software development, data science, machine learning, and bioinformatics. I have also undertaken professional training in software development, data science and machine learning, and bioinformatics.
            </p>
            <p>
              My professional focus brings together two complementary areas: biomedical and wet-lab research, and technology development. I apply biological knowledge, laboratory research, engineering principles, programming, and computational methods to investigate scientific problems and develop practical technological solutions.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-cyan-400">Research & Technology Focus</h2>
            <p>
              My research experience includes microbiological investigations, laboratory research, and pharmaceutical microbiology and biotechnology research at the University of Lagos College of Medicine. My broader scientific interests include microbial research, molecular biology, biotechnology, genomics, and bioinformatics.
            </p>
            <p>
              On the technology side, I develop software applications and computational solutions, with interests in software engineering, artificial intelligence, machine learning, computer vision, data science, and intelligent biomedical systems. My goal is to apply these technologies to biological research, laboratory processes, healthcare challenges, and scientific innovation.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-cyan-400">Flagship & Key Projects</h2>
            <p>
              My flagship project, <strong className="text-white">BCCAS (Biological Colony Chamber Analysis System)</strong>, is an AI-driven microbial colony analysis platform designed to automate colony detection, quantification, morphological characterization, growth monitoring, and laboratory data management. It integrates microbiology, computer vision, machine learning, and biomedical software engineering.
            </p>
            <p>
              Other projects include a computational model of glucose-insulin dynamics in Type 2 Diabetes, developed using differential equations and numerical methods, and an ESP32-S3-based, offline-first support device designed to assist individuals managing psychosis through rule-based functionality rather than generative AI.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-cyan-400">Vision & Long-Term Goals</h2>
            <p>
              My long-term vision is to advance the integration of biological sciences, biotechnology, biomedical engineering, and computational intelligence.
            </p>
            <p>
              I am particularly interested in developing intelligent laboratory systems, improving biomedical data analysis, advancing molecular and computational biological research, and creating accessible healthcare technologies.
            </p>
            <p>
              I believe biomedical innovation benefits from bringing experimental science and computational technology together. Through laboratory research, biotechnology, software engineering, artificial intelligence, and bioinformatics, I aim to contribute to scientific discovery and develop practical solutions to real-world biological and healthcare challenges.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-cyan-400 mb-4">Highlights</h2>
            <ul className="space-y-3 list-disc list-inside text-base text-slate-300">
              <li><strong className="text-white">BCCAS – Biological Colony Chamber Analysis System:</strong> An AI-driven platform for automated microbial colony detection, quantification, morphological analysis, growth monitoring, and laboratory data management.</li>
              <li><strong className="text-white">Type 2 Diabetes Computational Model:</strong> A mathematical model of glucose-insulin dynamics using differential equations and a fourth-order Runge-Kutta (RK4) numerical solver.</li>
              <li><strong className="text-white">Offline-First Biomedical Support Device:</strong> An ESP32-S3-based support system designed for psychosis management, incorporating rule-based functionality without generative AI.</li>
              <li><strong className="text-white">Peer-Reviewed Publication:</strong> Co-author of a 2025 publication in the <em>Journal of Advances in Medical and Pharmaceutical Sciences</em>, involving molecular docking and ADME evaluation of indole alkaloids for potential anticancer applications.</li>
              <li><strong className="text-white">Professional Training:</strong> Data Science and Machine Learning (DSN), Software Development (NITDA/3MTT), and Bioinformatics (Genomac).</li>
              <li><strong className="text-white">Professional Memberships:</strong> American Society for Microbiology (ASM), Microbiology Society, and American Society for Clinical Pathology (ASCP), according to the membership categories held.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-cyan-400">Building MoTech Connect</h2>
            <p>
              Beyond my research and technology development interests, I am the founder of <strong className="text-white">MoTech Connect</strong>, a technology and biomedical innovation brand established in 2024 and registered in Nigeria in 2026.
            </p>
            <p>
              Through MoTech Connect, I aim to bridge scientific research and technological development by providing AI and bioinformatics consulting, software solutions, and digital skills training for students, researchers, and professionals.
            </p>
            <p>
              The initiative reflects my commitment to making scientific knowledge, digital technologies, and practical innovation more accessible.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-cyan-400">Outside Work</h2>
            <p>
              Beyond laboratory research and software development, I enjoy teaching, mentoring, and supporting students in science, mathematics, artificial intelligence, and programming.
            </p>
            <p>
              I am also interested in developing digital learning solutions that make scientific and technical subjects more accessible, practical, and engaging.
            </p>
          </section>

        </div>
      </div>
    </main>
  );
}