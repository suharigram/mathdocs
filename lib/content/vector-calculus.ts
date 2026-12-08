import type { Section } from "../types";
import { ch, formula, list, note, p, prob, topic } from "./helpers";

export const vectorCalculus: Section = {
  slug: "vector-calculus",
  title: { en: "Vector Calculus", ru: "Векторный анализ" },
  tagline: {
    en: "Fields, flows, and the great integral theorems",
    ru: "Поля, потоки и великие интегральные теоремы",
  },
  description: {
    en: "Vector calculus studies vector fields — forces, velocities, electromagnetism. Divergence and curl measure sources and rotation; Green's, Stokes', and the divergence theorem connect integrals over regions to integrals over their boundaries.",
    ru: "Векторный анализ изучает векторные поля — силы, скорости, электромагнетизм. Дивергенция и ротор измеряют источники и вращение; теоремы Грина, Стокса и Остроградского связывают интегралы по областям с интегралами по их границам.",
  },
  topics: [
    topic("fields", "Vector Fields and Conservative Fields", "Векторные поля и потенциальные поля", [
      p(
        "A vector field assigns a vector to each point. A field is conservative when it is a gradient, F = ∇φ; then line integrals depend only on endpoints, and closed-loop integrals vanish.",
        "Векторное поле сопоставляет каждой точке вектор. Поле потенциально, если оно является градиентом, F = ∇φ; тогда криволинейные интегралы зависят только от концов, а интегралы по замкнутым контурам равны нулю.",
      ),
      formula(
        "\\mathbf{F} = \\nabla\\varphi \\;\\Rightarrow\\; \\int_C \\mathbf{F}\\cdot d\\mathbf{r} = \\varphi(B) - \\varphi(A)",
        "F = ∇φ  ⇒  ∫ F·dr = φ(B) − φ(A)",
      ),
    ]),
    topic("div-curl", "Divergence and Curl", "Дивергенция и ротор", [
      p(
        "Divergence measures net outflow from an infinitesimal volume (sources and sinks); curl measures infinitesimal rotation. Both are built from the del operator ∇.",
        "Дивергенция измеряет суммарный выток из бесконечно малого объёма (источники и стоки); ротор измеряет бесконечно малое вращение. Оба строятся из оператора ∇.",
      ),
      formula(
        "\\nabla\\cdot\\mathbf{F} = F_{1x} + F_{2y} + F_{3z}, \\qquad \\nabla\\times\\mathbf{F}",
        "div F = ∂F₁/∂x + ∂F₂/∂y + ∂F₃/∂z;   rot F = ∇×F",
      ),
      list(
        ["curl(grad f) = 0 always", "rot(grad f) = 0 всегда"],
        ["div(curl F) = 0 always", "div(rot F) = 0 всегда"],
      ),
    ]),
    topic("line-green", "Line Integrals and Green's Theorem", "Криволинейные интегралы и теорема Грина", [
      p(
        "A line integral accumulates a field along a curve — work done by a force, for instance. Green's theorem converts a circulation around a plane loop into a double integral of curl over the enclosed region.",
        "Криволинейный интеграл накапливает поле вдоль кривой — например, работу силы. Теорема Грина превращает циркуляцию по плоскому контуру в двойной интеграл ротора по охваченной области.",
      ),
      formula(
        "\\oint_C P\\,dx + Q\\,dy = \\iint_R \\left(\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right) dA",
        "∮ P dx + Q dy = ∬ (∂Q/∂x − ∂P/∂y) dA",
        "Green's theorem (counterclockwise C)",
        "Теорема Грина (C против часовой стрелки)",
      ),
    ]),
    topic("surface-theorems", "Surface Integrals and the Big Theorems", "Поверхностные интегралы и основные теоремы", [
      p(
        "Flux measures how much field crosses a surface. Stokes' theorem generalizes Green's to surfaces in space; the divergence theorem converts flux through a closed surface into a volume integral of divergence.",
        "Поток измеряет, сколько поля проходит через поверхность. Теорема Стокса обобщает теорему Грина на поверхности в пространстве; теорема Остроградского превращает поток через замкнутую поверхность в объёмный интеграл дивергенции.",
      ),
      formula(
        "\\oint_C \\mathbf{F}\\cdot d\\mathbf{r} = \\iint_S (\\nabla\\times\\mathbf{F})\\cdot\\mathbf{n}\\,dS",
        "∮ F·dr = ∬ (rot F)·n dS",
        "Stokes' theorem",
        "Теорема Стокса",
      ),
      formula(
        "\\iint_{\\partial V} \\mathbf{F}\\cdot\\mathbf{n}\\,dS = \\iiint_V (\\nabla\\cdot\\mathbf{F})\\,dV",
        "∬ F·n dS = ∭ div F dV",
        "Divergence theorem (Gauss–Ostrogradsky)",
        "Теорема Остроградского–Гаусса",
      ),
      note(
        "All three theorems are one idea: the integral of a derivative over a region equals the field's behavior on the boundary.",
        "Все три теоремы — одна идея: интеграл производной по области равен поведению поля на границе.",
      ),
    ]),
    topic("parametrizations", "Parametrized Curves and Surfaces", "Параметризованные кривые и поверхности", [
      p(
        "Curves are r(t); surfaces are r(u,v). Tangent vectors come from partial derivatives, and the normal is their cross product — the geometry behind line and surface integrals.",
        "Кривые — r(t); поверхности — r(u,v). Касательные векторы получаются частными производными, нормаль — их векторным произведением; это геометрия, стоящая за криволинейными и поверхностными интегралами.",
      ),
      formula(
        "\\mathbf{n} = \\mathbf{r}_u \\times \\mathbf{r}_v, \\qquad dS = |\\mathbf{r}_u \\times \\mathbf{r}_v|\\,du\\,dv",
        "n = rᵤ × rᵥ;   dS = |rᵤ × rᵥ| du dv",
      ),
    ]),
    topic("maxwell", "Fields in Physics: Maxwell's Equations", "Поля в физике: уравнения Максвелла", [
      p(
        "Vector calculus is the language of electromagnetism: divergence of E gives charge density, curl of E gives changing magnetic flux, and so on. The four Maxwell equations unify electricity, magnetism, and light.",
        "Векторный анализ — язык электромагнетизма: дивергенция E даёт плотность заряда, ротор E — изменение магнитного потока, и так далее. Четыре уравнения Максвелла объединяют электричество, магнетизм и свет.",
      ),
      formula(
        "\\nabla\\cdot\\mathbf{E} = \\rho/\\varepsilon_0, \\quad \\nabla\\times\\mathbf{E} = -\\frac{\\partial\\mathbf{B}}{\\partial t}",
        "div E = ρ/ε₀;   rot E = −∂B/∂t",
        "Two of Maxwell's equations (differential form)",
        "Два из уравнений Максвелла (дифференциальная форма)",
      ),
    ]),
  ],
  problems: [
    prob(
      "vc1", "easy",
      "Find div F for F(x, y, z) = (x, y, z).",
      "Найдите div F для F(x, y, z) = (x, y, z).",
      "3",
      "3",
      "∂x/∂x + ∂y/∂y + ∂z/∂z = 1 + 1 + 1 = 3.",
      "∂x/∂x + ∂y/∂y + ∂z/∂z = 1 + 1 + 1 = 3.",
      {
        choices: [
          ch("3", true, "Верно: каждая частная производная равна 1, сумма трёх единиц даёт 3."),
          ch("0", false, "Дивергенция этого поля положительна: оно всюду расходится от начала координат, а не безисточниково."),
          ch("1", false, "Учтена только одна компонента: дивергенция суммирует все три — ∂x/∂x + ∂y/∂y + ∂z/∂z."),
          ch("(1, 1, 1)", false, "Дивергенция — скаляр, а не вектор: частные производные складываются в число."),
        ],
        hints: [
          "Дивергенция — сумма частных производных компонент поля по их переменным.",
          "Здесь три слагаемых: ∂x/∂x, ∂y/∂y, ∂z/∂z.",
          "Каждая производная равна 1; сложи три единицы.",
        ],
      },
    ),
    prob(
      "vc2", "easy",
      "What is curl(∇f) for any smooth function f?",
      "Чему равен rot(∇f) для любой гладкой функции f?",
      "0",
      "0",
      "Mixed partials cancel pairwise: curl of a gradient is identically zero.",
      "Смешанные производные попарно сокращаются: ротор градиента тождественно нулевой.",
      {
        choices: [
          ch("0", true, "Верно: ротор градиента тождественно нулевой — смешанные производные попарно сокращаются."),
          ch("∇f", false, "Ротор градиента — не сам градиент, а нулевой вектор: это тождество векторного анализа."),
          ch("Δf (лапласиан f)", false, "Лапласиан — это дивергенция градиента, а не ротор: rot(grad f) = 0."),
          ch("Зависит от f", false, "Для любой гладкой f смешанные производные равны, поэтому ротор градиента всегда нулевой."),
        ],
        hints: [
          "Вспомни тождества векторного анализа: что даёт ротор от градиента?",
          "Компоненты ротора содержат разности смешанных производных, например fᵧₓ − fₓᵧ.",
          "Для гладкой функции смешанные производные равны (теорема Клеро), значит каждая разность — ноль.",
        ],
      },
    ),
    prob(
      "vc3", "medium",
      "Compute the work of F = (y, x) along any path from (0,0) to (1,1).",
      "Вычислите работу поля F = (y, x) вдоль любого пути из (0,0) в (1,1).",
      "1",
      "1",
      "F = ∇(xy), so work = φ(1,1) − φ(0,0) = 1 − 0 = 1, independent of path.",
      "F = ∇(xy), поэтому работа = φ(1,1) − φ(0,0) = 1 − 0 = 1, независимо от пути.",
      {
        choices: [
          ch("1", true, "Верно: поле потенциально с потенциалом xy, работа равна разности потенциалов на концах: 1 − 0."),
          ch("0", false, "Ноль был бы для замкнутого контура; здесь путь из (0,0) в (1,1), разность потенциалов равна 1."),
          ch("2", false, "Похоже, компоненты сложили на конце пути: работа — разность потенциалов φ(B) − φ(A), а не сумма компонент."),
          ch("1/2", false, "Это вклад только одного слагаемого ∫ y dx вдоль пути; работа включает также ∫ x dy, вместе давая 1."),
        ],
        hints: [
          "Проверь, потенциально ли поле: ищи функцию φ с ∇φ = (y, x).",
          "Подходит φ = xy: φₓ = y, φᵧ = x. Работа в потенциальном поле зависит только от концов.",
          "Вычисли φ(1,1) − φ(0,0) = 1·1 − 0·0.",
        ],
      },
    ),
    prob(
      "vc4", "medium",
      "Use Green's theorem to evaluate ∮ (−y dx + x dy) around the unit circle.",
      "Используя теорему Грина, вычислите ∮ (−y dx + x dy) по единичной окружности.",
      "2π",
      "2π",
      "∂Q/∂x − ∂P/∂y = 1 − (−1) = 2, so the integral is 2·area = 2π.",
      "∂Q/∂x − ∂P/∂y = 1 − (−1) = 2, значит интеграл равен 2·площадь = 2π.",
      {
        choices: [
          ch("2π", true, "Верно: подынтегральное выражение ∂Q/∂x − ∂P/∂y = 2, интеграл равен 2·площадь круга = 2π."),
          ch("π", false, "Потерян множитель 2: ∂Q/∂x − ∂P/∂y = 1 − (−1) = 2, а не 1."),
          ch("0", false, "Ноль получился бы при ∂Q/∂x = ∂P/∂y; здесь они равны 1 и −1, разность равна 2."),
          ch("4π", false, "Удвоено дважды: интеграл равен 2·площадь = 2π, площадь единичного круга — π."),
        ],
        hints: [
          "Теорема Грина: ∮ P dx + Q dy = ∬ (∂Q/∂x − ∂P/∂y) dA по области внутри контура.",
          "Здесь P = −y, Q = x: найди ∂Q/∂x и ∂P/∂y и их разность.",
          "Разность равна 2, значит интеграл — 2·площадь единичного круга.",
        ],
      },
    ),
    prob(
      "vc5", "hard",
      "Find the outward flux of F = (x, y, z) through the sphere of radius R.",
      "Найдите внешний поток поля F = (x, y, z) через сферу радиуса R.",
      "4πR³",
      "4πR³",
      "div F = 3, so by the divergence theorem flux = 3·volume = 3·(4/3)πR³ = 4πR³.",
      "div F = 3, поэтому по теореме Остроградского поток = 3·объём = 3·(4/3)πR³ = 4πR³.",
      {
        choices: [
          ch("4πR³", true, "Верно: div F = 3, поток = 3·объём шара = 3·(4/3)πR³ = 4πR³."),
          ch("(4/3)πR³", false, "Это просто объём шара: забыли умножить на дивергенцию, равную 3."),
          ch("4πR²", false, "Это площадь сферы: поток здесь равен 3·объём, а не площадь поверхности."),
          ch("12πR³", false, "Лишний множитель 3: объём шара уже содержит 4/3, и 3·(4/3)πR³ = 4πR³."),
        ],
        hints: [
          "Теорема Остроградского: поток через замкнутую поверхность равен интегралу дивергенции по объёму.",
          "Найди div F для F = (x, y, z): она равна 3.",
          "Поток = 3·объём шара; объём шара радиуса R равен (4/3)πR³.",
        ],
      },
    ),
  ],
};
