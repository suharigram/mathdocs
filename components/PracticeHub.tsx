"use client";

import { useMemo, useState } from "react";
import type { Difficulty, Problem } from "@/lib/types";
import { useProgress } from "@/lib/use-progress";
import InteractiveProblem from "./InteractiveProblem";

interface SectionData {
  slug: string;
  title: string;
  problems: Problem[];
}

const difficulties: { value: Difficulty | "all"; label: string }[] = [
  { value: "all", label: "Все уровни" },
  { value: "easy", label: "Лёгкие" },
  { value: "medium", label: "Средние" },
  { value: "hard", label: "Сложные" },
];

export default function PracticeHub({ data }: { data: SectionData[] }) {
  const [section, setSection] = useState<string>("all");
  const [difficulty, setDifficulty] = useState<Difficulty | "all">("all");
  const { solved, ready, markSolved, reset } = useProgress();

  const total = useMemo(
    () => data.reduce((n, s) => n + s.problems.length, 0),
    [data],
  );
  const solvedTotal = useMemo(
    () =>
      data.reduce(
        (n, s) => n + s.problems.filter((p) => solved.has(p.id)).length,
        0,
      ),
    [data, solved],
  );

  const filtered = useMemo(() => {
    const rows: { problem: Problem; sectionTitle: string; index: number }[] = [];
    for (const s of data) {
      if (section !== "all" && s.slug !== section) continue;
      s.problems.forEach((p, i) => {
        if (difficulty !== "all" && p.difficulty !== difficulty) return;
        rows.push({ problem: p, sectionTitle: s.title, index: i });
      });
    }
    return rows;
  }, [data, section, difficulty]);

  const selectClass =
    "rounded-md border border-line bg-surface px-3 py-2 font-mono text-[13px] font-medium text-ink focus:border-brand focus:outline-none";

  const pct = total ? Math.round((solvedTotal / total) * 100) : 0;

  return (
    <div>
      {ready && (
        <div className="mb-6 rounded-lg border border-line bg-surface px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[13px]">
            <span className="text-muted">
              общий прогресс: решено {solvedTotal} из {total}
            </span>
            <div className="flex items-center gap-3">
              <span className="font-semibold text-brand">{pct}%</span>
              {solvedTotal > 0 && (
                <button
                  type="button"
                  onClick={reset}
                  className="text-xs text-faint transition-colors hover:text-red-400"
                >
                  сбросить
                </button>
              )}
            </div>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-bg">
            <div
              className="h-full rounded-full bg-brand transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <select
          value={section}
          onChange={(e) => setSection(e.target.value)}
          className={selectClass}
          aria-label="Фильтр по разделу"
        >
          <option value="all">Все разделы</option>
          {data.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.title}
            </option>
          ))}
        </select>
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value as Difficulty | "all")}
          className={selectClass}
          aria-label="Фильтр по сложности"
        >
          {difficulties.map((d) => (
            <option key={d.value} value={d.value}>
              {d.label}
            </option>
          ))}
        </select>
        <span className="text-sm text-muted">
          {filtered.length}{" "}
          {filtered.length === 1
            ? "задача"
            : filtered.length >= 2 && filtered.length <= 4
              ? "задачи"
              : "задач"}
        </span>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {filtered.map(({ problem, sectionTitle, index }) => (
          <InteractiveProblem
            key={`${sectionTitle}-${problem.id}`}
            problem={problem}
            index={index}
            sectionLabel={sectionTitle}
            solved={solved.has(problem.id)}
            onSolved={markSolved}
          />
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="mt-10 rounded-lg border border-line bg-surface p-8 text-center text-muted">
          Нет задач, подходящих под выбранные фильтры.
        </p>
      )}
    </div>
  );
}