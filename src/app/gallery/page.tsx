import Link from "next/link";

export default function GalleryPage() {
  const images = [
    { src: "/images/biosafety-cabinet-work.jpg.jpg", alt: "Biosafety Cabinet Work", caption: "Aseptic microbiological work inside a biosafety cabinet" },
    { src: "/images/lab-ppe-portrait.jpg.jpg", alt: "Laboratory PPE", caption: "Full biosafety PPE: respirator, goggles, gown, and gloves" },
    { src: "/images/tb-diagnostics-lab.jpg.jpg", alt: "TB Diagnostics Lab", caption: "Tuberculosis and AFB smear diagnostics station" },
    { src: "/images/BCCAS_porject.jpg", alt: "BCCAS Interface", caption: "BCCAS Colony Analysis System" },
    { src: "/images/incubator.jpg", alt: "Incubator Prototype", caption: "Low-cost biomedical incubator prototype" },
    { src: "/images/medlocator.png", alt: "MedLocateNG", caption: "Healthcare Discovery Platform" },
    { src: "/images/ayotayo-cbt-platform.jpg", alt: "Ayotayo CBT Platform", caption: "Live CBT & school management platform (1000+ active users)" },
  ];

  return (
    <main className="min-h-screen bg-[#080d18] text-slate-200 font-sans selection:bg-cyan-500/30">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <Link href="/" className="text-sm font-medium text-cyan-400 hover:text-cyan-300 mb-8 inline-block">
          &larr; Back to Home
        </Link>
        
        <h1 className="text-4xl font-extrabold text-white mb-4">Gallery</h1>
        <p className="text-slate-400 mb-12 max-w-2xl">
          A visual look at my laboratory research, biosafety practices, software projects, and engineering prototypes.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {images.map((img, i) => (
            <div key={i} className="group relative flex flex-col rounded-xl overflow-hidden border border-white/10 bg-[#0f172a] hover:border-cyan-500/50 transition-all duration-300">
              {/* Increased height and used object-contain so nothing is cropped */}
              <div className="aspect-[3/4] relative overflow-hidden bg-black flex items-center justify-center">
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 border-t border-white/10">
                <h3 className="font-bold text-white text-sm mb-1">{img.alt}</h3>
                <p className="text-xs text-slate-400">{img.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}