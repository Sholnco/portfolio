import { profile } from "@/data/content";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-[#080d18] py-10 sm:mt-20 sm:py-14">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
        <h3 className="text-lg font-bold text-white sm:text-2xl">Open to Opportunities</h3>
        <p className="mx-auto mt-3 max-w-3xl text-xs leading-6 text-slate-400 sm:mt-4 sm:text-sm sm:leading-7 md:text-base">
          I am always open to opportunities in biomedical science, biotechnology, biomedical engineering, AI/ML, bioinformatics, data science, and software development. I also bring experience in teaching coding, digital technology, and STEM subjects (biology, chemistry, physics, mathematics, and further maths). Whether you would like to discuss collaboration, research, or career opportunities, feel free to reach out.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3 text-xs font-medium sm:mt-8 sm:gap-5 sm:text-sm">
          <a href={"mailto:" + profile.email} className="text-cyan-400 hover:text-cyan-300">Email</a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="text-cyan-400 hover:text-cyan-300">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-cyan-400 hover:text-cyan-300">LinkedIn</a>
          <a href={profile.orcid} target="_blank" rel="noreferrer" className="text-cyan-400 hover:text-cyan-300">ORCID</a>
          <a href={profile.researcherIdUrl} target="_blank" rel="noreferrer" className="text-cyan-400 hover:text-cyan-300">Web of Science</a>
          <a href="/motech-connect" className="text-cyan-400 hover:text-cyan-300">MoTech Connect</a>
          <a href="/gallery" className="text-cyan-400 hover:text-cyan-300">Gallery</a>
          <a href="/equipment" className="text-cyan-400 hover:text-cyan-300">Equipment</a>
          <a href="/certificates" className="text-cyan-400 hover:text-cyan-300">Certifications</a>
        </div>

        <p className="mt-8 text-[11px] text-slate-600 sm:mt-10 sm:text-xs">
          &copy; 2026 {profile.name}
        </p>
      </div>
    </footer>
  );
}