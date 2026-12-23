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
<h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-10">About Me</h1>

        <div className="space-y-10 text-slate-300 leading-relaxed text-base sm:text-lg text-justify">

          <section>
            <h2 className="text-xl font-bold text-cyan-400 mb-3">Who I Am</h2>
            <p>
              I am Matthew Olushola Oke, a Biomedical Scientist and Engineer working at the intersection of biomedical sciences, biotechnology, engineering, artificial intelligence and software development.
            </p>
            <p className="mt-4">
              My professional journey began in the microbiology laboratory, where I gained firsthand experience in biological investigations, laboratory procedures and the challenges associated with manual research processes. This experience sparked my interest in computational approaches to biomedical research, leading me into bioinformatics, biomedical engineering, data science and software development.
            </p>
            <p className="mt-4">
              I hold a B.Sc. in Microbiology (Medical) and a Postgraduate Diploma (PGD) in Biomedical Engineering, complemented by professional training in Software Development, Data Science, Machine Learning and Bioinformatics. I am currently pursuing a B.Sc. in Computer Science, specialising in Software Engineering and Artificial Intelligence.
            </p>
            <p className="mt-4">
              My work and professional interests span both sides of biomedical innovation: experimental laboratory science and computational technology. I integrate biological knowledge, laboratory research, engineering principles, programming and data-driven methods to investigate scientific problems and develop practical technological solutions.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-cyan-400 mb-3">What I Do</h2>
            <p>
              My professional experience includes laboratory diagnostics, microbial research, genomics and bioinformatics, and pharmaceutical microbiology and biotechnology research at the University of Lagos College of Medicine.
            </p>
            <p className="mt-4">
              Across the computational and engineering domains, I develop biomedical software, intelligent systems and data-driven applications. My work focuses on applying software engineering, artificial intelligence, machine learning, computer vision and computational methods to biological, medical and healthcare challenges.
            </p>
            <p className="mt-4">
              My flagship project, <strong className="text-white">BCCAS (Biological Colony Chamber Analysis System)</strong>, is an AI-driven microbial colony analysis platform designed to automate colony detection, quantification, morphological characterization, growth monitoring and laboratory data management. It brings together microbiological research, computer vision, machine learning and biomedical software engineering.
            </p>
            <p className="mt-4">
              Other projects include a computational model of glucose-insulin dynamics in Type 2 Diabetes using differential equations and numerical methods, as well as an ESP32-S3-based offline-first support device designed for individuals managing psychosis, using a rule-based approach rather than generative AI.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-cyan-400 mb-3">My Vision</h2>
            <p>
              My long-term vision is to advance the integration of biological sciences, biotechnology, biomedical engineering and computational intelligence.
            </p>
            <p className="mt-4">
              I am particularly interested in developing intelligent laboratory systems, improving the reliability of biomedical data, advancing computational biological research and creating accessible healthcare technologies.
            </p>
            <p className="mt-4">
              I believe the future of biomedical innovation lies in bringing experimental science and computational technology together. Through biotechnology, artificial intelligence, bioinformatics, software engineering and biomedical research, I aim to contribute to scientific discovery and develop practical solutions to real-world biological and healthcare challenges.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-cyan-400 mb-3">Highlights</h2>
            <ul className="space-y-3 list-disc list-inside text-base text-slate-300">
              <li><strong className="text-white">BCCAS:</strong> An AI-driven platform for automated microbial colony analysis, integrating computer vision, machine learning and laboratory data management.</li>
              <li><strong className="text-white">Type 2 Diabetes Computational Model:</strong> A mathematical model of glucose-insulin dynamics using differential equations and a fourth-order Runge-Kutta (RK4) numerical solver.</li>
              <li><strong className="text-white">Offline-First Biomedical Support Device:</strong> An ESP32-S3-based support system designed for psychosis management, using rule-based operation without generative AI.</li>
              <li><strong className="text-white">Peer-Reviewed Publication:</strong> Co-author of a 2025 publication in the <em>Journal of Advances in Medical and Pharmaceutical Sciences</em>, involving molecular docking and ADME evaluation of indole alkaloids for potential anticancer applications.</li>
              <li><strong className="text-white">Professional Training:</strong> Certifications in Data Science and Machine Learning (DSN), Software Development (NITDA/3MTT) and Bioinformatics (Genomac).</li>
              <li><strong className="text-white">Professional Memberships:</strong> American Society for Microbiology (ASM), Microbiology Society and American Society for Clinical Pathology (ASCP), subject to the applicable membership categories.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-cyan-400 mb-3">Building MoTech Connect</h2>
            <p>
              Beyond my research and engineering interests, I am the founder of <strong className="text-white">MoTech Connect</strong>, a technology and biomedical innovation brand established in 2024 and registered in Nigeria in 2026.
            </p>
            <p className="mt-4">
              Through MoTech Connect, I aim to bridge biological research and technological development by providing AI and bioinformatics consulting, software solutions and digital skills training for students, researchers and professionals.
            </p>
            <p className="mt-4">
              The initiative reflects my broader commitment to making scientific knowledge, digital technology and practical innovation more accessible.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-cyan-400 mb-3">Outside Work</h2>
            <p>
              Beyond laboratory research and software development, I enjoy teaching, mentoring and supporting students in science, mathematics, artificial intelligence and programming.
            </p>
            <p className="mt-4">
              With my trainings and experiences, I am particularly interested in developing digital learning solutions that make scientific and technical subjects more accessible, practical and engaging.
            </p>
          </section>

        </div>
      </div>
    </main>
  );
}