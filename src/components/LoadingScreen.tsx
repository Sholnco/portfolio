"use client";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080d18] transition-opacity duration-500">
      <div className="relative">
        <img
          src="/profile-loading.png"
          alt="Matthew Olushola Oke"
          className="h-24 w-24 sm:h-28 sm:w-28 rounded-full object-cover border-2 border-cyan-400/60 shadow-[0_0_30px_rgba(34,211,238,0.35)]"
        />
        <span className="absolute inset-0 rounded-full border-2 border-cyan-400/30 animate-ping" />
      </div>
      <p className="mt-5 text-sm font-semibold tracking-widest uppercase text-cyan-300">
        Matthew Olushola Oke
      </p>
      <p className="mt-1 text-xs text-slate-500">
        Biomedical Technology &amp; Research
      </p>
    </div>
  );
}