import type { Metadata } from "next";
import { sections, totalProblems } from "@/lib/content";
import PracticeHub from "@/components/PracticeHub";

export const metadata: Metadata = {
  title: "Практика",
  description:
    "Все задачи по математике в одном месте: варианты ответа, пошаговые подсказки и полный разбор.",
};

export default function PracticePage() {
  const data = sections.map((s) => ({
    slug: s.slug,
    title: s.title.ru,
    problems: s.problems,
  }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight">Практика</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted">
        Все {totalProblems()} задач в одном месте. Фильтруй по разделу и
        сложности, выбирай вариант ответа, открывай подсказки, если застрял, и
        разбирай решение после верного ответа. Прогресс сохраняется.
      </p>
      <div className="mt-8">
        <PracticeHub data={data} />
      </div>
    </div>
  );
}