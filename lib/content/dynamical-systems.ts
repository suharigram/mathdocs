import type { Section } from "../types";
import { ch, formula, note, p, prob, topic } from "./helpers";

export const dynamicalSystems: Section = {
  slug: "dynamical-systems",
  title: { en: "Dynamical Systems & Chaos", ru: "Динамические системы и хаос" },
  tagline: {
    en: "Evolution, stability, and sensitive dependence",
    ru: "Эволюция, устойчивость и чувствительная зависимость",
  },
  description: {
    en: "Dynamical systems study how states evolve under repeated maps or differential equations. Fixed points and stability organize the picture; beyond them lie period doubling, strange attractors, and deterministic chaos.",
    ru: "Динамические системы изучают эволюцию состояний под действием повторных отображений или дифференциальных уравнений. Неподвижные точки и устойчивость упорядочивают картину; за ними — удвоение периода, странные аттракторы и детерминированный хаос.",
  },
  topics: [
    topic("fixed-points", "Fixed Points and Stability", "Неподвижные точки и устойчивость", [
      p(
        "For the iteration xₙ₊₁ = f(xₙ), a fixed point satisfies f(x*) = x*. It attracts nearby orbits when |f′(x*)| < 1 and repels them when |f′(x*)| > 1.",
        "Для итерации xₙ₊₁ = f(xₙ) неподвижная точка удовлетворяет f(x*) = x*. Она притягивает близкие орбиты при |f′(x*)| < 1 и отталкивает при |f′(x*)| > 1.",
      ),
      formula(
        "f(x^*) = x^*, \\qquad |f'(x^*)| < 1 \\Rightarrow \\text{stable}",
        "f(x*) = x*;   |f′(x*)| < 1 ⇒ устойчива",
      ),
    ]),
    topic("logistic", "The Logistic Map", "Логистическое отображение", [
      p(
        "xₙ₊₁ = r·xₙ(1 − xₙ) is a one-line model of population growth. As r increases: fixed point → 2-cycle → 4-cycle → … → chaos near r ≈ 3.57. The period-doubling cascade is universal (Feigenbaum constant).",
        "xₙ₊₁ = r·xₙ(1 − xₙ) — однострочная модель роста популяции. С ростом r: неподвижная точка → 2-цикл → 4-цикл → … → хаос вблизи r ≈ 3,57. Каскад удвоений периода универсален (постоянная Фейгенбаума).",
      ),
      formula(
        "x_{n+1} = r x_n (1 - x_n)",
        "xₙ₊₁ = r·xₙ(1 − xₙ)",
      ),
    ]),
    topic("continuous", "Continuous Systems and Phase Portraits", "Непрерывные системы и фазовые портреты", [
      p(
        "For ẋ = f(x), equilibria are zeros of f. Linearization (eigenvalues of the Jacobian) classifies them: nodes, saddles, spirals, centers. Limit cycles are isolated periodic orbits.",
        "Для ẋ = f(x) равновесия — нули f. Линеаризация (собственные значения якобиана) классифицирует их: узлы, сёдла, фокусы, центры. Предельные циклы — изолированные периодические орбиты.",
      ),
      formula(
        "\\dot{\\mathbf{x}} = \\mathbf{f}(\\mathbf{x}), \\qquad \\mathbf{f}(\\mathbf{x}^*) = 0",
        "ẋ = f(x);   f(x*) = 0",
      ),
    ]),
    topic("chaos", "Chaos and Lyapunov Exponents", "Хаос и показатели Ляпунова", [
      p(
        "Chaos means sensitive dependence on initial conditions: nearby orbits separate exponentially, measured by a positive Lyapunov exponent. The Lorenz system's butterfly attractor is the icon.",
        "Хаос — чувствительная зависимость от начальных условий: близкие орбиты расходятся экспоненциально, что измеряется положительным показателем Ляпунова. Аттрактор-бабочка системы Лоренца — икона области.",
      ),
      formula(
        "|\\delta x(t)| \\approx |\\delta x(0)|\\,e^{\\lambda t}, \\qquad \\lambda > 0 \\Rightarrow \\text{chaos}",
        "|δx(t)| ≈ |δx(0)|·e^(λt);   λ > 0 ⇒ хаос",
      ),
      note(
        "Deterministic ≠ predictable: chaos needs no randomness, only nonlinear stretching and folding.",
        "Детерминированность ≠ предсказуемость: хаосу не нужна случайность, только нелинейное растяжение и складывание.",
      ),
    ]),
    topic("bifurcations", "Bifurcations", "Бифуркации", [
      p(
        "Bifurcations are qualitative changes as parameters vary: saddle-node creates/annihilates equilibria, pitchfork breaks symmetry, Hopf births a limit cycle. The logistic map's period doubling is a cascade of flip bifurcations.",
        "Бифуркации — качественные изменения при изменении параметров: седло-узел создаёт/уничтожает равновесия, вилка ломает симметрию, Хопф рождает предельный цикл. Удвоение периода логистического отображения — каскад бифуркаций удвоения.",
      ),
      formula(
        "\\dot{x} = r + x^2 \\quad \\text{(saddle-node normal form)}",
        "ẋ = r + x²   (нормальная форма седло-узла)",
      ),
    ]),
    topic("poincare-bendixson", "Planar Systems: Poincaré–Bendixson", "Плоские системы: Пуанкаре–Бендиксон", [
      p(
        "In the plane, bounded orbits must approach an equilibrium or a periodic orbit — no chaos in 2D continuous systems. Index theory and Dulac's criterion rule out cycles.",
        "На плоскости ограниченные орбиты обязаны приближаться к равновесию или периодической орбите — хаоса в двумерных непрерывных системах нет. Теория индекса и критерий Дюлака исключают циклы.",
      ),
      note(
        "Chaos needs at least 3 dimensions for flows (Lorenz), or 1 dimension for noninvertible maps (logistic).",
        "Хаосу нужно минимум 3 измерения для потоков (Лоренц) или 1 измерение для необратимых отображений (логистическое).",
      ),
    ]),
    topic("ergodic", "Ergodic Theory", "Эргодическая теория", [
      p(
        "Ergodic systems explore their space uniformly: time averages equal space averages (Birkhoff). Mixing is stronger; entropy (Kolmogorov–Sinai) measures information production.",
        "Эргодические системы равномерно обходят пространство: временные средние равны пространственным (Биркгоф). Перемешивание сильнее; энтропия (Колмогорова–Синая) измеряет производство информации.",
      ),
      formula(
        "\\lim_{T\\to\\infty}\\frac{1}{T}\\int_0^T f(\\varphi_t x)\\,dt = \\int f\\,d\\mu",
        "lim (1/T)∫₀ᵀ f(φₜx) dt = ∫ f dμ",
        "Birkhoff ergodic theorem",
        "Эргодическая теорема Биркгофа",
      ),
    ]),
    topic("hamiltonian", "Hamiltonian Systems and KAM", "Гамильтоновы системы и КАМ", [
      p(
        "Hamiltonian flows preserve phase volume (Liouville) and energy. Integrable systems foliate into tori; KAM theory says most tori survive small perturbations — stability islands amid chaos.",
        "Гамильтоновы потоки сохраняют фазовый объём (Лиувилль) и энергию. Интегрируемые системы расслаиваются на торы; КАМ-теория утверждает, что большинство торов переживает малые возмущения — острова устойчивости среди хаоса.",
      ),
      formula(
        "\\dot{q} = \\frac{\\partial H}{\\partial p}, \\qquad \\dot{p} = -\\frac{\\partial H}{\\partial q}",
        "q̇ = ∂H/∂p;   ṗ = −∂H/∂q",
        "Hamilton's equations",
        "Уравнения Гамильтона",
      ),
    ]),
  ],
  problems: [
    prob(
      "ds1", "easy",
      "Find the fixed points of f(x) = x².",
      "Найдите неподвижные точки f(x) = x².",
      "0 and 1",
      "0 и 1",
      "x² = x ⇒ x(x − 1) = 0.",
      "x² = x ⇒ x(x − 1) = 0.",
      {
        choices: [
          ch("0 и 1", true, "Верно: x² = x ⇒ x(x − 1) = 0, корни 0 и 1."),
          ch("Только 0", false, "Ты потерял корень x = 1: ведь 1² = 1, единица тоже неподвижна."),
          ch("Только 1", false, "Ты потерял корень x = 0: ведь 0² = 0, ноль тоже неподвижен."),
          ch("0 и −1", false, "Проверь: (−1)² = 1 ≠ −1; второй корень уравнения x(x − 1) = 0 — это 1."),
        ],
        hints: [
          "Неподвижная точка удовлетворяет уравнению f(x) = x.",
          "Запиши x² = x и перенеси всё в одну сторону: x² − x = 0.",
          "Разложи на множители: x(x − 1) = 0 — корни 0 и 1.",
        ],
      },
    ),
    prob(
      "ds2", "easy",
      "Is the fixed point 0 of f(x) = x/2 stable?",
      "Устойчива ли неподвижная точка 0 отображения f(x) = x/2?",
      "Yes — |f′(0)| = 1/2 < 1",
      "Да — |f′(0)| = 1/2 < 1",
      "Each iteration halves the distance to 0, so orbits converge to it.",
      "Каждая итерация вдвое уменьшает расстояние до 0, поэтому орбиты сходятся к ней.",
      {
        choices: [
          ch("Да — |f′(0)| = 1/2 < 1", true, "Верно: |f′(0)| = 1/2 < 1, каждая итерация вдвое уменьшает расстояние до 0."),
          ch("Нет — |f′(0)| = 1/2 < 1", false, "Условие верное, но вывод наоборот: при |f′(x*)| < 1 точка притягивает, а не отталкивает."),
          ch("Да — f′(0) = 2 > 1", false, "Производная f(x) = x/2 равна 1/2, а не 2; и при |f′| > 1 точка была бы неустойчива."),
          ch("Нет — точка 0 не неподвижная", false, "f(0) = 0/2 = 0, значит 0 — неподвижная точка, и притом устойчивая."),
        ],
        hints: [
          "Проверь сначала, что 0 неподвижна: f(0) = 0.",
          "Критерий устойчивости: |f′(x*)| < 1 — притягивает, |f′(x*)| > 1 — отталкивает.",
          "f′(x) = 1/2 всюду; каждая итерация вдвое уменьшает расстояние до 0 — орбиты сходятся.",
        ],
      },
    ),
    prob(
      "ds3", "medium",
      "For the logistic map with r = 2 and x₀ = 0.3, compute x₁.",
      "Для логистического отображения с r = 2 и x₀ = 0,3 вычислите x₁.",
      "0.42",
      "0,42",
      "x₁ = 2·0.3·0.7 = 0.42.",
      "x₁ = 2·0,3·0,7 = 0,42.",
      {
        choices: [
          ch("0,42", true, "Верно: x₁ = 2·0,3·(1 − 0,3) = 2·0,3·0,7 = 0,42."),
          ch("0,6", false, "Это 2·0,3 — ты забыл множитель (1 − x₀) = 0,7."),
          ch("0,21", false, "Это 0,3·0,7 без множителя r = 2."),
          ch("0,18", false, "Это 2·0,3·0,3 — ты взял x₀ вместо (1 − x₀) = 0,7."),
        ],
        hints: [
          "Логистическое отображение: xₙ₊₁ = r·xₙ·(1 − xₙ).",
          "Подставь r = 2 и x₀ = 0,3: x₁ = 2·0,3·(1 − 0,3).",
          "Вычисли: 1 − 0,3 = 0,7, затем 2·0,3·0,7 = 0,42.",
        ],
      },
    ),
    prob(
      "ds4", "medium",
      "Find and classify the equilibrium of ẋ = −3x.",
      "Найдите и классифицируйте равновесие уравнения ẋ = −3x.",
      "x = 0, stable",
      "x = 0, устойчиво",
      "f(x) = −3x vanishes at 0; f′(0) = −3 < 0, so solutions x(t) = x₀e^(−3t) decay to it.",
      "f(x) = −3x обращается в ноль в 0; f′(0) = −3 < 0, поэтому решения x(t) = x₀e^(−3t) затухают к нему.",
      {
        choices: [
          ch("x = 0, устойчиво", true, "Верно: f′(0) = −3 < 0, решения x(t) = x₀e^(−3t) затухают к нулю."),
          ch("x = 0, неустойчиво", false, "Знак производной отрицательный: f′(0) = −3 < 0 — равновесие притягивает, а не отталкивает."),
          ch("x = −3, устойчиво", false, "Ты приравнял x к коэффициенту; равновесие — нуль f: −3x = 0 даёт x = 0."),
          ch("x = 3, неустойчиво", false, "Равновесие ищут из −3x = 0, это x = 0; и оно устойчиво, так как f′(0) = −3 < 0."),
        ],
        hints: [
          "Равновесие непрерывной системы ẋ = f(x) — это нуль f.",
          "Реши −3x = 0: равновесие x = 0.",
          "Линеаризация: f′(0) = −3 < 0, решения x₀e^(−3t) затухают — равновесие устойчиво.",
        ],
      },
    ),
    prob(
      "ds5", "hard",
      "For f(x) = 2x(1 − x), find the nonzero fixed point and its stability.",
      "Для f(x) = 2x(1 − x) найдите ненулевую неподвижную точку и её устойчивость.",
      "x* = 1/2; superstable (f′(x*) = 0)",
      "x* = 1/2; сверхустойчива (f′(x*) = 0)",
      "2x(1−x) = x gives x = 1/2. f′(x) = 2 − 4x, so f′(1/2) = 0: convergence is faster than geometric (superstable).",
      "2x(1−x) = x даёт x = 1/2. f′(x) = 2 − 4x, значит f′(1/2) = 0: сходимость быстрее геометрической (сверхустойчивость).",
      {
        choices: [
          ch("x* = 1/2; сверхустойчива (f′(x*) = 0)", true, "Верно: f′(x) = 2 − 4x, f′(1/2) = 0 — сходимость быстрее геометрической."),
          ch("x* = 1/2; неустойчива", false, "Точка найдена верно, но f′(1/2) = 0 < 1: она притягивает, причём сверхустойчиво."),
          ch("x* = 1; устойчива", false, "f(1) = 2·1·0 = 0 ≠ 1, единица не неподвижна; ненулевая точка — x = 1/2."),
          ch("x* = 1/2; устойчива, но не сверхустойчива", false, "f′(1/2) = 2 − 4·(1/2) = 0: нулевая производная означает именно сверхустойчивость."),
        ],
        hints: [
          "Реши уравнение неподвижности 2x(1 − x) = x и отбрось корень x = 0.",
          "Получишь x* = 1/2; теперь найди производную f′(x) = 2 − 4x.",
          "f′(1/2) = 0: нулевая производная означает сверхустойчивость.",
        ],
      },
    ),
  ],
};
