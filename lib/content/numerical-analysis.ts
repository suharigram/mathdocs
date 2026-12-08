import type { Section } from "../types";
import { ch, formula, note, p, prob, topic } from "./helpers";

export const numericalAnalysis: Section = {
  slug: "numerical-analysis",
  title: { en: "Numerical Analysis", ru: "Численные методы" },
  tagline: {
    en: "Algorithms for approximate computation",
    ru: "Алгоритмы приближённых вычислений",
  },
  description: {
    en: "Numerical analysis designs algorithms that solve continuous problems approximately, with controlled error: root finding, interpolation, quadrature, and ODE solvers. Convergence order tells you how fast accuracy improves.",
    ru: "Численные методы строят алгоритмы приближённого решения непрерывных задач с контролируемой погрешностью: поиск корней, интерполяция, квадратуры, решатели ОДУ. Порядок сходимости показывает, как быстро растёт точность.",
  },
  topics: [
    topic("roots", "Root Finding", "Поиск корней", [
      p(
        "Bisection halves a sign-change interval — slow but guaranteed. Newton's method uses tangents and converges quadratically near a simple root; the secant method avoids derivatives.",
        "Бисекция делит пополам отрезок со сменой знака — медленно, но надёжно. Метод Ньютона использует касательные и сходится квадратично вблизи простого корня; метод секущих обходится без производных.",
      ),
      formula(
        "x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}",
        "xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ)",
        "Newton's method",
        "Метод Ньютона",
      ),
    ]),
    topic("interpolation", "Interpolation and Approximation", "Интерполяция и аппроксимация", [
      p(
        "Through n + 1 points passes a unique polynomial of degree ≤ n (Lagrange form). High-degree interpolation oscillates (Runge's phenomenon); splines and least squares are the practical alternatives.",
        "Через n + 1 точку проходит единственный многочлен степени ≤ n (форма Лагранжа). Интерполяция высокой степени осциллирует (феномен Рунге); сплайны и наименьшие квадраты — практические альтернативы.",
      ),
      formula(
        "L(x) = \\sum_{i=0}^{n} y_i \\prod_{j \\neq i} \\frac{x - x_j}{x_i - x_j}",
        "L(x) = Σ yᵢ·∏ (x − xⱼ)/(xᵢ − xⱼ)",
        "Lagrange interpolation polynomial",
        "Интерполяционный многочлен Лагранжа",
      ),
    ]),
    topic("quadrature", "Numerical Integration", "Численное интегрирование", [
      p(
        "The trapezoid rule approximates area by trapezoids (error O(h²)); Simpson's rule fits parabolas (error O(h⁴)). Halving the step cuts Simpson's error by about 16.",
        "Правило трапеций приближает площадь трапециями (погрешность O(h²)); правило Симпсона вписывает параболы (погрешность O(h⁴)). Уменьшение шага вдвое режет погрешность Симпсона примерно в 16 раз.",
      ),
      formula(
        "\\int_a^b f \\approx \\frac{h}{3}\\big[f_0 + 4f_1 + 2f_2 + \\cdots + 4f_{n-1} + f_n\\big]",
        "∫ f ≈ (h/3)[f₀ + 4f₁ + 2f₂ + … + 4fₙ₋₁ + fₙ]",
        "Composite Simpson's rule (n even)",
        "Составное правило Симпсона (n чётно)",
      ),
    ]),
    topic("odes", "Numerical ODEs", "Численное решение ОДУ", [
      p(
        "Euler's method steps along the tangent (error O(h)); the classical Runge–Kutta method samples four slopes per step (error O(h⁴)). Stiff problems need implicit methods.",
        "Метод Эйлера шагает вдоль касательной (погрешность O(h)); классический метод Рунге–Кутты берёт четыре наклона за шаг (погрешность O(h⁴)). Жёсткие задачи требуют неявных методов.",
      ),
      formula(
        "y_{n+1} = y_n + h f(t_n, y_n)",
        "yₙ₊₁ = yₙ + h·f(tₙ, yₙ)",
        "Euler's method",
        "Метод Эйлера",
      ),
      note(
        "RK4 weights four slope estimates 1:2:2:1 — the workhorse of scientific computing.",
        "RK4 взвешивает четыре оценки наклона как 1:2:2:1 — рабочая лошадка научных вычислений.",
      ),
    ]),
    topic("floating-point", "Floating Point and Error Analysis", "Плавающая точка и анализ погрешностей", [
      p(
        "Computers use finite precision: machine epsilon ≈ 2.2×10⁻¹⁶ in double. Rounding, cancellation, and conditioning amplify errors; a stable algorithm keeps them under control.",
        "Компьютеры используют конечную точность: машинное эпсилон ≈ 2,2×10⁻¹⁶ в double. Округление, сокращение и обусловленность усиливают ошибки; устойчивый алгоритм держит их под контролем.",
      ),
      formula(
        "\\mathrm{fl}(x) = x(1 + \\delta), \\quad |\\delta| \\le \\varepsilon_{\\text{mach}}",
        "fl(x) = x(1 + δ);   |δ| ≤ ε(маш)",
      ),
    ]),
    topic("linear-systems-numerics", "Numerical Linear Algebra", "Численная линейная алгебра", [
      p(
        "LU with pivoting solves Ax = b in O(n³); the condition number κ(A) = ‖A‖‖A⁻¹‖ predicts error amplification. Iterative methods (Jacobi, Gauss–Seidel, conjugate gradients) handle huge sparse systems.",
        "LU с выбором ведущего элемента решает Ax = b за O(n³); число обусловленности κ(A) = ‖A‖‖A⁻¹‖ предсказывает усиление ошибки. Итерационные методы (Якоби, Гаусс–Зейдель, сопряжённые градиенты) разбирают огромные разреженные системы.",
      ),
      formula(
        "\\kappa(A) = \\|A\\|\\,\\|A^{-1}\\|",
        "κ(A) = ‖A‖·‖A⁻¹‖",
      ),
    ]),
    topic("eigen-numerics", "Eigenvalue Algorithms", "Алгоритмы собственных значений", [
      p(
        "The power method finds the dominant eigenpair; the QR algorithm iterates QR factorizations to reveal the whole spectrum — the workhorse behind eig, SVD, and PageRank.",
        "Степенной метод находит доминирующую собственную пару; QR-алгоритм итерирует QR-разложения, раскрывая весь спектр — рабочая лошадка eig, SVD и PageRank.",
      ),
      formula(
        "A_k = Q_k R_k, \\qquad A_{k+1} = R_k Q_k",
        "Aₖ = QₖRₖ;   Aₖ₊₁ = RₖQₖ",
        "QR iteration",
        "QR-итерация",
      ),
    ]),
    topic("fft", "The Fast Fourier Transform", "Быстрое преобразование Фурье", [
      p(
        "The FFT computes the discrete Fourier transform in O(n log n) instead of O(n²) by divide-and-conquer on roots of unity — enabling signal processing, fast multiplication, and spectral PDE solvers.",
        "БПФ вычисляет дискретное преобразование Фурье за O(n log n) вместо O(n²) разделяй-и-властвуй на корнях из единицы — обеспечивая обработку сигналов, быстрое умножение и спектральные решатели УрЧП.",
      ),
      formula(
        "X_k = \\sum_{n=0}^{N-1} x_n\\,e^{-2\\pi i kn/N}",
        "Xₖ = Σ xₙ·e^(−2πikn/N)",
        "Discrete Fourier transform",
        "Дискретное преобразование Фурье",
      ),
    ]),
  ],
  problems: [
    prob(
      "na1", "easy",
      "One Newton step for f(x) = x² − 2 starting at x₀ = 1.",
      "Один шаг Ньютона для f(x) = x² − 2 из x₀ = 1.",
      "1.5",
      "1,5",
      "x₁ = 1 − (1 − 2)/2 = 1 + 0.5 = 1.5.",
      "x₁ = 1 − (1 − 2)/2 = 1 + 0,5 = 1,5.",
      {
        choices: [
          ch("1,5", true, "Верно: x₁ = 1 − (−1)/2 = 1,5."),
          ch("0,5", false, "Ошибка знака: f(1) = −1, поэтому x₁ = 1 − (−1)/2 = 1 + 0,5, а не 1 − 0,5."),
          ch("2", false, "Ты забыл разделить на производную: x₁ = x₀ − f(x₀)/f′(x₀), а f′(1) = 2."),
          ch("√2 ≈ 1,414", false, "Это точный корень уравнения, но один шаг Ньютона даёт лишь приближение 1,5."),
        ],
        hints: [
          "Шаг Ньютона: x₁ = x₀ − f(x₀)/f′(x₀).",
          "Вычисли f(1) = 1 − 2 = −1 и f′(x) = 2x, то есть f′(1) = 2.",
          "Подставь: x₁ = 1 − (−1)/2 = 1 + 0,5.",
        ],
      },
    ),
    prob(
      "na2", "easy",
      "Apply the trapezoid rule with one interval to ∫₀¹ x dx.",
      "Примените правило трапеций с одним отрезком к ∫₀¹ x dx.",
      "0.5 (exact here)",
      "0,5 (здесь точно)",
      "(1/2)(f(0) + f(1)) = (1/2)(0 + 1) = 0.5; the rule is exact for linear functions.",
      "(1/2)(f(0) + f(1)) = (1/2)(0 + 1) = 0,5; правило точно для линейных функций.",
      {
        choices: [
          ch("0,5 (здесь точно)", true, "Верно: (1/2)(0 + 1) = 0,5, и для линейной функции правило трапеций точное."),
          ch("1", false, "Ты забыл множитель 1/2: площадь трапеции — (h/2)(f(0) + f(1)), а не просто сумма значений."),
          ch("0,25", false, "Лишний множитель 1/2: ширина отрезка h = 1, и делить на 2 нужно один раз."),
          ch("0,5 (приближённо)", false, "Значение верное, но для линейной функции трапеция точно совпадает с площадью под графиком — погрешности нет."),
        ],
        hints: [
          "Правило трапеций на одном отрезке: (h/2)·(f(a) + f(b)), здесь h = 1.",
          "f(0) = 0 и f(1) = 1, значит площадь (1/2)(0 + 1).",
          "График y = x — прямая, поэтому трапеция даёт точный ответ.",
        ],
      },
    ),
    prob(
      "na3", "medium",
      "Bisection for x² − 2 on [1, 2]: after testing the midpoint, what is the new interval?",
      "Бисекция для x² − 2 на [1, 2]: после проверки середины каков новый отрезок?",
      "[1, 1.5]",
      "[1; 1,5]",
      "f(1.5) = 0.25 > 0 while f(1) < 0, so the root lies in [1, 1.5].",
      "f(1,5) = 0,25 > 0, а f(1) < 0, значит корень лежит в [1; 1,5].",
      {
        choices: [
          ch("[1; 1,5]", true, "Верно: f(1) < 0 и f(1,5) > 0 — смена знака на левой половине."),
          ch("[1,5; 2]", false, "Ты оставил половину без смены знака: f(1,5) > 0 и f(2) > 0, корень там не гарантирован."),
          ch("[1; 2]", false, "Отрезок не сузился: после проверки середины нужно оставить половину со сменой знака."),
          ch("[1; 1,25]", false, "Середина отрезка [1; 2] — это 1,5, а не 1,25: бисекция делит отрезок пополам."),
        ],
        hints: [
          "Бисекция оставляет ту половину отрезка, на концах которой функция меняет знак.",
          "Середина [1; 2] — это 1,5; f(1) = −1 < 0, f(1,5) = 0,25 > 0, f(2) = 2 > 0.",
          "Смена знака происходит между 1 и 1,5 — новый отрезок [1; 1,5].",
        ],
      },
    ),
    prob(
      "na4", "medium",
      "Use Simpson's rule with h = 0.5 to estimate ∫₀¹ x² dx.",
      "Оцените ∫₀¹ x² dx правилом Симпсона с h = 0,5.",
      "1/3 (exact)",
      "1/3 (точно)",
      "(0.5/3)[0 + 4·0.25 + 1] = (1/6)·2 = 1/3; Simpson is exact for polynomials up to degree 3.",
      "(0,5/3)[0 + 4·0,25 + 1] = (1/6)·2 = 1/3; Симпсон точен для многочленов до степени 3.",
      {
        choices: [
          ch("1/3 (точно)", true, "Верно: (0,5/3)[0 + 4·0,25 + 1] = 1/3, и Симпсон точен для многочленов до степени 3."),
          ch("3/8", false, "Это результат правила трапеций с тем же шагом, а не Симпсона."),
          ch("1/4", false, "Ты взял веса 1:2:1 вместо 1:4:1: средняя точка у Симпсона умножается на 4."),
          ch("1", false, "Ты забыл делить на 3: формула (h/3)[f₀ + 4f₁ + f₂], а не h·[...]."),
        ],
        hints: [
          "Узлы при h = 0,5: x = 0; 0,5; 1. Значения f = x²: 0; 0,25; 1.",
          "Правило Симпсона: (h/3)·[f₀ + 4f₁ + f₂].",
          "Подставь: (0,5/3)·[0 + 4·0,25 + 1] = (1/6)·2 = 1/3 — точно, ведь степень многочлена ≤ 3.",
        ],
      },
    ),
    prob(
      "na5", "hard",
      "Euler's method for y′ = y, y(0) = 1, h = 0.1: find y after two steps and compare with e^0.2.",
      "Метод Эйлера для y′ = y, y(0) = 1, h = 0,1: найдите y через два шага и сравните с e^0,2.",
      "y₂ = 1.21 vs e^0.2 ≈ 1.2214",
      "y₂ = 1,21 против e^0,2 ≈ 1,2214",
      "y₁ = 1 + 0.1·1 = 1.1; y₂ = 1.1 + 0.1·1.1 = 1.21. Euler underestimates convex growth; error ≈ 0.011.",
      "y₁ = 1 + 0,1·1 = 1,1; y₂ = 1,1 + 0,1·1,1 = 1,21. Эйлер занижает выпуклый рост; погрешность ≈ 0,011.",
      {
        choices: [
          ch("y₂ = 1,21 против e^0,2 ≈ 1,2214", true, "Верно: y₁ = 1,1, y₂ = 1,21; Эйлер занижает выпуклый рост, погрешность ≈ 0,011."),
          ch("y₂ = 1,2 против e^0,2 ≈ 1,2214", false, "Ты использовал начальный наклон f = 1 на обоих шагах, но на втором шаге f(t₁, y₁) = y₁ = 1,1."),
          ch("y₂ = 1,2214 против e^0,2 ≈ 1,2214", false, "Это точное решение, а метод Эйлера с h = 0,1 даёт лишь приближение 1,21."),
          ch("y₂ = 1,1 против e^0,2 ≈ 1,2214", false, "Это результат только одного шага; нужно два шага до t = 0,2."),
        ],
        hints: [
          "Шаг Эйлера: yₙ₊₁ = yₙ + h·f(tₙ, yₙ), здесь f = y и h = 0,1.",
          "Первый шаг: y₁ = 1 + 0,1·1 = 1,1. Второй шаг использует новое значение: y₂ = 1,1 + 0,1·1,1.",
          "Сравни с e^0,2 ≈ 1,2214: Эйлер занижает выпуклый рост, погрешность ≈ 0,011.",
        ],
      },
    ),
  ],
};
