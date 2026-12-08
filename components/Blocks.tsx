import type { Block } from "@/lib/types";
import Formula from "./Formula";

export default function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return (
              <p key={i} className="leading-relaxed text-body">
                {b.text.ru}
              </p>
            );
          case "formula":
            return (
              <figure key={i}>
                <Formula latex={b.latex} />
                {b.caption && (
                  <figcaption className="mt-1.5 text-center text-xs text-muted">
                    {b.caption.ru}
                  </figcaption>
                )}
              </figure>
            );
          case "list":
            return (
              <ul key={i} className="space-y-1.5">
                {b.items.map((item, j) => (
                  <li key={j} className="flex gap-2.5 leading-relaxed">
                    <span className="mt-0.5 text-brand">•</span>
                    <span>{item.ru}</span>
                  </li>
                ))}
              </ul>
            );
          case "note":
            return (
              <div
                key={i}
                className="rounded-r-md border-l-2 border-brand bg-brand-light px-4 py-3 text-sm leading-relaxed text-body"
              >
                <span className="font-mono font-semibold text-brand">
                  заметка:{" "}
                </span>
                {b.text.ru}
              </div>
            );
          case "example":
            return (
              <div
                key={i}
                className="overflow-hidden rounded-lg border border-line bg-surface"
              >
                <div className="border-b border-line bg-raised px-4 py-2.5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-brand">
                    пример
                  </p>
                  <p className="mt-1 text-[15px] font-medium leading-relaxed text-ink">
                    {b.problem.ru}
                  </p>
                </div>
                <ol className="space-y-2 px-4 py-3">
                  {b.steps.map((s, j) => (
                    <li key={j} className="flex gap-2.5 text-sm leading-relaxed">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-brand/40 font-mono text-xs font-bold text-brand">
                        {j + 1}
                      </span>
                      <span className="text-body">{s.ru}</span>
                    </li>
                  ))}
                </ol>
                <div className="border-t border-line bg-brand-light px-4 py-2.5">
                  <p className="text-sm leading-relaxed">
                    <span className="font-mono font-semibold text-brand">
                      ответ:{" "}
                    </span>
                    <span className="font-medium text-ink">{b.answer.ru}</span>
                  </p>
                </div>
              </div>
            );
        }
      })}
    </div>
  );
}