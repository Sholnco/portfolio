"use client";
import { useState } from "react";

export default function ReadMoreSummary({ text }: { text: string }) {
  const [expanded, setExpanded] = useState(false);

  // Split into paragraphs
  const paragraphs = text.split("\n").filter((p) => p.trim() !== "");
  const preview = paragraphs.slice(0, 2);
  const shown = expanded ? paragraphs : preview;

  return (
    <div className="mt-6 max-w-2xl text-slate-300 leading-relaxed text-justify">
      {shown.map((para, i) => (
        <p key={i} className="mb-3 text-base leading-8 text-justify">
          {para}
        </p>
      ))}
      {paragraphs.length > 2 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  );
}