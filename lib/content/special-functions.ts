import type { Section } from "../types";
import { ch, formula, note, p, prob, topic } from "./helpers";

export const specialFunctions: Section = {
  slug: "special-functions",
  title: { en: "Special Functions", ru: "Специальные функции" },
  tagline: {
    en: "Gamma, zeta, Bessel, and friends",
    ru: "Гамма, дзета, Бессель и другие",
  },
  description: {
    en: "Special functions are the named workhorses beyond elementary functions: the gamma function extends factorials, zeta connects primes to analysis, Bessel functions describe cylindrical waves, and orthogonal polynomials organize approximation.",
    ru: "Специальные функции — именованные рабочие лошадки за пределами элементарных: гамма-функция продолжает факториалы, дзета связывает простые числа с анализом, функции Бесселя описывают цилиндрические волны, ортогональные многочлены организуют аппроксимацию.",
  },
  topics: [
    topic("gamma-beta", "Gamma and Beta Functions", "Гамма- и бета-функции", [
      p(
        "Γ(z) = ∫₀^∞ t^{z−1}e^{−t}dt interpolates factorials: Γ(n) = (n−1)!. The beta function B(x,y) = Γ(x)Γ(y)/Γ(x+y) evaluates many definite integrals.",
        "Γ(z) = ∫₀^∞ t^{z−1}e^{−t}dt интерполирует факториалы: Γ(n) = (n−1)!. Бета-функция B(x,y) = Γ(x)Γ(y)/Γ(x+y) вычисляет многие определённые интегралы.",
      ),
      formula(
        "\\Gamma(z+1) = z\\,\\Gamma(z), \\qquad \\Gamma(1/2) = \\sqrt{\\pi}",
        "Γ(z + 1) = z·Γ(z);   Γ(1/2) = √π",
      ),
      formula(
        "B(x,y) = \\int_0^1 t^{x-1}(1-t)^{y-1}dt = \\frac{\\Gamma(x)\\Gamma(y)}{\\Gamma(x+y)}",
        "B(x,y) = ∫₀¹ t^(x−1)(1 − t)^(y−1) dt = Γ(x)Γ(y)/Γ(x + y)",
      ),
    ]),
    topic("zeta", "The Riemann Zeta Function", "Дзета-функция Римана", [
      p(
        "ζ(s) = Σ 1/nˢ converges for Re(s) > 1 and continues meromorphically with a pole at 1. Euler's product over primes links it to number theory; the Riemann hypothesis conjectures all nontrivial zeros lie on Re(s) = 1/2.",
        "ζ(s) = Σ 1/nˢ сходится при Re(s) > 1 и мероморфно продолжается с полюсом в 1. Эйлерово произведение по простым связывает её с теорией чисел; гипотеза Римана утверждает, что все нетривиальные нули лежат на Re(s) = 1/2.",
      ),
      formula(
        "\\zeta(s) = \\sum_{n=1}^{\\infty}\\frac{1}{n^s} = \\prod_{p}\\frac{1}{1 - p^{-s}}, \\qquad \\zeta(2) = \\frac{\\pi^2}{6}",
        "ζ(s) = Σ 1/nˢ = ∏ 1/(1 − p^(−s));   ζ(2) = π²/6",
      ),
    ]),
    topic("bessel-orthogonal", "Bessel Functions and Orthogonal Polynomials", "Функции Бесселя и ортогональные многочлены", [
      p(
        "Bessel functions solve x²y″ + xy′ + (x² − ν²)y = 0 — vibrations of drums and cylindrical waves. Legendre, Hermite, and Chebyshev polynomials are orthogonal families behind quadrature, quantum mechanics, and approximation.",
        "Функции Бесселя решают x²y″ + xy′ + (x² − ν²)y = 0 — колебания мембран и цилиндрические волны. Многочлены Лежандра, Эрмита и Чебышёва — ортогональные семейства, стоящие за квадратурами, квантовой механикой и аппроксимацией.",
      ),
      formula(
        "x^2 y'' + xy' + (x^2 - \\nu^2)y = 0",
        "x²y″ + xy′ + (x² − ν²)y = 0",
        "Bessel's equation",
        "Уравнение Бесселя",
      ),
    ]),
    topic("erf", "Error Function and Relatives", "Функция ошибок и родственники", [
      p(
        "erf(x) = (2/√π)∫₀ˣ e^{−t²}dt expresses the normal distribution's CDF. The exponential integral Ei and logarithmic integral li appear in physics and prime counting.",
        "erf(x) = (2/√π)∫₀ˣ e^{−t²}dt выражает функцию нормального распределения. Интегральная экспонента Ei и логарифмический интеграл li возникают в физике и подсчёте простых.",
      ),
      formula(
        "\\mathrm{erf}(x) = \\frac{2}{\\sqrt{\\pi}}\\int_0^x e^{-t^2}dt, \\qquad \\Phi(x) = \\tfrac{1}{2}\\big[1 + \\mathrm{erf}(x/\\sqrt{2})\\big]",
        "erf(x) = (2/√π)∫₀ˣ e^(−t²) dt;   Φ(x) = ½[1 + erf(x/√2)]",
      ),
      note(
        "li(x) approximates π(x), the number of primes ≤ x — the prime number theorem in action.",
        "li(x) приближает π(x) — число простых ≤ x: теорема о распределении простых в действии.",
      ),
    ]),
    topic("hypergeometric", "Hypergeometric Functions", "Гипергеометрические функции", [
      p(
        "The series ₂F₁(a,b;c;z) unifies most special functions: Legendre, Chebyshev, and many integrals are its specializations. It satisfies a second-order ODE with three regular singular points.",
        "Ряд ₂F₁(a,b;c;z) объединяет большинство специальных функций: Лежандр, Чебышёв и многие интегралы — его специализации. Он удовлетворяет ОДУ второго порядка с тремя регулярными особыми точками.",
      ),
      formula(
        "{}_2F_1(a,b;c;z) = \\sum_{n=0}^{\\infty}\\frac{(a)_n(b)_n}{(c)_n}\\frac{z^n}{n!}",
        "₂F₁(a,b;c;z) = Σ (a)ₙ(b)ₙ/(c)ₙ · zⁿ/n!",
        "(a)ₙ is the rising factorial",
        "(a)ₙ — возрастающий факториал",
      ),
    ]),
    topic("elliptic", "Elliptic Integrals and Functions", "Эллиптические интегралы и функции", [
      p(
        "Arc length of an ellipse leads to integrals that cannot be expressed elementarily. Inverting them gives doubly periodic elliptic functions (sn, cn, dn) — the pendulum's exact solution and the gateway to elliptic curves.",
        "Длина дуги эллипса приводит к интегралам, не выражающимся элементарно. Их обращение даёт двоякопериодические эллиптические функции (sn, cn, dn) — точное решение маятника и ворота к эллиптическим кривым.",
      ),
      formula(
        "E(\\varphi, k) = \\int_0^{\\varphi}\\sqrt{1 - k^2\\sin^2\\theta}\\,d\\theta",
        "E(φ,k) = ∫₀^φ √(1 − k²sin²θ) dθ",
        "Incomplete elliptic integral of the second kind",
        "Неполный эллиптический интеграл второго рода",
      ),
    ]),
    topic("airy", "Airy Functions and Turning Points", "Функции Эйри и точки поворота", [
      p(
        "Airy functions Ai, Bi solve y″ = xy — the universal local model near turning points in quantum mechanics and optics (WKB theory). Ai decays exponentially on one side and oscillates on the other.",
        "Функции Эйри Ai, Bi решают y″ = xy — универсальная локальная модель вблизи точек поворота в квантовой механике и оптике (ВКБ-теория). Ai экспоненциально убывает с одной стороны и осциллирует с другой.",
      ),
      formula(
        "y'' = xy, \\qquad \\mathrm{Ai}(x) = \\frac{1}{\\pi}\\int_0^{\\infty}\\cos\\Big(\\frac{t^3}{3} + xt\\Big)dt",
        "y″ = xy;   Ai(x) = (1/π)∫₀^∞ cos(t³/3 + xt) dt",
      ),
    ]),
  ],
  problems: [
    prob(
      "sf1", "easy",
      "Compute Γ(5).",
      "Вычислите Γ(5).",
      "24",
      "24",
      "Γ(n) = (n−1)!, so Γ(5) = 4! = 24.",
      "Γ(n) = (n−1)!, значит Γ(5) = 4! = 24.",
      {
        choices: [
          ch("24", true, "Верно: Γ(n) = (n−1)!, поэтому Γ(5) = 4! = 24."),
          ch("120", false, "Это 5! — типичный сдвиг на единицу: гамма-функция даёт Γ(n) = (n−1)!, а не n!."),
          ch("6", false, "Это 3! = Γ(4); для Γ(5) нужен факториал 4, а не 3."),
          ch("5", false, "Γ(5) — не само число 5: Γ(n) = (n−1)! = 4! = 24."),
        ],
        hints: [
          "Вспомни связь гамма-функции с факториалом: Γ(n) = (n−1)!.",
          "Для n = 5 нужен факториал числа 4.",
          "Вычисли 4! = 4·3·2·1.",
        ],
      },
    ),
    prob(
      "sf2", "easy",
      "What is Γ(1/2)?",
      "Чему равно Γ(1/2)?",
      "√π",
      "√π",
      "The Gaussian integral gives Γ(1/2) = ∫₀^∞ t^(−1/2)e^(−t)dt = √π.",
      "Гауссов интеграл даёт Γ(1/2) = ∫₀^∞ t^(−1/2)e^(−t)dt = √π.",
      {
        choices: [
          ch("√π", true, "Верно: замена t = u² сводит интеграл к гауссову, Γ(1/2) = √π."),
          ch("π", false, "Это ∫₋∞^∞ e^(−t²)dt по всей прямой; Γ(1/2) — половина этого интеграла после замены, то есть √π."),
          ch("1", false, "Γ(1) = 1, а Γ(1/2) = √π ≈ 1,77 — не путай аргументы."),
          ch("1/2", false, "Это значение аргумента, а не функции: Γ(1/2) = √π."),
        ],
        hints: [
          "Запиши определение: Γ(1/2) = ∫₀^∞ t^(−1/2)e^(−t)dt.",
          "Сделай замену t = u², dt = 2u du — интеграл превратится в 2∫₀^∞ e^(−u²)du.",
          "Гауссов интеграл ∫₀^∞ e^(−u²)du = √π/2, значит Γ(1/2) = √π.",
        ],
      },
    ),
    prob(
      "sf3", "medium",
      "State the value of ζ(2).",
      "Укажите значение ζ(2).",
      "π²/6",
      "π²/6",
      "Euler's Basel problem: Σ 1/n² = π²/6.",
      "Базельская задача Эйлера: Σ 1/n² = π²/6.",
      {
        choices: [
          ch("π²/6", true, "Верно: базельская задача Эйлера, Σ 1/n² = π²/6."),
          ch("π²/12", false, "Это сумма по нечётным n: Σ 1/(2n−1)²; полная сумма вдвое больше — π²/6."),
          ch("π²/4", false, "Знаменатель 4 вместо 6 — перепутана константа базельской задачи."),
          ch("∞", false, "Ряд сходится при s = 2 > 1; расходится он только при s ≤ 1, например ζ(1)."),
        ],
        hints: [
          "ζ(2) — это сумма ряда Σ 1/n², известного как базельская задача.",
          "Ряд сходится, так как показатель 2 > 1; Эйлер нашёл точное значение через π².",
          "Вспомни классический ответ Эйлера: π²/6 ≈ 1,645.",
        ],
      },
    ),
    prob(
      "sf4", "medium",
      "Compute B(2, 3) using gamma functions.",
      "Вычислите B(2, 3) через гамма-функции.",
      "1/12",
      "1/12",
      "B(2,3) = Γ(2)Γ(3)/Γ(5) = 1·2/24 = 1/12.",
      "B(2,3) = Γ(2)Γ(3)/Γ(5) = 1·2/24 = 1/12.",
      {
        choices: [
          ch("1/12", true, "Верно: Γ(2)Γ(3)/Γ(5) = 1·2/24 = 1/12."),
          ch("1/6", false, "Это Γ(2)Γ(3)/Γ(4) = 2/12 — в знаменателе должно быть Γ(2+3) = Γ(5) = 24."),
          ch("1/24", false, "Потерян множитель Γ(3) = 2 в числителе: 1·2/24, а не 1/24."),
          ch("2", false, "Это Γ(2)·Γ(3) без деления на Γ(5); бета-функция — отношение, а не произведение."),
        ],
        hints: [
          "Вспомни формулу: B(x, y) = Γ(x)Γ(y)/Γ(x + y).",
          "Вычисли гаммы целых аргументов: Γ(2) = 1! = 1, Γ(3) = 2! = 2, Γ(5) = 4! = 24.",
          "Подставь: B(2, 3) = 1·2/24.",
        ],
      },
    ),
    prob(
      "sf5", "hard",
      "Find lim(x→∞) erf(x) and explain why.",
      "Найдите lim(x→∞) erf(x) и объясните почему.",
      "1",
      "1",
      "∫₀^∞ e^(−t²)dt = √π/2, so erf(∞) = (2/√π)·(√π/2) = 1 — total probability of the half-normal.",
      "∫₀^∞ e^(−t²)dt = √π/2, значит erf(∞) = (2/√π)·(√π/2) = 1 — полная вероятность полунормального распределения.",
      {
        choices: [
          ch("1", true, "Верно: ∫₀^∞ e^(−t²)dt = √π/2, множитель 2/√π даёт ровно 1."),
          ch("∞", false, "Интеграл ∫₀^∞ e^(−t²)dt сходится (гауссов), он не бесконечен."),
          ch("√π/2", false, "Это значение самого интеграла ∫₀^∞ e^(−t²)dt; не забудь нормирующий множитель 2/√π."),
          ch("0", false, "erf возрастает от 0 к 1; ноль — это значение erf(0), а не предел на бесконечности."),
        ],
        hints: [
          "Запиши определение: erf(x) = (2/√π)∫₀ˣ e^(−t²)dt.",
          "При x → ∞ интеграл стремится к гауссову ∫₀^∞ e^(−t²)dt = √π/2.",
          "Умножь: (2/√π)·(√π/2) = 1.",
        ],
      },
    ),
  ],
};
