"use client";

import type { Problem } from "@/lib/types";
import { useProgress } from "@/lib/use-progress";
import InteractiveProblem from "./InteractiveProblem";

export default function ProblemSet({
  problems,
  sectionLabel,
}: {
  problems: Problem[];
  sectionLabel?: string;
}) {
  const { solved, ready, markSolved } = useProgress();
  const solvedCount = problems.filter((p) => solved.has(p.id)).length;
  const pct = problems.length
    ? Math.round((solvedCount / problems.length) * 100)
    : 0;

  return (
    <div>
      {ready && problems.length > 0 && (
        <div className="mb-5 rounded-lg border border-line bg-surface px-4 py-3">
          <div className="flex items-center justify-between font-mono text-[13px]">
            <span className="text-muted">
              решено {solvedCount} из {problems.length}
            </span>
            <span className="font-semibold text-brand">{pct}%</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-bg">
            <div
              className="h-full rounded-full bg-brand transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      )}
      <div className="space-y-4">
        {problems.map((p, i) => (
          <InteractiveProblem
            key={p.id}
            problem={p}
            index={i}
            sectionLabel={sectionLabel}
            solved={solved.has(p.id)}
            onSolved={markSolved}
          />
        ))}
      </div>
    </div>
  );
}