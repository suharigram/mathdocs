import type { Section } from "../types";
import { ch, formula, note, p, prob, topic } from "./helpers";

export const optimization: Section = {
  slug: "optimization",
  title: { en: "Optimization", ru: "Оптимизация" },
  tagline: {
    en: "Finding the best under constraints",
    ru: "Поиск наилучшего при ограничениях",
  },
  description: {
    en: "Optimization minimizes or maximizes objectives: gradient methods for smooth problems, Lagrange multipliers and KKT for constraints, simplex for linear programs. Convexity is the dividing line between tractable and hard.",
    ru: "Оптимизация минимизирует или максимизирует целевые функции: градиентные методы для гладких задач, множители Лагранжа и KKT для ограничений, симплекс-метод для линейных программ. Выпуклость — граница между решаемым и трудным.",
  },
  topics: [
    topic("unconstrained", "Unconstrained Optimization", "Безусловная оптимизация", [
      p(
        "Critical points satisfy ∇f = 0; the Hessian decides min, max, or saddle. Gradient descent iterates xₖ₊₁ = xₖ − α∇f(xₖ); the step size α controls speed and stability.",
        "Критические точки удовлетворяют ∇f = 0; гессиан решает, минимум это, максимум или седло. Градиентный спуск итерирует xₖ₊₁ = xₖ − α∇f(xₖ); шаг α управляет скоростью и устойчивостью.",
      ),
      formula(
        "\\mathbf{x}_{k+1} = \\mathbf{x}_k - \\alpha \\nabla f(\\mathbf{x}_k)",
        "xₖ₊₁ = xₖ − α·∇f(xₖ)",
        "Gradient descent",
        "Градиентный спуск",
      ),
    ]),
    topic("constrained", "Constraints: Lagrange and KKT", "Ограничения: Лагранж и KKT", [
      p(
        "At a constrained extremum the objective's gradient is parallel to the constraint's: ∇f = λ∇g. With inequalities, the Karush–Kuhn–Tucker conditions add complementary slackness.",
        "В условном экстремуме градиент цели параллелен градиенту ограничения: ∇f = λ∇g. При неравенствах условия Каруша–Куна–Таккера добавляют дополняющую нежёсткость.",
      ),
      formula(
        "\\nabla f = \\lambda \\nabla g, \\qquad g(\\mathbf{x}) = 0",
        "∇f = λ∇g;   g(x) = 0",
        "Lagrange multiplier condition",
        "Условие множителей Лагранжа",
      ),
    ]),
    topic("linear-programming", "Linear Programming", "Линейное программирование", [
      p(
        "A linear objective over a polytope attains its optimum at a vertex. The simplex method walks vertices; duality pairs every maximization with a bounding minimization.",
        "Линейная цель на многограннике достигает оптимума в вершине. Симплекс-метод обходит вершины; двойственность сопоставляет каждой максимизации ограничивающую минимизацию.",
      ),
      formula(
        "\\max\\ c^T x \\quad \\text{s.t. } Ax \\le b,\\ x \\ge 0",
        "max cᵀx при Ax ≤ b, x ≥ 0",
      ),
    ]),
    topic("convexity", "Convexity", "Выпуклость", [
      p(
        "A function is convex when chords lie above the graph. For convex problems every local minimum is global — the property that makes large-scale optimization reliable. Jensen's inequality generalizes the chord condition.",
        "Функция выпукла, если хорды лежат выше графика. В выпуклых задачах каждый локальный минимум глобален — свойство, делающее крупномасштабную оптимизацию надёжной. Неравенство Йенсена обобщает условие хорды.",
      ),
      formula(
        "f(\\theta x + (1-\\theta)y) \\le \\theta f(x) + (1-\\theta)f(y)",
        "f(θx + (1 − θ)y) ≤ θf(x) + (1 − θ)f(y)",
      ),
      note(
        "Least squares, LP, and many ML losses are convex; neural network training is not.",
        "Наименьшие квадраты, ЛП и многие функции потерь ML выпуклы; обучение нейросетей — нет.",
      ),
    ]),
    topic("newton-methods", "Newton and Quasi-Newton Methods", "Методы Ньютона и квазиньютоновские", [
      p(
        "Newton's method uses the Hessian for quadratic convergence near the solution; BFGS builds Hessian approximations from gradients — the default of smooth optimization.",
        "Метод Ньютона использует гессиан для квадратичной сходимости вблизи решения; BFGS строит приближения гессиана по градиентам — стандарт гладкой оптимизации.",
      ),
      formula(
        "\\mathbf{x}_{k+1} = \\mathbf{x}_k - [\\nabla^2 f]^{-1}\\nabla f",
        "xₖ₊₁ = xₖ − [∇²f]⁻¹∇f",
      ),
    ]),
    topic("interior-point", "Interior Point Methods", "Методы внутренней точки", [
      p(
        "Barrier functions keep iterates inside the feasible region; following the central path solves LPs and convex programs in polynomial time (Karmarkar and successors).",
        "Барьерные функции удерживают итерации внутри допустимой области; следование центральному пути решает ЛП и выпуклые программы за полиномиальное время (Кармаркар и преемники).",
      ),
      formula(
        "\\min\\ c^Tx - \\mu\\sum_i \\ln(b_i - a_i^Tx)",
        "min cᵀx − μ·Σ ln(bᵢ − aᵢᵀx)",
        "Logarithmic barrier subproblem",
        "Подзадача с логарифмическим барьером",
      ),
    ]),
    topic("integer-combinatorial", "Integer and Combinatorial Optimization", "Целочисленная и комбинаторная оптимизация", [
      p(
        "Integer programs are NP-hard in general: branch-and-bound, cutting planes, and relaxations attack them. Classic problems: knapsack, traveling salesman, scheduling, matching.",
        "Целочисленные программы NP-трудны в общем случае: ветви-и-границы, отсекающие плоскости и релаксации атакуют их. Классические задачи: рюкзак, коммивояжёр, расписания, паросочетания.",
      ),
      note(
        "LP relaxation bounds the integer optimum; total unimodularity makes some problems (flows, matchings) integral for free.",
        "ЛП-релаксация ограничивает целочисленный оптимум; полная унимодулярность делает некоторые задачи (потоки, паросочетания) целочисленными бесплатно.",
      ),
    ]),
    topic("stochastic-optimization", "Stochastic Optimization and SGD", "Стохастическая оптимизация и SGD", [
      p(
        "When objectives are expectations, stochastic gradient descent uses noisy gradient samples — the engine of machine learning. Momentum, Adam, and learning-rate schedules tame the noise.",
        "Когда цели — ожидания, стохастический градиентный спуск использует шумные выборки градиента — двигатель машинного обучения. Моментум, Adam и расписания шага укрощают шум.",
      ),
      formula(
        "\\theta_{k+1} = \\theta_k - \\alpha_k \\nabla f_{i_k}(\\theta_k)",
        "θₖ₊₁ = θₖ − αₖ∇fᵢₖ(θₖ)",
        "SGD update",
        "Шаг SGD",
      ),
    ]),
  ],
  problems: [
    prob(
      "op1", "easy",
      "Minimize f(x) = x² − 4x + 5.",
      "Минимизируйте f(x) = x² − 4x + 5.",
      "x = 2, f = 1",
      "x = 2, f = 1",
      "f′ = 2x − 4 = 0 gives x = 2; f(2) = 4 − 8 + 5 = 1. f″ = 2 > 0 confirms a minimum.",
      "f′ = 2x − 4 = 0 даёт x = 2; f(2) = 4 − 8 + 5 = 1. f″ = 2 > 0 подтверждает минимум.",
      {
        choices: [
          ch("x = 2, f = 1", true, "Верно: f′ = 2x − 4 = 0 даёт x = 2, f(2) = 1, f″ = 2 > 0."),
          ch("x = −2, f = 17", false, "Ошибка знака при решении 2x − 4 = 0: x = 2, а не −2."),
          ch("x = 2, f = 9", false, "Ты потерял слагаемое −4x: f(2) = 4 − 8 + 5 = 1, а не 4 + 5."),
          ch("x = 4, f = 5", false, "Вершина параболы в x = −b/(2a) = 4/2 = 2, а не в x = 4."),
        ],
        hints: [
          "Найди критическую точку: приравняй производную f′(x) = 2x − 4 к нулю.",
          "Получишь x = 2; подставь в f: f(2) = 4 − 8 + 5.",
          "f″ = 2 > 0 — это минимум.",
        ],
      },
    ),
    prob(
      "op2", "easy",
      "Gradient descent on f(x) = x² from x₀ = 3 with α = 0.1: find x₁.",
      "Градиентный спуск для f(x) = x² из x₀ = 3 с α = 0,1: найдите x₁.",
      "2.4",
      "2,4",
      "f′(3) = 6; x₁ = 3 − 0.1·6 = 2.4.",
      "f′(3) = 6; x₁ = 3 − 0,1·6 = 2,4.",
      {
        choices: [
          ch("2,4", true, "Верно: x₁ = 3 − 0,1·6 = 2,4."),
          ch("3,6", false, "Ошибка знака: градиентный спуск идёт против градиента, x₁ = x₀ − α·f′(x₀), а не плюс."),
          ch("2,7", false, "Ты потерял множитель 2 в производной: f′(x) = 2x, поэтому f′(3) = 6, а не 3."),
          ch("0,6", false, "Это только величина шага α·f′(x₀); нужно вычесть её из x₀ = 3."),
        ],
        hints: [
          "Шаг градиентного спуска: x₁ = x₀ − α·f′(x₀).",
          "Для f(x) = x² производная f′(x) = 2x, значит f′(3) = 6.",
          "x₁ = 3 − 0,1·6.",
        ],
      },
    ),
    prob(
      "op3", "medium",
      "Maximize xy subject to x + y = 10 (x, y > 0).",
      "Максимизируйте xy при x + y = 10 (x, y > 0).",
      "x = y = 5, product 25",
      "x = y = 5, произведение 25",
      "Lagrange: (y, x) = λ(1, 1) ⇒ x = y; with x + y = 10, x = y = 5 and xy = 25.",
      "Лагранж: (y, x) = λ(1, 1) ⇒ x = y; при x + y = 10 получаем x = y = 5 и xy = 25.",
      {
        choices: [
          ch("x = y = 5, произведение 25", true, "Верно: из условия Лагранжа x = y, а x + y = 10 даёт x = y = 5 и xy = 25."),
          ch("x = y = 10, произведение 100", false, "Нарушено ограничение: x + y должно равняться 10, а не 20."),
          ch("x = 4, y = 6, произведение 24", false, "Это допустимая точка, но не оптимум: при фиксированной сумме произведение максимально при равных частях."),
          ch("x = y = 5, произведение 10", false, "10 — это сумма x + y; нужно произведение 5·5 = 25."),
        ],
        hints: [
          "Множители Лагранжа: ∇(xy) = (y, x) должно быть параллельно ∇(x + y) = (1, 1).",
          "Отсюда y = x; вместе с x + y = 10 получи x = y = 5.",
          "Вычисли произведение: 5·5 = 25.",
        ],
      },
    ),
    prob(
      "op4", "medium",
      "Maximize 3x + 2y subject to x + y ≤ 4, x, y ≥ 0.",
      "Максимизируйте 3x + 2y при x + y ≤ 4, x, y ≥ 0.",
      "12 at (4, 0)",
      "12 в точке (4, 0)",
      "Check vertices: (0,0) → 0, (0,4) → 8, (4,0) → 12. The optimum is at (4, 0).",
      "Проверяем вершины: (0,0) → 0, (0,4) → 8, (4,0) → 12. Оптимум в (4, 0).",
      {
        choices: [
          ch("12 в точке (4, 0)", true, "Верно: среди вершин максимум 12 достигается в (4, 0)."),
          ch("8 в точке (0, 4)", false, "Это значение в другой вершине; коэффициент при x больше (3 > 2), выгоднее брать x = 4."),
          ch("10 в точке (2, 2)", false, "Оптимум линейной задачи лежит в вершине, а не в середине ребра: 3·2 + 2·2 = 10 < 12."),
          ch("12 в точке (0, 4)", false, "Значение в (0, 4) равно 3·0 + 2·4 = 8, а не 12: точка не соответствует значению."),
        ],
        hints: [
          "Линейная цель на многограннике достигает максимума в вершине допустимой области.",
          "Вершины области x + y ≤ 4, x, y ≥ 0: (0,0), (4,0), (0,4).",
          "Вычисли 3x + 2y в каждой: 0, 12, 8 — выбери наибольшее.",
        ],
      },
    ),
    prob(
      "op5", "hard",
      "Minimize x² + y² subject to x + y = 1.",
      "Минимизируйте x² + y² при x + y = 1.",
      "(1/2, 1/2), value 1/2",
      "(1/2, 1/2), значение 1/2",
      "Lagrange: (2x, 2y) = λ(1,1) ⇒ x = y = 1/2; value 1/4 + 1/4 = 1/2. Geometrically: nearest point of the line to the origin.",
      "Лагранж: (2x, 2y) = λ(1,1) ⇒ x = y = 1/2; значение 1/4 + 1/4 = 1/2. Геометрически: ближайшая к началу координат точка прямой.",
      {
        choices: [
          ch("(1/2, 1/2), значение 1/2", true, "Верно: x = y = 1/2, значение 1/4 + 1/4 = 1/2 — ближайшая к началу координат точка прямой."),
          ch("(1, 0), значение 1", false, "Это допустимая точка, но не минимум: 1 > 1/2, оптимум при x = y."),
          ch("(1/2, 1/2), значение 1/4", false, "Ты посчитал только x²: значение — сумма x² + y² = 1/4 + 1/4 = 1/2."),
          ch("(1, 1), значение 2", false, "Нарушено ограничение: x + y = 2, а должно быть 1."),
        ],
        hints: [
          "Условие Лагранжа: ∇(x² + y²) = (2x, 2y) параллелен ∇(x + y) = (1, 1).",
          "Значит x = y; из x + y = 1 получи x = y = 1/2.",
          "Значение: (1/2)² + (1/2)² = 1/2. Геометрически это ближайшая к началу координат точка прямой.",
        ],
      },
    ),
  ],
};
