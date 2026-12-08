import type {
  Bilingual,
  Block,
  Choice,
  Difficulty,
  Problem,
  Topic,
} from "../types";

export const bi = (en: string, ru: string): Bilingual => ({ en, ru });

export const p = (en: string, ru: string): Block => ({
  type: "p",
  text: bi(en, ru),
});

export const formula = (
  latex: string,
  unicode: string,
  captionEn?: string,
  captionRu?: string,
): Block => ({
  type: "formula",
  latex,
  unicode,
  caption: captionEn && captionRu ? bi(captionEn, captionRu) : undefined,
});

export const list = (...items: [string, string][]): Block => ({
  type: "list",
  items: items.map(([en, ru]) => bi(en, ru)),
});

export const note = (en: string, ru: string): Block => ({
  type: "note",
  text: bi(en, ru),
});

export const example = (
  problemEn: string,
  problemRu: string,
  steps: [string, string][],
  answerEn: string,
  answerRu: string,
): Block => ({
  type: "example",
  problem: bi(problemEn, problemRu),
  steps: steps.map(([en, ru]) => bi(en, ru)),
  answer: bi(answerEn, answerRu),
});

export const topic = (
  id: string,
  titleEn: string,
  titleRu: string,
  blocks: Block[],
): Topic => ({ id, title: bi(titleEn, titleRu), blocks });

export const ch = (text: string, correct: boolean, feedback?: string): Choice => ({
  text,
  correct,
  feedback,
});

export interface ProblemExtra {
  choices?: Choice[];
  hints?: string[];
}

export const prob = (
  id: string,
  difficulty: Difficulty,
  questionEn: string,
  questionRu: string,
  answerEn: string,
  answerRu: string,
  solutionEn: string,
  solutionRu: string,
  extra?: ProblemExtra,
): Problem => ({
  id,
  difficulty,
  question: bi(questionEn, questionRu),
  answer: bi(answerEn, answerRu),
  solution: bi(solutionEn, solutionRu),
  choices: extra?.choices,
  hints: extra?.hints,
});