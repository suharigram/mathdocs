import type { Section } from "../types";
import { ch, formula, note, p, prob, topic } from "./helpers";

export const multivariableCalculus: Section = {
  slug: "multivariable-calculus",
  title: { en: "Multivariable Calculus", ru: "Многомерный анализ" },
  tagline: {
    en: "Functions of several variables",
    ru: "Функции нескольких переменных",
  },
  description: {
    en: "Multivariable calculus extends limits, derivatives, and integrals to functions of several variables: partial derivatives, gradients, multiple integrals, and changes of coordinates.",
    ru: "Многомерный анализ переносит пределы, производные и интегралы на функции нескольких переменных: частные производные, градиенты, кратные интегралы и замены координат.",
  },
  topics: [
    topic("partial-derivatives", "Partial Derivatives", "Частные производные", [
      p(
        "A partial derivative differentiates with respect to one variable while holding the others fixed. For smooth functions, mixed partials are equal (Clairaut's theorem).",
        "Частная производная дифференцирует по одной переменной при фиксированных остальных. Для гладких функций смешанные производные равны (теорема Клеро).",
      ),
      formula(
        "f_x = \\frac{\\partial f}{\\partial x}, \\qquad f_{xy} = f_{yx}",
        "fₓ = ∂f/∂x;   fₓᵧ = fᵧₓ",
      ),
    ]),
    topic("gradient", "Gradient and Directional Derivatives", "Градиент и производная по направлению", [
      p(
        "The gradient collects all partial derivatives into a vector pointing in the direction of steepest ascent. The directional derivative is its dot product with a unit direction.",
        "Градиент собирает все частные производные в вектор, указывающий направление наибыстрейшего роста. Производная по направлению — его скалярное произведение с единичным направлением.",
      ),
      formula(
        "\\nabla f = (f_x, f_y, f_z), \\qquad D_{\\mathbf{u}}f = \\nabla f \\cdot \\mathbf{u}",
        "∇f = (fₓ, fᵧ, f_z);   Dᵤf = ∇f·u",
      ),
      formula(
        "z = f(a,b) + f_x(a,b)(x-a) + f_y(a,b)(y-b)",
        "z = f(a,b) + fₓ(a,b)(x − a) + fᵧ(a,b)(y − b)",
        "Tangent plane at (a, b)",
        "Касательная плоскость в точке (a, b)",
      ),
    ]),
    topic("multiple-integrals", "Multiple Integrals", "Кратные интегралы", [
      p(
        "Double and triple integrals accumulate quantities over areas and volumes. They are computed as iterated integrals; in polar coordinates the area element gains a factor r.",
        "Двойные и тройные интегралы накапливают величины по площадям и объёмам. Вычисляются как повторные интегралы; в полярных координатах элемент площади получает множитель r.",
      ),
      formula(
        "\\iint_R f\\,dA = \\int_a^b\\!\\int_{g_1(x)}^{g_2(x)} f(x,y)\\,dy\\,dx",
        "∬ f dA = ∫ₐᵇ ∫ f(x,y) dy dx",
      ),
      formula(
        "dA = r\\,dr\\,d\\theta \\quad \\text{(polar)}",
        "dA = r dr dθ   (полярные координаты)",
      ),
    ]),
    topic("change-variables", "Change of Variables and the Jacobian", "Замена переменных и якобиан", [
      p(
        "Substituting new coordinates multiplies the area element by the absolute Jacobian determinant — the local scaling factor of the transformation.",
        "Замена координат умножает элемент площади на модуль определителя Якоби — локальный коэффициент растяжения преобразования.",
      ),
      formula(
        "J = \\det\\frac{\\partial(x,y)}{\\partial(u,v)}, \\qquad \\iint f\\,dx\\,dy = \\iint f\\,|J|\\,du\\,dv",
        "J = det ∂(x,y)/∂(u,v);   ∬ f dx dy = ∬ f·|J| du dv",
      ),
      note(
        "For polar coordinates x = r cos θ, y = r sin θ, the Jacobian is exactly r.",
        "Для полярных координат x = r cos θ, y = r sin θ якобиан равен r.",
      ),
    ]),
    topic("limits-continuity", "Limits and Continuity in Several Variables", "Пределы и непрерывность нескольких переменных", [
      p(
        "A limit must agree along every path of approach — two paths giving different values prove no limit exists. Continuity means the limit equals the function value.",
        "Предел должен совпадать по всем путям приближения — два пути с разными значениями доказывают отсутствие предела. Непрерывность означает равенство предела значению функции.",
      ),
      note(
        "f(x,y) = xy/(x² + y²) has no limit at the origin: along y = x it is 1/2, along y = 0 it is 0.",
        "f(x,y) = xy/(x² + y²) не имеет предела в начале координат: вдоль y = x он 1/2, вдоль y = 0 — 0.",
      ),
    ]),
    topic("chain-rule", "The Multivariable Chain Rule", "Цепное правило нескольких переменных", [
      p(
        "When variables depend on parameters, derivatives add over all paths of dependence — a tree diagram organizes the terms.",
        "Когда переменные зависят от параметров, производные складываются по всем путям зависимости — древовидная схема упорядочивает слагаемые.",
      ),
      formula(
        "\\frac{dz}{dt} = \\frac{\\partial z}{\\partial x}\\frac{dx}{dt} + \\frac{\\partial z}{\\partial y}\\frac{dy}{dt}",
        "dz/dt = (∂z/∂x)(dx/dt) + (∂z/∂y)(dy/dt)",
      ),
    ]),
    topic("extrema", "Local Extrema and the Second Derivative Test", "Локальные экстремумы и тест второй производной", [
      p(
        "Critical points satisfy ∇f = 0. The Hessian determinant D = fₓₓfᵧᵧ − fₓᵧ² classifies them: D > 0 with fₓₓ > 0 gives a minimum, D > 0 with fₓₓ < 0 a maximum, D < 0 a saddle.",
        "Критические точки удовлетворяют ∇f = 0. Определитель гессиана D = fₓₓfᵧᵧ − fₓᵧ² классифицирует их: D > 0 и fₓₓ > 0 — минимум, D > 0 и fₓₓ < 0 — максимум, D < 0 — седло.",
      ),
      formula(
        "D = f_{xx}f_{yy} - f_{xy}^2",
        "D = fₓₓfᵧᵧ − fₓᵧ²",
      ),
    ]),
    topic("cylindrical-spherical", "Cylindrical and Spherical Coordinates", "Цилиндрические и сферические координаты", [
      p(
        "Cylindrical coordinates (r, θ, z) suit axial symmetry; spherical (ρ, θ, φ) suit radial symmetry. Volume elements gain Jacobian factors r and ρ² sin φ.",
        "Цилиндрические координаты (r, θ, z) подходят для осевой симметрии; сферические (ρ, θ, φ) — для радиальной. Элементы объёма получают якобианы r и ρ² sin φ.",
      ),
      formula(
        "dV = r\\,dr\\,d\\theta\\,dz, \\qquad dV = \\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta",
        "dV = r dr dθ dz;   dV = ρ²sin φ dρ dφ dθ",
      ),
    ]),
  ],
  problems: [
    prob(
      "mv1", "easy",
      "For f(x, y) = x²y + y³, find ∂f/∂x.",
      "Для f(x, y) = x²y + y³ найдите ∂f/∂x.",
      "2xy",
      "2xy",
      "Treat y as constant: ∂/∂x (x²y) = 2xy, and y³ vanishes.",
      "Считаем y константой: ∂/∂x (x²y) = 2xy, а y³ исчезает.",
      {
        choices: [
          ch("2xy", true, "Верно: y считается константой, ∂/∂x (x²y) = 2xy, а y³ от x не зависит."),
          ch("2xy + 3y²", false, "Это сумма обеих частных производных: при ∂/∂x член y³ исчезает, а не даёт 3y²."),
          ch("x² + 3y²", false, "Это ∂f/∂y, а не ∂f/∂x: дифференцировать нужно по x, считая y константой."),
          ch("2x", false, "Потерян множитель y: константа y при дифференцировании x²y по x сохраняется."),
        ],
        hints: [
          "Частная производная по x означает: считай y константой.",
          "Член y³ не содержит x, его производная по x равна нулю.",
          "Остаётся продифференцировать x²y: константу y выносим, (x²)′ = 2x.",
        ],
      },
    ),
    prob(
      "mv2", "easy",
      "Find ∇f at (1, 2) for f(x, y) = x² + y².",
      "Найдите ∇f в точке (1, 2) для f(x, y) = x² + y².",
      "(2, 4)",
      "(2, 4)",
      "∇f = (2x, 2y); at (1, 2) this is (2, 4).",
      "∇f = (2x, 2y); в точке (1, 2) это (2, 4).",
      {
        choices: [
          ch("(2, 4)", true, "Верно: ∇f = (2x, 2y), подстановка (1, 2) даёт (2, 4)."),
          ch("(4, 2)", false, "Компоненты перепутаны местами: первая — 2x = 2, вторая — 2y = 4."),
          ch("(1, 2)", false, "Это сама точка, а не градиент: нужно вычислить частные производные (2x, 2y)."),
          ch("(2, 2)", false, "Вторая компонента неверна: 2y при y = 2 равно 4, а не 2."),
        ],
        hints: [
          "Градиент — вектор из частных производных: ∇f = (∂f/∂x, ∂f/∂y).",
          "Для f = x² + y² частные производные равны 2x и 2y.",
          "Подставь координаты точки: x = 1, y = 2.",
        ],
      },
    ),
    prob(
      "mv3", "medium",
      "Evaluate ∬ xy dA over the rectangle [0,1] × [0,2].",
      "Вычислите ∬ xy dA по прямоугольнику [0,1] × [0,2].",
      "1",
      "1",
      "The integral separates: (∫₀¹ x dx)(∫₀² y dy) = (1/2)·2 = 1.",
      "Интеграл разделяется: (∫₀¹ x dx)(∫₀² y dy) = (1/2)·2 = 1.",
      {
        choices: [
          ch("1", true, "Верно: интеграл распадается в произведение (1/2)·2 = 1."),
          ch("1/2", false, "Это только ∫₀¹ x dx: потерян множитель ∫₀² y dy = 2."),
          ch("2", false, "Это только ∫₀² y dy: нужно ещё умножить на ∫₀¹ x dx = 1/2."),
          ch("1/4", false, "Так получилось бы для квадрата [0,1]×[0,1], а вторая сторона идёт до 2: ∫₀² y dy = 2."),
        ],
        hints: [
          "Подынтегральная функция xy разделяется, область — прямоугольник: двойной интеграл распадается в произведение двух обычных.",
          "Вычисли каждый множитель: ∫₀¹ x dx = 1/2 и ∫₀² y dy = y²/2 |₀² = 2.",
          "Перемножь результаты: (1/2)·2.",
        ],
      },
    ),
    prob(
      "mv4", "medium",
      "Find the directional derivative of f = x² + y² at (1,1) in direction (3/5, 4/5).",
      "Найдите производную f = x² + y² в точке (1,1) по направлению (3/5, 4/5).",
      "14/5",
      "14/5",
      "∇f(1,1) = (2,2). Dot with the unit vector: 2·(3/5) + 2·(4/5) = 14/5.",
      "∇f(1,1) = (2,2). Скалярное произведение с единичным вектором: 2·(3/5) + 2·(4/5) = 14/5.",
      {
        choices: [
          ch("14/5", true, "Верно: ∇f(1,1) = (2,2), скалярное произведение с (3/5, 4/5) даёт 6/5 + 8/5 = 14/5."),
          ch("14", false, "Взято направление (3,4) без нормировки: вектор направления должен быть единичным, делим на 5."),
          ch("7/5", false, "Потерян множитель 2 в градиенте: ∇f = (2x, 2y) = (2,2), а не (1,1)."),
          ch("2", false, "Это одна компонента градиента: производная по направлению — скалярное произведение ∇f·u, а не отдельная компонента."),
        ],
        hints: [
          "Производная по направлению — скалярное произведение градиента на единичный вектор направления.",
          "Найди градиент в точке: ∇f = (2x, 2y), в (1,1) это (2,2).",
          "Вычисли 2·(3/5) + 2·(4/5) и сложи дроби.",
        ],
      },
    ),
    prob(
      "mv5", "hard",
      "Compute the area of the unit disk using a polar double integral.",
      "Вычислите площадь единичного круга двойным интегралом в полярных координатах.",
      "π",
      "π",
      "S = ∫₀^{2π}∫₀¹ r dr dθ = 2π·(1/2) = π.",
      "S = ∫₀^{2π}∫₀¹ r dr dθ = 2π·(1/2) = π.",
      {
        choices: [
          ch("π", true, "Верно: ∫₀¹ r dr = 1/2, умножаем на полный угол 2π — получаем π."),
          ch("2π", false, "Забыт множитель r в элементе площади или интеграл ∫₀¹ r dr = 1/2: без него выходит 2π."),
          ch("π/2", false, "Взят угол от 0 до π вместо 0 до 2π: полный круг заметает угол 2π."),
          ch("1", false, "Потерян угловой интеграл ∫₀^{2π} dθ = 2π: площадь — не только ∫₀¹ r dr."),
        ],
        hints: [
          "Площадь — это ∬ 1 dA; в полярных координатах элемент площади dA = r dr dθ.",
          "Пределы для единичного круга: r от 0 до 1, θ от 0 до 2π.",
          "Вычисли ∫₀¹ r dr = 1/2 и умножь на ∫₀^{2π} dθ = 2π.",
        ],
      },
    ),
  ],
};
