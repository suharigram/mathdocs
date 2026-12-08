import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { pdfPath, sections } from "@/lib/content";
import { sectionGlyphs } from "@/lib/section-meta";

export const metadata: Metadata = {
  title: "Загрузки",
  description:
    "Скачайте справочник по математике в PDF на русском и английском. Все файлы хранятся локально вместе с сайтом.",
};

function fileSize(slug: string, lang: "en" | "ru"): string {
  try {
    const file = path.join(process.cwd(), "public", "pdfs", `${slug}-${lang}.pdf`);
    const bytes = fs.statSync(file).size;
    return `${Math.round(bytes / 1024)} КБ`;
  } catch {
    return "—";
  }
}

export default function DownloadsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight">Загрузки</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted">
        Каждый раздел доступен в PDF на русском и английском: теория, формулы и
        все задачи с ответами и решениями. Файлы лежат локально в{" "}
        <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-sm text-brand">
          public/pdfs/
        </code>{" "}
        — без внешних сервисов, после скачивания сеть не нужна.
      </p>

      <div className="mt-8 overflow-x-auto rounded-lg border border-line">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead>
            <tr className="border-b border-line bg-surface font-mono text-xs uppercase tracking-wider text-muted">
              <th className="px-4 py-3 font-semibold">Раздел</th>
              <th className="px-4 py-3 font-semibold">PDF на русском</th>
              <th className="px-4 py-3 font-semibold">PDF на английском</th>
            </tr>
          </thead>
          <tbody>
            {sections.map((s) => (
              <tr
                key={s.slug}
                className="border-b border-line last:border-0 hover:bg-surface"
              >
                <td className="px-4 py-3">
                  <Link
                    href={`/sections/${s.slug}`}
                    className="flex items-center gap-2.5 font-medium text-ink hover:text-brand-dark"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded border border-line bg-bg font-mono text-xs font-semibold text-brand">
                      {sectionGlyphs[s.slug]}
                    </span>
                    {s.title.ru}
                  </Link>
                </td>
                {(["ru", "en"] as const).map((lang) => (
                  <td key={lang} className="px-4 py-3">
                    <a
                      href={pdfPath(s.slug, lang)}
                      download
                      className="inline-flex items-center gap-1.5 rounded-md border border-line bg-raised px-3 py-1.5 font-mono text-xs font-semibold text-ink transition-colors hover:border-brand/60 hover:text-brand-dark"
                    >
                      ↓ {lang === "ru" ? "Русский" : "English"}
                      <span className="font-normal text-muted">
                        · {fileSize(s.slug, lang)}
                      </span>
                    </a>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-6 text-sm text-muted">
        PDF заново генерируются из контента сайта командой{" "}
        <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-brand">
          npm run pdfs
        </code>
        .
      </p>
    </div>
  );
}