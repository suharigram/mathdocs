import type { Section } from "../types";
import { ch, formula, list, note, p, prob, topic } from "./helpers";

export const realAnalysis: Section = {
  slug: "real-analysis",
  title: { en: "Real Analysis", ru: "Действительный анализ" },
  tagline: {
    en: "Rigorous foundations of calculus",
    ru: "Строгие основания анализа",
  },
  description: {
    en: "Real analysis rebuilds calculus on rigorous foundations: the completeness of the real numbers, epsilon-delta definitions, the Riemann integral, and the subtle difference between pointwise and uniform convergence.",
    ru: "Действительный анализ перестраивает исчисление на строгих основаниях: полнота действительных чисел, определения на языке ε-δ, интеграл Римана и тонкое различие между поточечной и равномерной сходимостью.",
  },
  topics: [
    topic("completeness", "Real Numbers and Completeness", "Действительные числа и полнота", [
      p(
        "The defining property of R is completeness: every nonempty set bounded above has a least upper bound (supremum). This single axiom separates R from Q and makes limits work.",
        "Определяющее свойство R — полнота: каждое непустое ограниченное сверху множество имеет точную верхнюю грань (супремум). Эта аксиома отличает R от Q и обеспечивает работу пределов.",
      ),
      formula(
        "\\sup S \\text{ exists for every bounded-above } S \\neq \\varnothing",
        "sup S существует для любого непустого ограниченного сверху S",
      ),
      note(
        "Consequences: the Archimedean property, density of Q in R, and the nested-interval principle.",
        "Следствия: свойство Архимеда, плотность Q в R и принцип вложенных отрезков.",
      ),
    ]),
    topic("epsilon-delta", "Limits and Continuity, Rigorously", "Пределы и непрерывность строго", [
      p(
        "The epsilon-delta definition makes “arbitrarily close” precise. Continuous functions on closed bounded intervals attain maxima and minima and take every intermediate value.",
        "Определение ε-δ делает «сколь угодно близко» точным. Непрерывные функции на замкнутых ограниченных отрезках достигают максимума и минимума и принимают все промежуточные значения.",
      ),
      formula(
        "\\forall \\varepsilon > 0\\; \\exists \\delta > 0:\\; |x - a| < \\delta \\Rightarrow |f(x) - L| < \\varepsilon",
        "∀ε > 0 ∃δ > 0: |x − a| < δ ⇒ |f(x) − L| < ε",
      ),
      list(
        ["Extreme Value Theorem: continuous on [a,b] ⇒ attains max and min", "Теорема Вейерштрасса: непрерывна на [a,b] ⇒ достигает максимума и минимума"],
        ["Intermediate Value Theorem: takes every value between f(a) and f(b)", "Теорема о промежуточном значении: принимает все значения между f(a) и f(b)"],
      ),
    ]),
    topic("riemann", "The Riemann Integral", "Интеграл Римана", [
      p(
        "Partition the interval, bound the function on each piece, and squeeze upper and lower sums together. A bounded function is Riemann integrable exactly when its discontinuities form a null set.",
        "Разобьём отрезок, ограничим функцию на каждом куске и сожмём верхние и нижние суммы. Ограниченная функция интегрируема по Риману тогда и только тогда, когда её разрывы образуют множество меры ноль.",
      ),
      formula(
        "\\underline{\\int} f = \\overline{\\int} f \\;\\Leftrightarrow\\; f \\text{ Riemann integrable}",
        "нижний интеграл = верхний интеграл  ⇔  f интегрируема по Риману",
      ),
    ]),
    topic("uniform-convergence", "Sequences of Functions", "Последовательности функций", [
      p(
        "Pointwise convergence can destroy continuity; uniform convergence preserves it and allows swapping limits with integrals. The Weierstrass M-test certifies uniform convergence of series.",
        "Поточечная сходимость может разрушить непрерывность; равномерная сохраняет её и позволяет менять местами предел и интеграл. Признак Вейерштрасса гарантирует равномерную сходимость рядов.",
      ),
      formula(
        "\\sup_x |f_n(x) - f(x)| \\to 0 \\quad \\text{(uniform convergence)}",
        "sup |fₙ(x) − f(x)| → 0   (равномерная сходимость)",
      ),
      note(
        "If |fₙ(x)| ≤ Mₙ for all x and Σ Mₙ converges, then Σ fₙ converges uniformly (M-test).",
        "Если |fₙ(x)| ≤ Mₙ для всех x и Σ Mₙ сходится, то Σ fₙ сходится равномерно (M-признак).",
      ),
    ]),
    topic("sequences-series-real", "Sequences, Bolzano–Weierstrass, Cauchy", "Последовательности, Больцано–Вейерштрасс, Коши", [
      p(
        "Monotone bounded sequences converge. Bolzano–Weierstrass: every bounded sequence has a convergent subsequence. Cauchy's criterion characterizes convergence without knowing the limit — completeness in action.",
        "Монотонные ограниченные последовательности сходятся. Больцано–Вейерштрасс: у каждой ограниченной последовательности есть сходящаяся подпоследовательность. Критерий Коши характеризует сходимость без знания предела — полнота в действии.",
      ),
      formula(
        "\\forall \\varepsilon\\, \\exists N:\\; m,n > N \\Rightarrow |a_m - a_n| < \\varepsilon",
        "∀ε ∃N: m, n > N ⇒ |aₘ − aₙ| < ε",
        "Cauchy criterion",
        "Критерий Коши",
      ),
    ]),
    topic("differentiation-theory", "Differentiation Theory and Taylor's Theorem", "Теория дифференцирования и теорема Тейлора", [
      p(
        "Differentiability implies continuity, not conversely (|x| at 0). Darboux: derivatives have the intermediate value property. Taylor's theorem with remainder quantifies polynomial approximation.",
        "Дифференцируемость влечёт непрерывность, но не наоборот (|x| в 0). Дарбу: производные обладают свойством промежуточного значения. Теорема Тейлора с остатком количественно оценивает многочленное приближение.",
      ),
      formula(
        "f(x) = \\sum_{k=0}^{n}\\frac{f^{(k)}(a)}{k!}(x-a)^k + \\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-a)^{n+1}",
        "f(x) = Σ f⁽ᵏ⁾(a)/k!·(x − a)ᵏ + f⁽ⁿ⁺¹⁾(ξ)/(n + 1)!·(x − a)ⁿ⁺¹",
        "Taylor's theorem (Lagrange remainder)",
        "Теорема Тейлора (остаток в форме Лагранжа)",
      ),
    ]),
    topic("metric-spaces", "Metric Spaces and Compactness", "Метрические пространства и компактность", [
      p(
        "A metric abstracts distance. In metric spaces compactness, sequential compactness, and completeness + total boundedness coincide. Continuous images of compact sets are compact; contractions have unique fixed points (Banach).",
        "Метрика абстрагирует расстояние. В метрических пространствах компактность, секвенциальная компактность и полнота + вполне ограниченность совпадают. Непрерывные образы компактов компактны; сжатия имеют единственную неподвижную точку (Банах).",
      ),
      formula(
        "d(Tx, Ty) \\le q\\,d(x,y),\\ q < 1 \\;\\Rightarrow\\; \\text{unique fixed point}",
        "d(Tx, Ty) ≤ q·d(x,y), q < 1  ⇒  единственная неподвижная точка",
        "Banach contraction principle",
        "Принцип сжимающих отображений Банаха",
      ),
    ]),
    topic("stone-weierstrass", "Approximation: Stone–Weierstrass", "Аппроксимация: теорема Стоуна–Вейерштрасса", [
      p(
        "Polynomials are dense in C[a,b] (Weierstrass); Stone's generalization: any subalgebra separating points and containing constants is dense. Fourier series give a parallel approximation story in L².",
        "Многочлены плотны в C[a,b] (Вейерштрасс); обобщение Стоуна: любая подалгебра, разделяющая точки и содержащая константы, плотна. Ряды Фурье дают параллельную историю аппроксимации в L².",
      ),
      note(
        "Bernstein polynomials give a constructive probabilistic proof of Weierstrass's theorem.",
        "Многочлены Бернштейна дают конструктивное вероятностное доказательство теоремы Вейерштрасса.",
      ),
    ]),
  ],
  problems: [
    prob(
      "ra1", "easy",
      "Find sup {1 − 1/n : n = 1, 2, 3, …}.",
      "Найдите sup {1 − 1/n : n = 1, 2, 3, …}.",
      "1",
      "1",
      "Terms increase toward 1 but never reach it; 1 is the least upper bound.",
      "Члены растут к 1, но не достигают её; 1 — точная верхняя грань.",
      {
        choices: [
          ch("1", true, "Верно: члены растут к 1, не достигая её; 1 — точная верхняя грань."),
          ch("0", false, "Это первый член (1 − 1/1 = 0), то есть минимум, а не супремум."),
          ch("Не существует", false, "Супремум существует у любого непустого ограниченного сверху множества — даже если максимум не достигается."),
          ch("1/2", false, "Это второй член (1 − 1/2); последовательность растёт дальше, к 1."),
        ],
        hints: [
          "Выпиши несколько членов: 0, 1/2, 2/3, 3/4, … — они растут.",
          "Все члены меньше 1, но сколь угодно близки к 1 при больших n.",
          "Супремум — наименьшая верхняя грань; здесь это 1 (максимум не достигается).",
        ],
      },
    ),
    prob(
      "ra2", "easy",
      "Is f(x) = |x| continuous at 0?",
      "Непрерывна ли f(x) = |x| в точке 0?",
      "Yes",
      "Да",
      "||x| − 0| = |x| < ε whenever |x − 0| < δ = ε. (It is not differentiable at 0, but continuity holds.)",
      "||x| − 0| = |x| < ε при |x − 0| < δ = ε. (В 0 она не дифференцируема, но непрерывность есть.)",
      {
        choices: [
          ch("Да", true, "Верно: ||x| − 0| = |x| < ε при |x| < δ = ε — непрерывность есть."),
          ch("Нет", false, "Непрерывность и дифференцируемость — разные свойства: |x| не дифференцируема в 0, но непрерывна."),
          ch("Только справа", false, "Модуль непрерывен с обеих сторон: предел слева и справа равен 0 = f(0)."),
          ch("Не определена в 0", false, "|0| = 0 — функция определена в нуле."),
        ],
        hints: [
          "Непрерывность в 0: предел f(x) при x → 0 должен равняться f(0).",
          "f(0) = |0| = 0; при x → 0 и слева, и справа |x| → 0.",
          "На языке ε-δ: возьми δ = ε, тогда |x| < δ ⇒ ||x| − 0| < ε.",
        ],
      },
    ),
    prob(
      "ra3", "medium",
      "Prove that √2 is irrational.",
      "Докажите, что √2 иррационально.",
      "Irrational — proof by contradiction",
      "Иррационально — доказательство от противного",
      "Assume √2 = p/q in lowest terms. Then p² = 2q², so p is even, p = 2k; then q² = 2k², so q is even — contradicting lowest terms.",
      "Пусть √2 = p/q — несократимая дробь. Тогда p² = 2q², значит p чётно, p = 2k; тогда q² = 2k², значит q чётно — противоречие с несократимостью.",
      {
        choices: [
          ch("Иррационально — доказательство от противного", true, "Верно: предполагаем √2 = p/q несократимой, выводим чётность p и q — противоречие."),
          ch("Рационально: √2 ≈ 1,4142 — конечная десятичная дробь", false, "Приближение 1,4142 — не точное значение; десятичная запись √2 бесконечна и непериодична."),
          ch("Рационально: √2 = 4/2", false, "4/2 = 2, а 2² = 4 ≠ 2 — это не √2."),
          ch("Рационально: корень из любого целого числа рационален", false, "Неверно: √2, √3, √5 и т.д. иррациональны; рациональны лишь корни из полных квадратов."),
        ],
        hints: [
          "Докажи от противного: предположи, что √2 = p/q — несократимая дробь.",
          "Возведи в квадрат: p² = 2q², значит p² чётно, а тогда и p чётно (p = 2k).",
          "Подставь: q² = 2k² — значит и q чётно; противоречие с несократимостью.",
        ],
      },
    ),
    prob(
      "ra4", "medium",
      "Does fₙ(x) = xⁿ converge uniformly on [0,1]?",
      "Сходится ли fₙ(x) = xⁿ равномерно на [0,1]?",
      "No",
      "Нет",
      "The pointwise limit is 0 on [0,1) and 1 at x = 1 — discontinuous. A uniform limit of continuous functions must be continuous.",
      "Поточечный предел равен 0 на [0,1) и 1 при x = 1 — разрывен. Равномерный предел непрерывных функций обязан быть непрерывным.",
      {
        choices: [
          ch("Нет", true, "Верно: поточечный предел разрывен, а равномерный предел непрерывных функций обязан быть непрерывным."),
          ch("Да", false, "Поточечная сходимость есть, но равномерной нет: sup|fₙ − f| = 1 не стремится к 0."),
          ch("Да, по признаку Вейерштрасса", false, "M-признак применяется к рядам с суммируемой мажорантой; здесь sup|fₙ − f| не стремится к нулю."),
          ch("Сходимость зависит от x", false, "Равномерность — свойство на всём отрезке сразу; поточечный предел разрывен, значит равномерной сходимости нет."),
        ],
        hints: [
          "Найди поточечный предел: при x ∈ [0,1) xⁿ → 0, а при x = 1 xⁿ = 1.",
          "Предел разрывен в точке 1, хотя каждая fₙ непрерывна.",
          "Равномерный предел непрерывных функций непрерывен — значит, сходимость не равномерна.",
        ],
      },
    ),
    prob(
      "ra5", "hard",
      "Show that f(x) = x² is not uniformly continuous on R.",
      "Покажите, что f(x) = x² не равномерно непрерывна на R.",
      "Not uniformly continuous",
      "Не равномерно непрерывна",
      "Take xₙ = n + 1/n, yₙ = n. Then |xₙ − yₙ| = 1/n → 0, but |xₙ² − yₙ²| = 2 + 1/n² ≥ 2, so no single δ works for ε = 1.",
      "Возьмём xₙ = n + 1/n, yₙ = n. Тогда |xₙ − yₙ| = 1/n → 0, но |xₙ² − yₙ²| = 2 + 1/n² ≥ 2, поэтому единого δ для ε = 1 нет.",
      {
        choices: [
          ch("Не равномерно непрерывна", true, "Верно: пары xₙ = n + 1/n, yₙ = n сближаются, а |xₙ² − yₙ²| ≥ 2 — единого δ нет."),
          ch("Равномерно непрерывна, ведь x² непрерывна", false, "Обычная непрерывность не влечёт равномерную на неограниченном R: крутизна x² растёт с |x|."),
          ch("Равномерно непрерывна по теореме Кантора", false, "Теорема Кантора требует компактного отрезка [a,b]; R не компактен."),
          ch("Равномерно непрерывна, так как производная существует", false, "Существование производной недостаточно: 2x не ограничена на R, что и ломает равномерность."),
        ],
        hints: [
          "Равномерная непрерывность: одно δ должно работать для всех пар точек сразу.",
          "Возьми xₙ = n + 1/n и yₙ = n: расстояние |xₙ − yₙ| = 1/n → 0.",
          "Но |xₙ² − yₙ²| = 2 + 1/n² ≥ 2 — для ε = 1 единого δ не существует.",
        ],
      },
    ),
  ],
};
