import type { Section } from "../types";
import { ch, formula, list, note, p, prob, topic } from "./helpers";

export const differentialEquations: Section = {
  slug: "differential-equations",
  title: { en: "Differential Equations", ru: "Дифференциальные уравнения" },
  tagline: {
    en: "Equations that describe how things evolve",
    ru: "Уравнения, описывающие эволюцию процессов",
  },
  description: {
    en: "A differential equation relates a function to its derivatives. Such equations model population growth, cooling, oscillations, circuits, and virtually every law of physics.",
    ru: "Дифференциальное уравнение связывает функцию с её производными. Такие уравнения моделируют рост популяций, остывание, колебания, электрические цепи и практически все законы физики.",
  },
  topics: [
    topic("basics", "Basic Concepts", "Основные понятия", [
      p(
        "The order of an equation is the highest derivative present. A general solution contains arbitrary constants; an initial condition picks out a particular solution.",
        "Порядок уравнения — наивысшая присутствующая производная. Общее решение содержит произвольные постоянные; начальное условие выделяет частное решение.",
      ),
      formula(
        "y' = f(x, y), \\qquad y(x_0) = y_0",
        "y′ = f(x, y);   y(x₀) = y₀",
        "First-order equation with an initial condition",
        "Уравнение первого порядка с начальным условием",
      ),
    ]),
    topic("separable", "Separable Equations", "Уравнения с разделяющимися переменными", [
      p(
        "If dy/dx = g(x)·h(y), separate the variables and integrate both sides. The exponential growth/decay equation y′ = ky is the most important example.",
        "Если dy/dx = g(x)·h(y), разделим переменные и проинтегрируем обе части. Уравнение экспоненциального роста/убывания y′ = ky — важнейший пример.",
      ),
      formula(
        "\\frac{dy}{h(y)} = g(x)\\,dx \\;\\Rightarrow\\; \\int \\frac{dy}{h(y)} = \\int g(x)\\,dx",
        "dy/h(y) = g(x) dx  ⇒  ∫ dy/h(y) = ∫ g(x) dx",
      ),
      formula(
        "y' = ky \\;\\Rightarrow\\; y = Ce^{kx}",
        "y′ = ky  ⇒  y = C·e^(kx)",
        "Growth (k > 0) and decay (k < 0)",
        "Рост (k > 0) и убывание (k < 0)",
      ),
    ]),
    topic("first-order-linear", "First-Order Linear Equations", "Линейные уравнения первого порядка", [
      p(
        "For y′ + p(x)y = q(x), multiply by the integrating factor μ(x) = e^{∫p dx}. The left side becomes the derivative of μy, and one integration finishes the job.",
        "Для y′ + p(x)y = q(x) умножим уравнение на интегрирующий множитель μ(x) = e^{∫p dx}. Левая часть становится производной μy, и одно интегрирование завершает решение.",
      ),
      formula(
        "\\mu(x) = e^{\\int p(x)\\,dx}, \\qquad (\\mu y)' = \\mu q",
        "μ(x) = e^(∫p(x) dx);   (μy)′ = μq",
      ),
      note(
        "Do not forget the constant of integration — it produces the whole family of solutions.",
        "Не забывайте постоянную интегрирования — она даёт всё семейство решений.",
      ),
    ]),
    topic("second-order", "Second-Order Constant-Coefficient Equations", "Уравнения второго порядка с постоянными коэффициентами", [
      p(
        "For ay″ + by′ + cy = 0, substitute y = e^{rx} to get the characteristic equation ar² + br + c = 0. Its roots determine the shape of the solution.",
        "Для ay″ + by′ + cy = 0 подстановка y = e^{rx} даёт характеристическое уравнение ar² + br + c = 0. Его корни определяют вид решения.",
      ),
      formula(
        "ar^2 + br + c = 0",
        "ar² + br + c = 0",
        "Characteristic equation",
        "Характеристическое уравнение",
      ),
      list(
        ["Two real roots r₁ ≠ r₂: y = C₁e^{r₁x} + C₂e^{r₂x}", "Два действительных корня r₁ ≠ r₂: y = C₁e^(r₁x) + C₂e^(r₂x)"],
        ["Repeated root r: y = (C₁ + C₂x)e^{rx}", "Кратный корень r: y = (C₁ + C₂x)e^(rx)"],
        ["Complex roots α ± βi: y = e^{αx}(C₁cos βx + C₂sin βx)", "Комплексные корни α ± βi: y = e^(αx)(C₁cos βx + C₂sin βx)"],
      ),
      formula(
        "y'' + \\omega^2 y = 0 \\;\\Rightarrow\\; y = C_1\\cos\\omega x + C_2\\sin\\omega x",
        "y″ + ω²y = 0  ⇒  y = C₁cos ωx + C₂sin ωx",
        "Harmonic oscillator",
        "Гармонический осциллятор",
      ),
    ]),
    topic("laplace", "The Laplace Transform", "Преобразование Лапласа", [
      p(
        "The Laplace transform converts a function of time into a function of s, turning differentiation into algebra. It solves linear ODEs with initial conditions — especially with jumps and impulses — in three steps: transform, solve algebraically, invert.",
        "Преобразование Лапласа превращает функцию времени в функцию s, заменяя дифференцирование алгеброй. Оно решает линейные ОДУ с начальными условиями — особенно со скачками и импульсами — в три шага: преобразовать, решить алгебраически, обратить.",
      ),
      formula(
        "\\mathcal{L}\\{f\\}(s) = \\int_0^{\\infty} e^{-st} f(t)\\,dt",
        "L{f}(s) = ∫₀^∞ e^(−st)·f(t) dt",
      ),
      formula(
        "\\mathcal{L}\\{f'\\} = sF(s) - f(0), \\qquad \\mathcal{L}\\{e^{at}\\} = \\frac{1}{s-a}",
        "L{f′} = sF(s) − f(0);   L{e^(at)} = 1/(s − a)",
      ),
      note(
        "Partial fractions decompose F(s) into table entries; the inverse transform reads the solution back.",
        "Разложение на простейшие дроби превращает F(s) в табличные слагаемые; обратное преобразование считывает решение.",
      ),
    ]),
    topic("exact", "Exact Equations", "Уравнения в полных дифференциалах", [
      p(
        "M dx + N dy = 0 is exact when Mᵧ = Nₓ: the left side is dF for some potential F, and solutions are level curves F = C. An integrating factor can make a non-exact equation exact.",
        "M dx + N dy = 0 точно, когда Mᵧ = Nₓ: левая часть есть dF некоторого потенциала F, решения — линии уровня F = C. Интегрирующий множитель может сделать неточное уравнение точным.",
      ),
      formula(
        "M_y = N_x \\;\\Rightarrow\\; F(x,y) = C",
        "Mᵧ = Nₓ  ⇒  F(x,y) = C",
      ),
    ]),
    topic("bernoulli", "Bernoulli Equations", "Уравнения Бернулли", [
      p(
        "y′ + p(x)y = q(x)yⁿ becomes linear under the substitution v = y^{1−n} — a classic trick that extends the linear toolbox.",
        "y′ + p(x)y = q(x)yⁿ становится линейным подстановкой v = y^{1−n} — классический приём, расширяющий линейный инструментарий.",
      ),
      formula(
        "v = y^{1-n} \\;\\Rightarrow\\; v' + (1-n)p\\,v = (1-n)q",
        "v = y^(1−n)  ⇒  v′ + (1 − n)p·v = (1 − n)q",
      ),
    ]),
    topic("systems", "Systems of ODEs", "Системы ОДУ", [
      p(
        "Write x′ = Ax. Eigenvalues and eigenvectors of A build the solution; the matrix exponential e^{At} packages it. The phase portrait classifies equilibria: nodes, saddles, spirals, centers.",
        "Запишем x′ = Ax. Собственные значения и векторы A строят решение; матричная экспонента e^{At} упаковывает его. Фазовый портрет классифицирует равновесия: узлы, сёдла, фокусы, центры.",
      ),
      formula(
        "\\mathbf{x}(t) = e^{At}\\mathbf{x}(0)",
        "x(t) = e^(At)·x(0)",
      ),
    ]),
    topic("modeling", "Modeling with ODEs", "Моделирование ОДУ", [
      p(
        "Exponential growth/decay models populations and radioactivity; Newton's cooling models temperature; mixing tanks track concentration; springs give harmonic oscillation; SIR models split populations into susceptible, infected, recovered.",
        "Экспоненциальный рост/убывание моделирует популяции и радиоактивность; закон Ньютона — остывание; баки смешивания отслеживают концентрацию; пружины дают гармонические колебания; SIR-модели делят популяцию на восприимчивых, заражённых, выздоровевших.",
      ),
      formula(
        "T' = -k(T - T_{\\text{env}}), \\qquad m x'' + c x' + kx = 0",
        "T′ = −k(T − T(среды));   mx″ + cx′ + kx = 0",
        "Newton cooling; damped spring",
        "Остывание Ньютона; пружина с демпфированием",
      ),
    ]),
    topic("series-solutions", "Series Solutions", "Решения в рядах", [
      p(
        "Near ordinary points, substitute a power series and match coefficients. At regular singular points the Frobenius method allows xʳ times a series — producing Bessel and Legendre functions.",
        "Вблизи обыкновенных точек подставляем степенной ряд и приравниваем коэффициенты. В регулярных особых точках метод Фробениуса допускает xʳ, умноженный на ряд, — порождая функции Бесселя и Лежандра.",
      ),
      formula(
        "y = \\sum_{n=0}^{\\infty} a_n (x - x_0)^{n+r}",
        "y = Σ aₙ(x − x₀)^(n+r)",
        "Frobenius ansatz",
        "Подстановка Фробениуса",
      ),
    ]),
  ],
  problems: [
    prob(
      "e1", "easy",
      "Solve: y′ = 2x.",
      "Решите уравнение: y′ = 2x.",
      "y = x² + C",
      "y = x² + C",
      "Integrate both sides: y = ∫2x dx = x² + C.",
      "Интегрируем обе части: y = ∫2x dx = x² + C.",
      {
        choices: [
          ch("y = x² + C", true, "Верно: интегрирование 2x даёт x² плюс произвольная постоянная."),
          ch("y = x²", false, "Потеряна произвольная постоянная C: общее решение содержит всё семейство кривых."),
          ch("y = 2x² + C", false, "Лишний множитель 2: ∫ 2x dx = 2·x²/2 = x², двойка сокращается."),
          ch("y = 2 + C", false, "Это производная правой части, а не интеграл: нужно интегрировать, а не дифференцировать."),
        ],
        hints: [
          "Уравнение y′ = 2x решается прямым интегрированием обеих частей по x.",
          "Примени формулу ∫ xⁿ dx = x^(n+1)/(n+1): ∫ 2x dx = 2·x²/2.",
          "Не забудь произвольную постоянную C — это общее решение.",
        ],
      },
    ),
    prob(
      "e2", "easy",
      "Solve the initial value problem: y′ = y, y(0) = 3.",
      "Решите задачу Коши: y′ = y, y(0) = 3.",
      "y = 3e^x",
      "y = 3e^x",
      "General solution y = Ce^x. The condition y(0) = C = 3 gives y = 3e^x.",
      "Общее решение y = Ce^x. Условие y(0) = C = 3 даёт y = 3e^x.",
      {
        choices: [
          ch("y = 3e^x", true, "Верно: общее решение Ce^x, начальное условие даёт C = 3."),
          ch("y = e^x + 3", false, "Константа должна умножать экспоненту, а не прибавляться: (e^x + 3)′ = e^x ≠ y."),
          ch("y = 3e^(−x)", false, "Ошибка знака в показателе: уравнению y′ = y отвечает рост e^x, а не убывание e^(−x)."),
          ch("y = e^(3x)", false, "Начальное условие задаёт множитель C = 3, а не показатель степени: проверь y(0) = 1 ≠ 3."),
        ],
        hints: [
          "Уравнение y′ = y — классический экспоненциальный рост: общее решение y = Ce^x.",
          "Подставь начальное условие: y(0) = C·e⁰ = C.",
          "Из y(0) = 3 следует C = 3.",
        ],
      },
    ),
    prob(
      "e3", "medium",
      "Solve by separation of variables: y′ = xy.",
      "Решите методом разделения переменных: y′ = xy.",
      "y = C·e^(x²/2)",
      "y = C·e^(x²/2)",
      "dy/y = x dx ⇒ ln|y| = x²/2 + C₁ ⇒ y = C·e^(x²/2). The zero solution is included with C = 0.",
      "dy/y = x dx ⇒ ln|y| = x²/2 + C₁ ⇒ y = C·e^(x²/2). Нулевое решение включается при C = 0.",
      {
        choices: [
          ch("y = C·e^(x²/2)", true, "Верно: ln|y| = x²/2 + C₁, после потенцирования y = C·e^(x²/2)."),
          ch("y = C·e^(x²)", false, "Потерян множитель 1/2: ∫ x dx = x²/2, а не x²."),
          ch("y = C·e^x", false, "Так решается y′ = y; здесь правая часть xy, и после разделения переменных интегрируется x dx."),
          ch("y = C·x²/2", false, "Это результат интегрирования без потенцирования: после ln|y| = x²/2 + C₁ нужно взять экспоненту."),
        ],
        hints: [
          "Раздели переменные: dy/y = x dx (случай y = 0 проверь отдельно).",
          "Проинтегрируй обе части: ln|y| = x²/2 + C₁.",
          "Пропотенцируй: |y| = e^(C₁)·e^(x²/2), обозначь произвольную константу как C.",
        ],
      },
    ),
    prob(
      "e4", "medium",
      "Solve: y″ − 5y′ + 6y = 0.",
      "Решите уравнение: y″ − 5y′ + 6y = 0.",
      "y = C₁e^(2x) + C₂e^(3x)",
      "y = C₁e^(2x) + C₂e^(3x)",
      "Characteristic equation r² − 5r + 6 = 0 factors as (r − 2)(r − 3) = 0, roots 2 and 3.",
      "Характеристическое уравнение r² − 5r + 6 = 0 раскладывается как (r − 2)(r − 3) = 0, корни 2 и 3.",
      {
        choices: [
          ch("y = C₁e^(2x) + C₂e^(3x)", true, "Верно: корни характеристического уравнения 2 и 3, оба действительные и различные."),
          ch("y = C₁e^(−2x) + C₂e^(−3x)", false, "Ошибка знаков корней: у r² − 5r + 6 = 0 корни положительные, 2 и 3."),
          ch("y = C₁e^(2x) + C₂e^(−3x)", false, "Один корень со знаком минус: разложение (r − 2)(r − 3) даёт оба корня положительными."),
          ch("y = C₁e^(5x) + C₂e^(6x)", false, "Коэффициенты 5 и 6 — не корни: нужно решить r² − 5r + 6 = 0, его корни 2 и 3."),
        ],
        hints: [
          "Подставь y = e^(rx): получится характеристическое уравнение r² − 5r + 6 = 0.",
          "Разложи квадратный трёхчлен на множители: (r − 2)(r − 3) = 0.",
          "Два различных действительных корня r₁, r₂ дают решение C₁e^(r₁x) + C₂e^(r₂x).",
        ],
      },
    ),
    prob(
      "e5", "hard",
      "Solve: y′ + y = e^x.",
      "Решите уравнение: y′ + y = e^x.",
      "y = e^x/2 + C·e^(−x)",
      "y = e^x/2 + C·e^(−x)",
      "Integrating factor μ = e^x. Then (y·e^x)′ = e^(2x), so y·e^x = e^(2x)/2 + C, giving y = e^x/2 + C·e^(−x).",
      "Интегрирующий множитель μ = e^x. Тогда (y·e^x)′ = e^(2x), значит y·e^x = e^(2x)/2 + C, откуда y = e^x/2 + C·e^(−x).",
      {
        choices: [
          ch("y = e^x/2 + C·e^(−x)", true, "Верно: после умножения на e^x и интегрирования делим на e^x, получая e^x/2 + C·e^(−x)."),
          ch("y = e^x + C·e^(−x)", false, "Потерян множитель 1/2: ∫ e^(2x) dx = e^(2x)/2, а не e^(2x)."),
          ch("y = e^x/2 + C·e^x", false, "Ошибка знака: после деления на e^x константа даёт C·e^(−x), а не C·e^x."),
          ch("y = e^(2x)/2 + C·e^(−x)", false, "Забыли разделить частное решение на интегрирующий множитель e^x: e^(2x)/2 / e^x = e^x/2."),
        ],
        hints: [
          "Это линейное уравнение y′ + p(x)y = q(x) с p = 1: интегрирующий множитель μ = e^(∫1 dx) = e^x.",
          "Умножь всё уравнение на e^x: слева получится производная (y·e^x)′, справа e^(2x).",
          "Проинтегрируй: y·e^x = e^(2x)/2 + C, затем раздели обе части на e^x.",
        ],
      },
    ),
    prob(
      "e6", "medium",
      "Find the Laplace transform of f(t) = 1.",
      "Найдите преобразование Лапласа функции f(t) = 1.",
      "1/s (s > 0)",
      "1/s (s > 0)",
      "∫₀^∞ e^(−st)dt = [−e^(−st)/s]₀^∞ = 1/s for s > 0.",
      "∫₀^∞ e^(−st)dt = [−e^(−st)/s]₀^∞ = 1/s при s > 0.",
      {
        choices: [
          ch("1/s (s > 0)", true, "Верно: интеграл ∫₀^∞ e^(−st) dt сходится при s > 0 и равен 1/s."),
          ch("1/s²", false, "Это преобразование Лапласа функции t, а не константы 1: L{1} = 1/s."),
          ch("s", false, "Перевёрнутый ответ: интегрирование e^(−st) даёт деление на s, а не умножение."),
          ch("1/s (s < 0)", false, "Неверная область сходимости: при s < 0 экспонента e^(−st) растёт, и интеграл расходится."),
        ],
        hints: [
          "Запиши определение: L{1}(s) = ∫₀^∞ e^(−st)·1 dt.",
          "Первообразная по t равна −e^(−st)/s; подставь пределы 0 и ∞.",
          "При s > 0 на бесконечности e^(−st) → 0, остаётся 0 − (−1/s).",
        ],
      },
    ),
  ],
};
