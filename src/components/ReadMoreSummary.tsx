"use client";
import { useState } from "react";

export default function ReadMoreSummary({ text }: { text: string }) {
  const [expanded, setExpanded] = useState(false);

  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l !== "");

  const preview = lines.slice(0, 2);
  const shown = expanded ? lines : preview;

  return (
    <div className="mt-6 max-w-2xl text-slate-300 leading-relaxed text-justify">
      {shown.map((line, i) => {
        const isBullet = line.startsWith("- ");
        const content = isBullet ? line.replace(/^- /, "") : line;

        let rendered: React.ReactNode = content;
        if (isBullet && content.includes(":")) {
          const idx = content.indexOf(":");
          const head = content.slice(0, idx + 1);
          const tail = content.slice(idx + 1);
          rendered = (
            <>
              <strong className="text-slate-200">{head}</strong>
              {tail}
            </>
          );
        }

        return (
          <p
            key={i}
            className={`mb-3 text-sm sm:text-base leading-7 sm:leading-8 text-justify ${
              isBullet ? "pl-4 -indent-4 text-slate-400" : ""
            }`}
          >
            {rendered}
          </p>
        );
      })}

      {lines.length > 2 && (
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