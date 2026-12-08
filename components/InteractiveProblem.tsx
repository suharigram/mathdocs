"use client";

import { useState } from "react";
import type { Problem } from "@/lib/types";

const difficultyStyles: Record<Problem["difficulty"], string> = {
  easy: "bg-emerald-400/10 text-emerald-400 border-emerald-400/30",
  medium: "bg-amber/10 text-amber border-amber/30",
  hard: "bg-red-400/10 text-red-400 border-red-400/30",
};

const difficultyLabels: Record<Problem["difficulty"], string> = {
  easy: "лёгкая",
  medium: "средняя",
  hard: "сложная",
};

const choiceLetters = ["А", "Б", "В", "Г", "Д", "Е"];

export default function InteractiveProblem({
  problem,
  index,
  sectionLabel,
  solved,
  onSolved,
}: {
  problem: Problem;
  index: number;
  sectionLabel?: string;
  solved?: boolean;
  onSolved?: (id: string) => void;
}) {
  const choices = problem.choices ?? [];
  const hints = problem.hints ?? [];
  const hasChoices = choices.length > 0;

  const [picked, setPicked] = useState<number | null>(null);
  const [wrongPicks, setWrongPicks] = useState<number[]>([]);
  const [hintsShown, setHintsShown] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);

  const isCorrect =
    hasChoices && picked !== null && choices[picked]?.correct === true;

  function pick(i: number) {
    if (isCorrect) return;
    setPicked(i);
    if (choices[i].correct) {
      onSolved?.(problem.id);
    } else {
      setWrongPicks((prev) => (prev.includes(i) ? prev : [...prev, i]));
    }
  }

  const pickedFeedback =
    picked !== null ? choices[picked]?.feedback : undefined;

  return (
    <article className="rounded-lg border border-line bg-surface p-5 transition-colors hover:border-line-strong">
      <div className="mb-3 flex flex-wrap items-center gap-2 font-mono text-[13px]">
        <span className="font-semibold text-ink">задача {index + 1}</span>
        {sectionLabel && (
          <span className="text-xs text-faint">· {sectionLabel}</span>
        )}
        {solved && (
          <span className="text-xs font-semibold text-emerald-400">
            ✓ решено
          </span>
        )}
        <span
          className={`ml-auto rounded border px-2 py-0.5 text-xs font-medium ${difficultyStyles[problem.difficulty]}`}
        >
          {difficultyLabels[problem.difficulty]}
        </span>
      </div>

      <p className="text-[15px] leading-relaxed text-body">
        {problem.question.ru}
      </p>

      {hasChoices ? (
        <div className="mt-4 space-y-2">
          {choices.map((c, i) => {
            const pickedCorrect = isCorrect && picked === i;
            const pickedWrong = wrongPicks.includes(i) && !isCorrect;
            const locked = isCorrect;
            let cls =
              "border-line bg-raised text-ink hover:border-brand/60 hover:bg-surface";
            if (pickedCorrect)
              cls = "border-emerald-400/60 bg-emerald-400/10 text-emerald-300";
            else if (pickedWrong)
              cls = "border-red-400/50 bg-red-400/10 text-red-300";
            else if (locked) cls = "border-line bg-raised text-faint";
            return (
              <button
                key={i}
                type="button"
                disabled={locked}
                onClick={() => pick(i)}
                className={`flex w-full items-start gap-3 rounded-md border px-3.5 py-2.5 text-left text-[14px] leading-relaxed transition-colors disabled:cursor-default ${cls}`}
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-current font-mono text-xs font-bold">
                  {choiceLetters[i]}
                </span>
                <span>{c.text}</span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="mt-4 flex flex-wrap gap-2 font-mono text-[13px]">
          <button
            type="button"
            onClick={() => {
              setShowAnswer((v) => !v);
              if (!showAnswer) onSolved?.(problem.id);
            }}
            className={`rounded-md px-3.5 py-1.5 font-semibold transition-colors ${
              showAnswer
                ? "bg-brand text-bg hover:bg-brand-dark"
                : "bg-ink text-bg hover:bg-white"
            }`}
          >
            {showAnswer ? "скрыть ответ" : "показать ответ"}
          </button>
          <button
            type="button"
            onClick={() => setShowSolution((v) => !v)}
            className={`rounded-md border px-3.5 py-1.5 font-semibold transition-colors ${
              showSolution
                ? "border-brand bg-brand-light text-brand-dark"
                : "border-line bg-raised text-ink hover:border-line-strong"
            }`}
          >
            {showSolution ? "скрыть решение" : "показать решение"}
          </button>
        </div>
      )}

      {hasChoices && !isCorrect && picked !== null && pickedFeedback && (
        <div className="mt-3 rounded-md border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm leading-relaxed text-red-200">
          <span className="font-mono font-semibold text-red-300">
            не совсем:{" "}
          </span>
          {pickedFeedback}
        </div>
      )}

      {hasChoices && hints.length > 0 && !isCorrect && (
        <div className="mt-3">
          {hintsShown > 0 && (
            <ol className="mb-2 space-y-1.5">
              {hints.slice(0, hintsShown).map((h, i) => (
                <li
                  key={i}
                  className="flex gap-2.5 rounded-md border border-brand/20 bg-brand-light px-3.5 py-2 text-sm leading-relaxed text-body"
                >
                  <span className="font-mono text-xs font-bold text-brand">
                    {i + 1}.
                  </span>
                  <span>{h}</span>
                </li>
              ))}
            </ol>
          )}
          {hintsShown < hints.length && (
            <button
              type="button"
              onClick={() => setHintsShown((n) => n + 1)}
              className="rounded-md border border-brand/40 bg-brand-light px-3.5 py-1.5 font-mono text-[13px] font-semibold text-brand-dark transition-colors hover:border-brand"
            >
              💡 подсказка {hintsShown + 1} из {hints.length}
            </button>
          )}
        </div>
      )}

      {isCorrect && (
        <div className="mt-3 rounded-md border border-emerald-400/30 bg-emerald-400/10 px-4 py-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-wide text-emerald-400">
            верно!
          </p>
          {pickedFeedback && (
            <p className="mt-1 text-sm leading-relaxed text-emerald-100">
              {pickedFeedback}
            </p>
          )}
          <button
            type="button"
            onClick={() => setShowSolution((v) => !v)}
            className="mt-2 rounded-md border border-emerald-400/40 px-3 py-1 font-mono text-[12px] font-semibold text-emerald-300 transition-colors hover:bg-emerald-400/10"
          >
            {showSolution ? "скрыть разбор" : "показать разбор"}
          </button>
          {showSolution && (
            <p className="mt-2 text-sm leading-relaxed text-body">
              {problem.solution.ru}
            </p>
          )}
        </div>
      )}

      {!hasChoices && showAnswer && (
        <div className="mt-3 rounded-md border border-brand/30 bg-brand-light px-4 py-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-wide text-brand">
            ответ
          </p>
          <p className="mt-1 text-[15px] font-medium text-ink">
            {problem.answer.ru}
          </p>
        </div>
      )}
      {!hasChoices && showSolution && (
        <div className="mt-3 rounded-md border border-line bg-bg px-4 py-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-wide text-muted">
            решение
          </p>
          <p className="mt-1 text-sm leading-relaxed text-body">
            {problem.solution.ru}
          </p>
        </div>
      )}
    </article>
  );
}