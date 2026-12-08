import type { Section } from "../types";
import { ch, example, formula, list, note, p, prob, topic } from "./helpers";

export const algebra: Section = {
  slug: "algebra",
  title: { en: "Algebra", ru: "Алгебра" },
  tagline: {
    en: "Equations, polynomials, and the language of symbols",
    ru: "Уравнения, многочлены и язык символов",
  },
  description: {
    en: "Algebra studies mathematical symbols and the rules for manipulating them. It is the foundation for nearly every other branch of mathematics: from solving simple linear equations to working with polynomials, exponents, and logarithms.",
    ru: "Алгебра изучает математические символы и правила обращения с ними. Это основа почти всех остальных разделов математики: от решения простых линейных уравнений до работы с многочленами, степенями и логарифмами.",
  },
  topics: [
    topic("linear-equations", "Linear Equations and Systems", "Линейные уравнения и системы", [
      p(
        "A linear equation in one variable has the form ax + b = 0 with a ≠ 0. It has exactly one solution, found by isolating the variable.",
        "Линейное уравнение с одной переменной имеет вид ax + b = 0, где a ≠ 0. Оно имеет ровно одно решение, которое находится изолированием переменной.",
      ),
      formula("ax + b = 0 \\;\\Rightarrow\\; x = -\\frac{b}{a}", "ax + b = 0  ⇒  x = −b/a"),
      p(
        "A system of two linear equations in two variables can be solved by substitution (express one variable through the other) or elimination (add or subtract equations to cancel a variable).",
        "Систему двух линейных уравнений с двумя переменными решают методом подстановки (выразить одну переменную через другую) или методом сложения (сложить или вычесть уравнения, чтобы исключить переменную).",
      ),
      formula(
        "\\begin{cases} a_1x + b_1y = c_1 \\\\ a_2x + b_2y = c_2 \\end{cases}",
        "a₁x + b₁y = c₁;   a₂x + b₂y = c₂",
        "A general 2×2 linear system",
        "Общий вид системы 2×2",
      ),
    ]),
    topic("quadratic-equations", "Quadratic Equations", "Квадратные уравнения", [
      p(
        "A quadratic equation ax² + bx + c = 0 (a ≠ 0) is solved using the discriminant D = b² − 4ac. The sign of D determines the number of real roots.",
        "Квадратное уравнение ax² + bx + c = 0 (a ≠ 0) решается через дискриминант D = b² − 4ac. Знак D определяет число действительных корней.",
      ),
      formula(
        "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
        "x = (−b ± √(b² − 4ac)) / (2a)",
        "The quadratic formula",
        "Формула корней квадратного уравнения",
      ),
      list(
        ["D > 0: two distinct real roots", "D > 0: два различных действительных корня"],
        ["D = 0: one repeated real root", "D = 0: один кратный действительный корень"],
        ["D < 0: no real roots (two complex roots)", "D < 0: действительных корней нет (два комплексных)"],
      ),
      p(
        "Vieta's formulas relate the roots to the coefficients: x₁ + x₂ = −b/a and x₁·x₂ = c/a. They are useful for checking answers and building equations from known roots.",
        "Формулы Виета связывают корни с коэффициентами: x₁ + x₂ = −b/a и x₁·x₂ = c/a. Они удобны для проверки ответов и составления уравнений по известным корням.",
      ),
    ]),
    topic("monomials", "Monomials and Standard Form", "Одночлены и стандартный вид", [
      p(
        "A monomial is a product of a number (the coefficient), variables, and their powers — for example 3x²y. Its standard form puts the coefficient first and combines each variable's powers. The degree of a monomial is the sum of the variables' exponents.",
        "Одночлен — это произведение числа (коэффициента), переменных и их степеней, например 3x²y. Стандартный вид: коэффициент впереди, степени каждой переменной объединены. Степень одночлена — сумма показателей переменных.",
      ),
      formula(
        "3x^2y \\cdot 2xy^3 = 6x^3y^4, \\qquad (2x^2y)^3 = 8x^6y^3",
        "3x²y · 2xy³ = 6x³y⁴;   (2x²y)³ = 8x⁶y³",
        "Multiplying monomials and raising to a power",
        "Умножение одночленов и возведение в степень",
      ),
      example(
        "Bring the monomial 3x · 2x²y to standard form and find its coefficient and degree.",
        "Приведите одночлен 3x · 2x²y к стандартному виду и найдите его коэффициент и степень.",
        [
          ["Multiply the coefficients: 3 · 2 = 6.", "Перемножаем коэффициенты: 3 · 2 = 6."],
          ["Combine the powers of x: x · x² = x³; the y stays as y.", "Объединяем степени x: x · x² = x³; y остаётся."],
          ["Standard form is 6x³y; the coefficient is 6.", "Стандартный вид: 6x³y; коэффициент 6."],
          ["Degree = sum of exponents: 3 + 1 = 4.", "Степень = сумма показателей: 3 + 1 = 4."],
        ],
        "6x³y, coefficient 6, degree 4.",
        "6x³y, коэффициент 6, степень 4.",
      ),
      note(
        "Like terms have the same variable part and can be added: 3x²y + 5x²y = 8x²y. Unlike terms (3x²y and 3xy²) cannot be combined.",
        "Подобные одночлены имеют одинаковую буквенную часть и складываются: 3x²y + 5x²y = 8x²y. Неподобные (3x²y и 3xy²) сложить нельзя.",
      ),
    ]),
    topic("polynomials", "Polynomials and Factoring", "Многочлены и разложение на множители", [
      p(
        "A polynomial is a sum of terms aₙxⁿ + … + a₁x + a₀. Its degree is the highest power with a nonzero coefficient. The Factor Theorem states that (x − r) is a factor exactly when r is a root.",
        "Многочлен — это сумма слагаемых aₙxⁿ + … + a₁x + a₀. Его степень — наибольшая степень с ненулевым коэффициентом. Теорема о множителях: (x − r) является множителем тогда и только тогда, когда r — корень.",
      ),
      formula(
        "(a \\pm b)^2 = a^2 \\pm 2ab + b^2, \\qquad a^2 - b^2 = (a-b)(a+b)",
        "(a ± b)² = a² ± 2ab + b²;   a² − b² = (a − b)(a + b)",
        "Short multiplication formulas",
        "Формулы сокращённого умножения",
      ),
      formula(
        "a^3 \\pm b^3 = (a \\pm b)(a^2 \\mp ab + b^2)",
        "a³ ± b³ = (a ± b)(a² ∓ ab + b²)",
        "Sum and difference of cubes",
        "Сумма и разность кубов",
      ),
      note(
        "Factoring turns equations into products: if A·B = 0, then A = 0 or B = 0. This is the key idea behind solving polynomial equations.",
        "Разложение на множители превращает уравнение в произведение: если A·B = 0, то A = 0 или B = 0. Это ключевая идея решения многочленных уравнений.",
      ),
      example(
        "Factor x² − 5x + 6 and solve x² − 5x + 6 = 0.",
        "Разложите x² − 5x + 6 на множители и решите уравнение x² − 5x + 6 = 0.",
        [
          ["Find two numbers with product 6 and sum 5: they are 2 and 3.", "Ищем два числа с произведением 6 и суммой 5: это 2 и 3."],
          ["So x² − 5x + 6 = (x − 2)(x − 3).", "Значит x² − 5x + 6 = (x − 2)(x − 3)."],
          ["A product is zero when a factor is zero: x − 2 = 0 or x − 3 = 0.", "Произведение равно нулю, когда множитель равен нулю: x − 2 = 0 или x − 3 = 0."],
        ],
        "x = 2 or x = 3.",
        "x = 2 или x = 3.",
      ),
    ]),
    topic("powers", "Powers and Exponent Rules", "Степени и свойства степеней", [
      p(
        "aⁿ means n factors of a. The definition extends to zero, negative, and fractional exponents: a⁰ = 1, a⁻ⁿ = 1/aⁿ, a^{m/n} = ⁿ√(aᵐ). Exponent rules turn products into sums of exponents and powers into products.",
        "aⁿ — произведение n множителей a. Определение распространяется на нулевые, отрицательные и дробные показатели: a⁰ = 1, a⁻ⁿ = 1/aⁿ, a^{m/n} = ⁿ√(aᵐ). Свойства степеней превращают произведения в суммы показателей, а степени — в произведения.",
      ),
      formula(
        "a^m \\cdot a^n = a^{m+n}, \\quad \\frac{a^m}{a^n} = a^{m-n}, \\quad (a^m)^n = a^{mn}",
        "a^m · a^n = a^(m+n);   a^m / a^n = a^(m−n);   (a^m)^n = a^(mn)",
      ),
      formula(
        "(ab)^n = a^n b^n, \\quad \\Big(\\frac{a}{b}\\Big)^n = \\frac{a^n}{b^n}, \\quad a^0 = 1, \\quad a^{-n} = \\frac{1}{a^n}",
        "(ab)ⁿ = aⁿbⁿ;   (a/b)ⁿ = aⁿ/bⁿ;   a⁰ = 1;   a⁻ⁿ = 1/aⁿ",
      ),
      list(
        ["Power functions y = xᵃ: parabola (a = 2), hyperbola (a = −1), root (a = 1/2)", "Степенные функции y = xᵃ: парабола (a = 2), гипербола (a = −1), корень (a = 1/2)"],
        ["Exponential equations: equalize bases, then equalize exponents (2ˣ = 8 ⇒ x = 3)", "Показательные уравнения: уравнять основания, затем показатели (2ˣ = 8 ⇒ x = 3)"],
        ["Exponential growth/decay y = a·bˣ models populations, interest, and radioactivity", "Экспоненциальный рост/убывание y = a·bˣ моделирует популяции, проценты и радиоактивность"],
      ),
      note(
        "0⁰ is left undefined in analysis; aⁿ with a < 0 and fractional n may leave the reals — check domains.",
        "0⁰ в анализе не определяют; aⁿ при a < 0 и дробном n может выходить из действительных чисел — проверяйте область определения.",
      ),
    ]),
    topic("logarithms", "Logarithms", "Логарифмы", [
      p(
        "The logarithm logₐx is the inverse of exponentiation: it answers “to what power must a be raised to get x?”. Logarithms turn multiplication into addition — the idea behind slide rules and log scales.",
        "Логарифм logₐx — обратная операция к возведению в степень: он отвечает на вопрос «в какую степень нужно возвести a, чтобы получить x?». Логарифмы превращают умножение в сложение — идея логарифмической линейки и лог-шкал.",
      ),
      formula(
        "\\log_a(xy) = \\log_a x + \\log_a y, \\qquad \\log_a\\frac{x}{y} = \\log_a x - \\log_a y",
        "logₐ(xy) = logₐx + logₐy;   logₐ(x/y) = logₐx − logₐy",
      ),
      formula(
        "\\log_a x^n = n\\log_a x, \\qquad \\log_a x = \\frac{\\ln x}{\\ln a}",
        "logₐxⁿ = n·logₐx;   logₐx = ln x / ln a",
        "Power rule and change of base",
        "Вынос степени и переход к новому основанию",
      ),
      note(
        "Logarithms are defined only for positive arguments: logₐx requires x > 0, a > 0, a ≠ 1. Always check the domain when solving logarithmic equations.",
        "Логарифм определён только для положительных аргументов: logₐx требует x > 0, a > 0, a ≠ 1. При решении логарифмических уравнений всегда проверяйте область допустимых значений.",
      ),
    ]),
    topic("inequalities", "Inequalities", "Неравенства", [
      p(
        "Inequalities compare quantities and are solved much like equations, with one twist: multiplying or dividing by a negative number reverses the sign. Classical inequalities bound expressions from below or above.",
        "Неравенства сравнивают величины и решаются почти как уравнения, с одной особенностью: умножение или деление на отрицательное число меняет знак. Классические неравенства оценивают выражения снизу или сверху.",
      ),
      formula(
        "\\frac{a+b}{2} \\ge \\sqrt{ab} \\quad (a,b \\ge 0)",
        "(a + b)/2 ≥ √(ab)   (a, b ≥ 0)",
        "AM–GM inequality",
        "Неравенство о средних (AM–GM)",
      ),
      formula(
        "(a_1b_1 + a_2b_2)^2 \\le (a_1^2 + a_2^2)(b_1^2 + b_2^2)",
        "(a₁b₁ + a₂b₂)² ≤ (a₁² + a₂²)(b₁² + b₂²)",
        "Cauchy–Schwarz inequality",
        "Неравенство Коши–Буняковского",
      ),
      note(
        "Triangle inequality: |a + b| ≤ |a| + |b| — the absolute value of a sum never exceeds the sum of absolute values.",
        "Неравенство треугольника: |a + b| ≤ |a| + |b| — модуль суммы не превосходит суммы модулей.",
      ),
    ]),
    topic("functions-graphs", "Functions and Graphs", "Функции и графики", [
      p(
        "A function assigns exactly one output to each input; its graph passes the vertical line test. Domain and range describe allowed inputs and outputs. Shifts, stretches, and reflections transform graphs; inverse functions undo each other.",
        "Функция сопоставляет каждому входу ровно один выход; её график проходит тест вертикальной прямой. Область определения и область значений описывают допустимые входы и выходы. Сдвиги, растяжения и отражения преобразуют графики; обратные функции взаимно уничтожаются.",
      ),
      formula(
        "(f \\circ g)(x) = f(g(x)), \\qquad f^{-1}(f(x)) = x",
        "(f∘g)(x) = f(g(x));   f⁻¹(f(x)) = x",
      ),
      list(
        ["f(x) + k shifts up; f(x − h) shifts right", "f(x) + k сдвигает вверх; f(x − h) — вправо"],
        ["−f(x) reflects over the x-axis; f(−x) over the y-axis", "−f(x) отражает относительно оси x; f(−x) — относительно оси y"],
        ["Even functions: f(−x) = f(x); odd: f(−x) = −f(x)", "Чётные: f(−x) = f(x); нечётные: f(−x) = −f(x)"],
      ),
    ]),
    topic("rational-expressions", "Rational Expressions", "Рациональные выражения", [
      p(
        "Rational expressions are ratios of polynomials. Simplify by factoring and canceling common factors; exclude values that zero the denominator. Operations follow fraction rules.",
        "Рациональные выражения — отношения многочленов. Упрощайте разложением и сокращением общих множителей; исключайте значения, обращающие знаменатель в ноль. Действия подчиняются правилам дробей.",
      ),
      formula(
        "\\frac{a/b}{c/d} = \\frac{ad}{bc}, \\qquad \\frac{a}{b} \\cdot \\frac{c}{d} = \\frac{ac}{bd}",
        "(a/b)/(c/d) = ad/(bc);   (a/b)·(c/d) = ac/(bd)",
      ),
    ]),
    topic("radical-expressions", "Radical Expressions", "Иррациональные выражения", [
      p(
        "Simplify radicals by extracting perfect powers; remember √(a²) = |a|. Rationalize denominators to remove roots from the bottom of a fraction.",
        "Упрощайте радикалы, вынося точные степени; помните √(a²) = |a|. Избавляйтесь от корней в знаменателе домножением на сопряжённое.",
      ),
      formula(
        "\\sqrt{a^2} = |a|, \\qquad \\frac{1}{\\sqrt{a}} = \\frac{\\sqrt{a}}{a}",
        "√(a²) = |a|;   1/√a = √a/a",
      ),
    ]),
    topic("absolute-value", "Absolute Value Equations and Inequalities", "Уравнения и неравенства с модулем", [
      p(
        "|x| = a (a > 0) splits into x = a or x = −a. Inequalities become intervals: |x| < a means −a < x < a, while |x| > a means two outer rays.",
        "|x| = a (a > 0) распадается на x = a или x = −a. Неравенства превращаются в промежутки: |x| < a означает −a < x < a, а |x| > a — два внешних луча.",
      ),
      formula(
        "|x| < a \\;\\Leftrightarrow\\; -a < x < a",
        "|x| < a  ⇔  −a < x < a",
      ),
    ]),
    topic("polynomial-division", "Polynomial Division and Theorems", "Деление многочленов и теоремы", [
      p(
        "Long division (or synthetic division by x − a) writes f(x) = (x − a)q(x) + r. The Remainder Theorem: r = f(a); the Factor Theorem: r = 0 exactly when a is a root.",
        "Деление уголком (или схема Горнера для x − a) записывает f(x) = (x − a)q(x) + r. Теорема об остатке: r = f(a); теорема о множителях: r = 0 ровно когда a — корень.",
      ),
      formula(
        "f(x) = (x - a)q(x) + f(a)",
        "f(x) = (x − a)q(x) + f(a)",
        "Remainder theorem",
        "Теорема об остатке",
      ),
    ]),
    topic("nonlinear-systems", "Nonlinear Systems", "Нелинейные системы", [
      p(
        "Systems mixing lines, parabolas, and circles are solved by substitution: express one variable and reduce to a single equation. Geometrically, solutions are intersection points.",
        "Системы из прямых, парабол и окружностей решают подстановкой: выразить одну переменную и свести к одному уравнению. Геометрически решения — точки пересечения.",
      ),
      note(
        "A line and a circle meet in 0, 1, or 2 points — the discriminant of the substituted quadratic decides.",
        "Прямая и окружность пересекаются в 0, 1 или 2 точках — дискриминант подставленного квадратного уравнения решает.",
      ),
    ]),
    topic("modeling", "Equations as Models", "Уравнения как модели", [
      p(
        "Word problems become equations: define variables, translate relations, solve, and check units and meaning. Distance = rate × time; work rates add; mixtures balance amounts.",
        "Текстовые задачи превращаются в уравнения: определить переменные, перевести связи, решить, проверить единицы и смысл. Расстояние = скорость × время; скорости работы складываются; смеси балансируют количества.",
      ),
      formula(
        "d = rt, \\qquad \\frac{1}{t_{\\text{together}}} = \\frac{1}{t_1} + \\frac{1}{t_2}",
        "d = rt;   1/t(вместе) = 1/t₁ + 1/t₂",
      ),
    ]),
  ],
  problems: [
    prob(
      "a1", "easy",
      "Solve the equation: 3x − 7 = 11.",
      "Решите уравнение: 3x − 7 = 11.",
      "x = 6",
      "x = 6",
      "Add 7 to both sides: 3x = 18. Divide by 3: x = 6.",
      "Прибавим 7 к обеим частям: 3x = 18. Разделим на 3: x = 6.",
      {
        choices: [
          ch("x = 6", true, "Верно: 3x = 18, x = 6."),
          ch("x = 4", false, "Ты вычел 7 вместо того, чтобы прибавить: 11 − 7 = 4, но нужно 11 + 7."),
          ch("x = 18", false, "Это 3x, а не x. Раздели на 3."),
          ch("x = 3", false, "Проверь: 3·3 − 7 = 2 ≠ 11."),
        ],
        hints: [
          "Перенеси −7 вправо с противоположным знаком: 3x = 11 + 7.",
          "Получилось 3x = 18.",
          "Раздели обе части на 3.",
        ],
      },
    ),
    prob(
      "a2", "easy",
      "Solve the quadratic equation: x² − 5x + 6 = 0.",
      "Решите квадратное уравнение: x² − 5x + 6 = 0.",
      "x = 2 or x = 3",
      "x = 2 или x = 3",
      "Factor: (x − 2)(x − 3) = 0, so x = 2 or x = 3. Check with Vieta: 2 + 3 = 5, 2·3 = 6.",
      "Разложим: (x − 2)(x − 3) = 0, откуда x = 2 или x = 3. Проверка по Виету: 2 + 3 = 5, 2·3 = 6.",
      {
        choices: [
          ch("x = 2 или x = 3", true, "Верно: (x−2)(x−3) = 0."),
          ch("x = −2 или x = −3", false, "Знаки неверны: сумма корней +5, произведение +6, значит оба корня положительны."),
          ch("x = 1 или x = 6", false, "Произведение 6 подходит, но сумма 1+6 = 7 ≠ 5."),
          ch("x = 5 или x = 6", false, "Это коэффициенты, а не корни."),
        ],
        hints: [
          "Найди два числа с произведением 6 и суммой 5.",
          "Это 2 и 3, значит x² − 5x + 6 = (x − 2)(x − 3).",
          "Произведение равно нулю, когда x − 2 = 0 или x − 3 = 0.",
        ],
      },
    ),
    prob(
      "a3", "medium",
      "Solve the system: x + y = 10 and x − y = 4.",
      "Решите систему: x + y = 10 и x − y = 4.",
      "x = 7, y = 3",
      "x = 7, y = 3",
      "Add the equations: 2x = 14, so x = 7. Substitute back: 7 + y = 10, so y = 3.",
      "Сложим уравнения: 2x = 14, откуда x = 7. Подставим: 7 + y = 10, значит y = 3.",
      {
        choices: [
          ch("x = 7, y = 3", true, "Верно: сложение даёт 2x = 14."),
          ch("x = 6, y = 4", false, "Сумма 10 подходит, но разность 6−4 = 2 ≠ 4."),
          ch("x = 8, y = 2", false, "Разность 8−2 = 6 ≠ 4."),
          ch("x = 5, y = 5", false, "Разность 5−5 = 0 ≠ 4."),
        ],
        hints: [
          "Сложи оба уравнения — y исчезнет.",
          "Получится 2x = 14, откуда x = 7.",
          "Подставь x = 7 в первое уравнение: 7 + y = 10.",
        ],
      },
    ),
    prob(
      "a4", "medium",
      "Solve the exponential equation: 2^(x+1) = 16.",
      "Решите показательное уравнение: 2^(x+1) = 16.",
      "x = 3",
      "x = 3",
      "Write 16 = 2⁴. Then 2^(x+1) = 2⁴ gives x + 1 = 4, so x = 3.",
      "Запишем 16 = 2⁴. Тогда 2^(x+1) = 2⁴ даёт x + 1 = 4, откуда x = 3.",
      {
        choices: [
          ch("x = 3", true, "Верно: x + 1 = 4, x = 3."),
          ch("x = 4", false, "Ты приравнял x к 4, но в показателе x + 1."),
          ch("x = 15", false, "Это 16 − 1, но показатель степени не вычитают так."),
          ch("x = 2", false, "Проверь: 2^(2+1) = 8 ≠ 16."),
        ],
        hints: [
          "Представь 16 как степень двойки: 16 = 2⁴.",
          "Основания равны, значит равны показатели: x + 1 = 4.",
          "Вычти 1: x = 3.",
        ],
      },
    ),
    prob(
      "a5", "hard",
      "Solve the logarithmic equation: log₂x + log₂(x − 2) = 3.",
      "Решите логарифмическое уравнение: log₂x + log₂(x − 2) = 3.",
      "x = 4",
      "x = 4",
      "Domain: x > 2. Combine: log₂(x(x − 2)) = 3, so x² − 2x = 8, i.e. x² − 2x − 8 = 0. Roots are x = 4 and x = −2; only x = 4 lies in the domain.",
      "ОДЗ: x > 2. Объединим: log₂(x(x − 2)) = 3, значит x² − 2x = 8, т.е. x² − 2x − 8 = 0. Корни x = 4 и x = −2; только x = 4 входит в ОДЗ.",
      {
        choices: [
          ch("x = 4", true, "Верно: единственный корень в ОДЗ x > 2."),
          ch("x = 4 или x = −2", false, "x = −2 не входит в ОДЗ: логарифм от отрицательного числа не определён."),
          ch("x = −2", false, "Это посторонний корень, он не входит в ОДЗ x > 2."),
          ch("x = 8", false, "Проверь: log₂8 + log₂6 ≠ 3."),
        ],
        hints: [
          "Запиши ОДЗ: x > 0 и x − 2 > 0, то есть x > 2.",
          "Сумма логарифмов — логарифм произведения: log₂(x(x−2)) = 3, значит x(x−2) = 2³ = 8.",
          "Реши x² − 2x − 8 = 0 и отбрось корни, не входящие в ОДЗ.",
        ],
      },
    ),
    prob(
      "a6", "medium",
      "Solve the inequality |2x − 3| < 5.",
      "Решите неравенство |2x − 3| < 5.",
      "−1 < x < 4",
      "−1 < x < 4",
      "|2x − 3| < 5 means −5 < 2x − 3 < 5, so −2 < 2x < 8, giving −1 < x < 4.",
      "|2x − 3| < 5 означает −5 < 2x − 3 < 5, значит −2 < 2x < 8, откуда −1 < x < 4.",
      {
        choices: [
          ch("−1 < x < 4", true, "Верно: двойное неравенство −5 < 2x−3 < 5."),
          ch("x < 4", false, "Потеряна нижняя граница: модуль даёт два ограничения."),
          ch("x > −1", false, "Потеряна верхняя граница."),
          ch("−4 < x < 1", false, "Знаки сдвинуты неверно: прибавляй 3, а не вычитай."),
        ],
        hints: [
          "|A| < 5 означает −5 < A < 5. Подставь A = 2x − 3.",
          "Прибавь 3 ко всем частям: −2 < 2x < 8.",
          "Раздели на 2: −1 < x < 4.",
        ],
      },
    ),
  ],
};
