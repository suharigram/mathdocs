import type { Section } from "../types";
import { ch, formula, list, note, p, prob, topic } from "./helpers";

export const discreteMathematics: Section = {
  slug: "discrete-mathematics",
  title: { en: "Discrete Mathematics", ru: "Дискретная математика" },
  tagline: {
    en: "Logic, sets, combinatorics, and graphs",
    ru: "Логика, множества, комбинаторика и графы",
  },
  description: {
    en: "Discrete mathematics studies countable, separated structures rather than continuous ones. It is the mathematical backbone of computer science: logic, algorithms, graphs, and proof techniques.",
    ru: "Дискретная математика изучает счётные, раздельные структуры, а не непрерывные. Это математический фундамент информатики: логика, алгоритмы, графы и методы доказательств.",
  },
  topics: [
    topic("logic-sets", "Logic and Sets", "Логика и множества", [
      p(
        "A proposition is a statement that is true or false. Connectives AND (∧), OR (∨), NOT (¬) build compound statements. Sets collect objects; union, intersection, and complement combine them.",
        "Высказывание — утверждение, которое истинно или ложно. Связки И (∧), ИЛИ (∨), НЕ (¬) строят составные утверждения. Множества собирают объекты; объединение, пересечение и дополнение комбинируют их.",
      ),
      formula(
        "\\neg(A \\land B) = \\neg A \\lor \\neg B, \\qquad \\neg(A \\lor B) = \\neg A \\land \\neg B",
        "¬(A ∧ B) = ¬A ∨ ¬B;   ¬(A ∨ B) = ¬A ∧ ¬B",
        "De Morgan's laws",
        "Законы де Моргана",
      ),
      formula(
        "|A \\cup B| = |A| + |B| - |A \\cap B|",
        "|A ∪ B| = |A| + |B| − |A ∩ B|",
        "Inclusion–exclusion for two sets",
        "Формула включений–исключений для двух множеств",
      ),
      note(
        "A set with n elements has exactly 2ⁿ subsets, including the empty set and itself.",
        "Множество из n элементов имеет ровно 2ⁿ подмножеств, включая пустое и само себя.",
      ),
    ]),
    topic("combinatorics", "Combinatorics", "Комбинаторика", [
      p(
        "The rule of product multiplies the numbers of independent choices; the rule of sum adds the numbers of disjoint cases. The binomial theorem expands powers of a sum using combinations.",
        "Правило произведения перемножает числа независимых выборов; правило суммы складывает числа непересекающихся случаев. Бином Ньютона раскрывает степени суммы через сочетания.",
      ),
      formula(
        "(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k",
        "(a + b)^n = Σ C(n, k)·a^(n−k)·b^k,  k = 0…n",
        "Binomial theorem",
        "Бином Ньютона",
      ),
      list(
        ["Permutations of n distinct objects: n!", "Перестановки n различных объектов: n!"],
        ["With repeated objects (n₁ of one kind, n₂ of another…): n!/(n₁!·n₂!·…)", "С повторами (n₁ одного вида, n₂ другого…): n!/(n₁!·n₂!·…)"],
      ),
    ]),
    topic("graphs", "Graph Theory", "Теория графов", [
      p(
        "A graph is a set of vertices joined by edges. The degree of a vertex counts its incident edges. A tree is a connected graph without cycles; a graph with n vertices is a tree exactly when it has n − 1 edges and is connected.",
        "Граф — множество вершин, соединённых рёбрами. Степень вершины — число инцидентных ей рёбер. Дерево — связный граф без циклов; связный граф с n вершинами является деревом тогда и только тогда, когда у него n − 1 ребро.",
      ),
      formula(
        "\\sum_{v} \\deg(v) = 2|E|",
        "Σ deg(v) = 2|E|",
        "Handshaking lemma",
        "Лемма о рукопожатиях",
      ),
      note(
        "An Eulerian circuit (traversing every edge once) exists exactly when the graph is connected and every vertex has even degree.",
        "Эйлеров цикл (обход каждого ребра ровно раз) существует тогда и только тогда, когда граф связен и степени всех вершин чётны.",
      ),
    ]),
    topic("induction", "Mathematical Induction", "Математическая индукция", [
      p(
        "To prove a statement for all natural numbers: verify the base case, then prove that truth at n implies truth at n + 1. The domino effect carries the proof to infinity.",
        "Чтобы доказать утверждение для всех натуральных чисел: проверьте базу, затем докажите, что истинность при n влечёт истинность при n + 1. «Эффект домино» переносит доказательство в бесконечность.",
      ),
      formula(
        "1 + 2 + \\cdots + n = \\frac{n(n+1)}{2}",
        "1 + 2 + … + n = n(n + 1)/2",
        "Classic induction example",
        "Классический пример индукции",
      ),
      list(
        ["Base: n = 1 gives 1 = 1·2/2 ✓", "База: n = 1 даёт 1 = 1·2/2 ✓"],
        ["Step: add (n + 1) to n(n+1)/2 to get (n+1)(n+2)/2", "Шаг: прибавив (n + 1) к n(n+1)/2, получаем (n+1)(n+2)/2"],
      ),
    ]),
    topic("recurrences", "Recurrences and Generating Functions", "Рекуррентности и производящие функции", [
      p(
        "Recurrences define sequences from previous terms. Linear recurrences with constant coefficients are solved via characteristic roots — the Fibonacci sequence grows like φⁿ. Generating functions encode sequences as power series, turning recurrences into algebra.",
        "Рекуррентности задают последовательности через предыдущие члены. Линейные рекуррентности с постоянными коэффициентами решаются через характеристические корни — последовательность Фибоначчи растёт как φⁿ. Производящие функции кодируют последовательности степенными рядами, превращая рекуррентности в алгебру.",
      ),
      formula(
        "F_n = F_{n-1} + F_{n-2}, \\qquad F_n = \\frac{\\varphi^n - \\psi^n}{\\sqrt{5}}",
        "Fₙ = Fₙ₋₁ + Fₙ₋₂;   Fₙ = (φⁿ − ψⁿ)/√5",
        "Fibonacci recurrence and Binet's formula (φ = (1+√5)/2)",
        "Рекуррентность Фибоначчи и формула Бине (φ = (1+√5)/2)",
      ),
      formula(
        "G(x) = \\sum_{n \\ge 0} a_n x^n",
        "G(x) = Σ aₙxⁿ",
        "Ordinary generating function",
        "Обычная производящая функция",
      ),
    ]),
    topic("relations", "Relations and Orders", "Отношения и порядки", [
      p(
        "A relation is a set of pairs. Equivalence relations (reflexive, symmetric, transitive) partition sets into classes; partial orders (reflexive, antisymmetric, transitive) organize hierarchies — divisibility, subsets, precedence.",
        "Отношение — множество пар. Отношения эквивалентности (рефлексивные, симметричные, транзитивные) разбивают множества на классы; частичные порядки (рефлексивные, антисимметричные, транзитивные) организуют иерархии — делимость, подмножества, предшествование.",
      ),
      note(
        "Congruence mod n is an equivalence relation; its classes are exactly the residues Zₙ.",
        "Сравнение по модулю n — отношение эквивалентности; его классы — в точности вычеты Zₙ.",
      ),
    ]),
    topic("functions-pigeonhole", "Functions and the Pigeonhole Principle", "Функции и принцип Дирихле", [
      p(
        "Injections preserve distinctness, surjections cover the target, bijections pair perfectly. The pigeonhole principle: n + 1 objects in n boxes force a shared box — simple yet devastating in proofs.",
        "Инъекции сохраняют различие, сюръекции покрывают цель, биекции спаривают идеально. Принцип Дирихле: n + 1 объект в n ящиках вынуждает общий ящик — прост, но сокрушителен в доказательствах.",
      ),
      formula(
        "|A| > |B| \\;\\Rightarrow\\; \\text{no injection } A \\to B",
        "|A| > |B|  ⇒  нет инъекции A → B",
      ),
    ]),
    topic("boolean-algebra", "Boolean Algebra and Circuits", "Булева алгебра и схемы", [
      p(
        "Boolean algebra manipulates 0/1 with AND, OR, NOT; every expression has a truth table and a logic-circuit realization. Simplification (Karnaugh maps) minimizes hardware.",
        "Булева алгебра оперирует 0/1 через И, ИЛИ, НЕ; каждое выражение имеет таблицу истинности и реализацию логической схемой. Упрощение (карты Карно) минимизирует аппаратуру.",
      ),
      formula(
        "A \\land (B \\lor C) = (A \\land B) \\lor (A \\land C)",
        "A ∧ (B ∨ C) = (A ∧ B) ∨ (A ∧ C)",
        "Distributivity",
        "Дистрибутивность",
      ),
    ]),
    topic("automata", "Automata and Formal Languages", "Автоматы и формальные языки", [
      p(
        "Finite automata recognize regular languages; pushdown automata recognize context-free ones; Turing machines recognize the recursively enumerable. The Chomsky hierarchy organizes grammar power.",
        "Конечные автоматы распознают регулярные языки; магазинные — контекстно-свободные; машины Тьюринга — рекурсивно перечислимые. Иерархия Хомского упорядочивает силу грамматик.",
      ),
      note(
        "Regular expressions, lexical analyzers, and protocol validators are finite automata in production.",
        "Регулярные выражения, лексические анализаторы и валидаторы протоколов — конечные автоматы в продакшене.",
      ),
    ]),
    topic("complexity", "Algorithms and Complexity", "Алгоритмы и сложность", [
      p(
        "Big-O describes growth: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ). P vs NP asks whether checking a solution quickly implies finding one quickly — the central open problem of computer science.",
        "Big-O описывает рост: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ). P против NP спрашивает, влечёт ли быстрая проверка решения быстрое его нахождение — центральная открытая проблема информатики.",
      ),
      formula(
        "T(n) = O(f(n)) \\;\\Leftrightarrow\\; T(n) \\le C f(n) \\text{ for large } n",
        "T(n) = O(f(n))  ⇔  T(n) ≤ C·f(n) при больших n",
      ),
    ]),
  ],
  problems: [
    prob(
      "d1", "easy",
      "How many subsets does a set with 4 elements have?",
      "Сколько подмножеств у множества из 4 элементов?",
      "16",
      "16",
      "Each element is either in or out: 2⁴ = 16.",
      "Каждый элемент либо входит, либо нет: 2⁴ = 16.",
      {
        choices: [
          ch("16", true, "Верно: каждый из 4 элементов независимо входит или нет: 2⁴ = 16."),
          ch("8", false, "Это 2·4, а выборы независимы: число подмножеств — 2⁴, не 2·4."),
          ch("15", false, "Ты исключил пустое множество — оно тоже подмножество и входит в подсчёт."),
          ch("4", false, "Это число элементов множества, а не число его подмножеств."),
        ],
        hints: [
          "Подмножество задаётся выбором: для каждого элемента — включать его или нет.",
          "У каждого из 4 элементов 2 варианта, выборы независимы.",
          "По правилу произведения: 2·2·2·2 = 2⁴.",
        ],
      },
    ),
    prob(
      "d2", "easy",
      "A graph has vertex degrees 3, 3, 2, 2, 2. How many edges does it have?",
      "Степени вершин графа равны 3, 3, 2, 2, 2. Сколько в нём рёбер?",
      "6",
      "6",
      "Sum of degrees = 12 = 2|E|, so |E| = 6.",
      "Сумма степеней = 12 = 2|E|, значит |E| = 6.",
      {
        choices: [
          ch("6", true, "Верно: сумма степеней 12 = 2|E|, значит |E| = 6."),
          ch("12", false, "Это сумма степеней: каждое ребро посчитано дважды, нужно разделить на 2."),
          ch("5", false, "Это число вершин, а не рёбер."),
          ch("3", false, "Сумму степеней делят на 2, а не на 4: каждое ребро имеет ровно два конца."),
        ],
        hints: [
          "Вспомни лемму о рукопожатиях: сумма степеней всех вершин равна 2|E|.",
          "Сложи степени: 3 + 3 + 2 + 2 + 2 = 12.",
          "Каждое ребро учтено у двух вершин, поэтому |E| = 12/2.",
        ],
      },
    ),
    prob(
      "d3", "medium",
      "How many distinct arrangements are there of the letters of the word LEVEL?",
      "Сколько различных перестановок букв слова LEVEL?",
      "30",
      "30",
      "5 letters with L twice and E twice: 5!/(2!·2!) = 120/4 = 30.",
      "5 букв, L дважды и E дважды: 5!/(2!·2!) = 120/4 = 30.",
      {
        choices: [
          ch("30", true, "Верно: 5!/(2!·2!) = 120/4 = 30."),
          ch("120", false, "Это 5! без учёта повторов: перестановки одинаковых L и E не дают новых слов."),
          ch("60", false, "Ты поделил только на один 2! — повтораются и L, и E, делить нужно на 2!·2!."),
          ch("15", false, "Лишнее деление: буква V встречается один раз, её повторять не нужно."),
        ],
        hints: [
          "Если бы все 5 букв были различны, перестановок было бы 5! = 120.",
          "В слове LEVEL буквы L и E встречаются по два раза: перестановки одинаковых букв ничего не меняют.",
          "Раздели 120 на 2! за L и ещё на 2! за E.",
        ],
      },
    ),
    prob(
      "d4", "medium",
      "Compute 1 + 2 + … + 100.",
      "Вычислите 1 + 2 + … + 100.",
      "5050",
      "5050",
      "By the sum formula: 100·101/2 = 5050. (Gauss's trick: pair 1+100, 2+99, … — fifty pairs of 101.)",
      "По формуле суммы: 100·101/2 = 5050. (Приём Гаусса: пары 1+100, 2+99, … — пятьдесят пар по 101.)",
      {
        choices: [
          ch("5050", true, "Верно: 100·101/2 = 5050."),
          ch("5000", false, "Это 100·100/2: в формуле n(n+1)/2 второй множитель — 101, а не 100."),
          ch("10100", false, "Это 100·101 без деления на 2."),
          ch("4950", false, "Это сумма 1 + … + 99: ты потерял последнее слагаемое 100."),
        ],
        hints: [
          "Сумма 1 + 2 + … + n равна n(n+1)/2.",
          "Приём Гаусса: сложи первое с последним (1+100), второе с предпоследним (2+99) — каждая пара даёт 101.",
          "Таких пар 50: 50·101.",
        ],
      },
    ),
    prob(
      "d5", "hard",
      "How many three-digit numbers have all digits distinct?",
      "Сколько трёхзначных чисел имеют все различные цифры?",
      "648",
      "648",
      "First digit: 9 choices (1–9). Second: 9 (0–9 except the first). Third: 8. Total: 9·9·8 = 648.",
      "Первая цифра: 9 вариантов (1–9). Вторая: 9 (0–9 кроме первой). Третья: 8. Итого: 9·9·8 = 648.",
      {
        choices: [
          ch("648", true, "Верно: 9·9·8 = 648."),
          ch("720", false, "Это 10·9·8 — разрешён ноль на первом месте, но трёхзначное число не начинается с 0."),
          ch("900", false, "Это 10·10·9: не учтены ни запрет ведущего нуля, ни различие первой и второй цифр."),
          ch("504", false, "Это 9·8·7 — как будто ноль запрещён и на втором месте; на второй позиции ноль допустим."),
        ],
        hints: [
          "Выбирай цифры по позициям и перемножай числа вариантов.",
          "Первая цифра: 1–9, то есть 9 вариантов (ноль не может быть ведущим).",
          "Вторая: любая из 10 цифр кроме первой — 9 вариантов; третья: кроме двух использованных — 8.",
        ],
      },
    ),
    prob(
      "d6", "medium",
      "With F₀ = 0, F₁ = 1 and Fₙ = Fₙ₋₁ + Fₙ₋₂, find F₇.",
      "При F₀ = 0, F₁ = 1 и Fₙ = Fₙ₋₁ + Fₙ₋₂ найдите F₇.",
      "13",
      "13",
      "Sequence: 0, 1, 1, 2, 3, 5, 8, 13 — F₇ = 13.",
      "Последовательность: 0, 1, 1, 2, 3, 5, 8, 13 — F₇ = 13.",
      {
        choices: [
          ch("13", true, "Верно: 0, 1, 1, 2, 3, 5, 8, 13 — F₇ = 13."),
          ch("8", false, "Это F₆: следи за индексацией, ведь F₀ = 0, а не F₁."),
          ch("21", false, "Это F₈ — ты сделал лишний шаг рекуррентности."),
          ch("12", false, "Проверь сложение: F₇ = F₆ + F₅ = 8 + 5 = 13."),
        ],
        hints: [
          "Выписывай последовательность по правилу Fₙ = Fₙ₋₁ + Fₙ₋₂, начиная с F₀ = 0, F₁ = 1.",
          "Получается 0, 1, 1, 2, 3, 5, 8, … — каждый член равен сумме двух предыдущих.",
          "Следи за индексами: F₆ = 8, следующий член F₇ = 8 + 5.",
        ],
      },
    ),
  ],
};
