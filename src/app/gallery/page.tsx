import Link from "next/link";
import Image from "next/image";

export default function GalleryPage() {
  // Add your images here. Ensure they are in the public/images folder.
  const images = [
    { src: "/images/bccas-screenshot.jpg", alt: "BCCAS Interface", caption: "BCCAS Colony Analysis System" },
    { src: "/images/incubator.jpg", alt: "Incubator Prototype", caption: "Low-cost biomedical incubator prototype" },
    { src: "/images/medlocate-ng.png", alt: "MedLocateNG", caption: "Healthcare Discovery Platform" },
    // You can add more placeholders here for future images:
    // { src: "/images/lab-work-1.jpg", alt: "Lab Work", caption: "Microbiology Research" },
  ];

  return (
    <main className="min-h-screen bg-[#080d18] text-slate-200 font-sans selection:bg-cyan-500/30">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <Link href="/" className="text-sm font-medium text-cyan-400 hover:text-cyan-300 mb-8 inline-block">
          &larr; Back to Home
        </Link>
        
        <h1 className="text-4xl font-extrabold text-white mb-4">Gallery</h1>
        <p className="text-slate-400 mb-12 max-w-2xl">
          A visual look at my laboratory research, software projects, and engineering prototypes.
        </p>

        {/* Grid layout that keeps images tidy and well-spaced */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((img, i) => (
            <div key={i} className="group relative flex flex-col rounded-2xl overflow-hidden border border-white/10 bg-[#0f172a] hover:border-cyan-500/50 transition-all duration-300">
              <div className="aspect-[4/3] relative overflow-hidden bg-slate-800">
                <Image 
                  src={img.src} 
                  alt={img.alt} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 border-t border-white/10">
                <h3 className="font-bold text-white mb-1">{img.alt}</h3>
                <p className="text-sm text-slate-400">{img.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}