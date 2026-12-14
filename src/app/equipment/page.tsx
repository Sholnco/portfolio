import Link from "next/link";
import Image from "next/image";
import { equipment } from "@/data/content";

export default function EquipmentPage() {
  return (
    <main className="min-h-screen bg-[#080d18] text-slate-200 font-sans selection:bg-cyan-500/30">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <Link href="/" className="text-sm font-medium text-cyan-400 hover:text-cyan-300 mb-8 inline-block">
          &larr; Back to Home
        </Link>

        <h1 className="text-4xl font-extrabold text-white mb-4">Laboratory Equipment</h1>
        <p className="text-slate-400 mb-12 max-w-2xl">
          Instruments I have hands-on experience operating, their functions, and the skills involved.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {equipment.map((item, i) => (
            <div key={i} className="group flex flex-col rounded-2xl overflow-hidden border border-white/10 bg-[#0f172a] hover:border-cyan-500/50 transition-all duration-300">
              <div className="aspect-[4/3] relative overflow-hidden bg-slate-800 flex items-center justify-center">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 border-t border-white/10 flex-grow">
                <h2 className="text-lg font-bold text-white mb-4">{item.name}</h2>
                <p className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-1">Function</p>
                <p className="text-sm text-slate-300 mb-4 leading-relaxed">{item.function}</p>
                <p className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-1">Skills Involved</p>
                <p className="text-sm text-slate-400 leading-relaxed">{item.skills}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}