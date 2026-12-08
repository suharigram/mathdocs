import type { Section } from "../types";
import { ch, formula, note, p, prob, topic } from "./helpers";

export const differentialGeometry: Section = {
  slug: "differential-geometry",
  title: { en: "Differential Geometry", ru: "Дифференциальная геометрия" },
  tagline: {
    en: "Curves, surfaces, and curvature",
    ru: "Кривые, поверхности и кривизна",
  },
  description: {
    en: "Differential geometry applies calculus to curved shapes: arc length and curvature of curves, metrics and curvature of surfaces. Its crowning result, Gauss–Bonnet, ties local geometry to global topology; it is the language of general relativity.",
    ru: "Дифференциальная геометрия применяет анализ к искривлённым формам: длина дуги и кривизна кривых, метрика и кривизна поверхностей. Её венец — теорема Гаусса–Бонне, связывающая локальную геометрию с глобальной топологией; это язык общей теории относительности.",
  },
  topics: [
    topic("curves", "Curves and the Frenet Frame", "Кривые и репер Френе", [
      p(
        "A regular curve r(t) has arc length ∫|r′|dt. Curvature measures how fast the unit tangent turns; the Frenet frame (tangent, normal, binormal) moves along the curve.",
        "Регулярная кривая r(t) имеет длину дуги ∫|r′|dt. Кривизна измеряет скорость поворота единичной касательной; репер Френе (касательная, нормаль, бинормаль) движется вдоль кривой.",
      ),
      formula(
        "s = \\int |\\mathbf{r}'(t)|\\,dt, \\qquad \\kappa = \\frac{|\\mathbf{r}' \\times \\mathbf{r}''|}{|\\mathbf{r}'|^3}",
        "s = ∫ |r′(t)| dt;   κ = |r′ × r″| / |r′|³",
      ),
    ]),
    topic("surfaces", "Surfaces and the First Fundamental Form", "Поверхности и первая квадратичная форма", [
      p(
        "A parametrized surface r(u,v) inherits a metric from space: the first fundamental form E du² + 2F du dv + G dv² measures lengths, angles, and area intrinsically.",
        "Параметризованная поверхность r(u,v) наследует метрику из пространства: первая квадратичная форма E du² + 2F du dv + G dv² измеряет длины, углы и площадь внутренним образом.",
      ),
      formula(
        "ds^2 = E\\,du^2 + 2F\\,du\\,dv + G\\,dv^2, \\qquad dA = \\sqrt{EG - F^2}\\,du\\,dv",
        "ds² = E du² + 2F du dv + G dv²;   dA = √(EG − F²) du dv",
      ),
    ]),
    topic("gaussian-curvature", "Gaussian Curvature", "Гауссова кривизна", [
      p(
        "The principal curvatures κ₁, κ₂ are extreme normal curvatures; their product K is Gaussian curvature. Gauss's Theorema Egregium: K is intrinsic — a flat map cannot preserve it, which is why every map projection distorts.",
        "Главные кривизны κ₁, κ₂ — экстремальные нормальные кривизны; их произведение K — гауссова кривизна. Theorema Egregium Гаусса: K внутренняя — плоская карта не может её сохранить, поэтому любая проекция искажает.",
      ),
      formula(
        "K = \\kappa_1 \\kappa_2; \\quad K_{\\text{sphere}} = \\frac{1}{R^2}, \\quad K_{\\text{plane}} = 0",
        "K = κ₁κ₂;   K(сферы) = 1/R²;   K(плоскости) = 0",
      ),
      note(
        "Saddle points have K < 0; cylinders have K = 0 (one principal curvature vanishes) — that is why a sheet of paper rolls but cannot wrap a ball.",
        "В седловых точках K < 0; у цилиндра K = 0 (одна главная кривизна нулевая) — поэтому лист бумаги сворачивается в трубку, но не облегает шар.",
      ),
    ]),
    topic("gauss-bonnet", "The Gauss–Bonnet Theorem", "Теорема Гаусса–Бонне", [
      p(
        "Total Gaussian curvature plus boundary geodesic curvature equals 2π times the Euler characteristic. A sphere's total curvature is 4π no matter how it is bent.",
        "Полная гауссова кривизна плюс геодезическая кривизна границы равны 2π, умноженным на эйлерову характеристику. Полная кривизна сферы равна 4π, как бы её ни гнули.",
      ),
      formula(
        "\\iint_M K\\,dA + \\oint_{\\partial M} \\kappa_g\\,ds = 2\\pi\\,\\chi(M)",
        "∬ K dA + ∮ κ_g ds = 2π·χ(M)",
      ),
    ]),
    topic("manifolds-tangent", "Smooth Manifolds and Tangent Spaces", "Гладкие многообразия и касательные пространства", [
      p(
        "Smooth manifolds carry compatible charts; tangent vectors are derivations or curve velocities. The tangent bundle collects all tangent spaces; vector fields are its sections.",
        "Гладкие многообразия несут согласованные карты; касательные векторы — дифференцирования или скорости кривых. Касательное расслоение собирает все касательные пространства; векторные поля — его сечения.",
      ),
      formula(
        "T_pM, \\qquad TM = \\bigsqcup_p T_pM",
        "TₚM;   TM = ∪ TₚM",
      ),
    ]),
    topic("forms", "Differential Forms and Exterior Calculus", "Дифференциальные формы и внешнее исчисление", [
      p(
        "k-forms integrate over k-dimensional surfaces; the exterior derivative d satisfies d² = 0 and unifies grad, curl, div. Stokes' theorem ∫_M dω = ∫_∂M ω is the master identity.",
        "k-формы интегрируются по k-мерным поверхностям; внешний дифференциал d удовлетворяет d² = 0 и объединяет grad, rot, div. Теорема Стокса ∫_M dω = ∫_∂M ω — главное тождество.",
      ),
      formula(
        "\\int_M d\\omega = \\int_{\\partial M} \\omega, \\qquad d^2 = 0",
        "∫_M dω = ∫_∂M ω;   d² = 0",
        "Generalized Stokes theorem",
        "Обобщённая теорема Стокса",
      ),
    ]),
    topic("connections", "Connections and Covariant Derivatives", "Связности и ковариантные производные", [
      p(
        "Comparing vectors at different points needs a connection. The Levi-Civita connection is the unique torsion-free metric-compatible one; its Christoffel symbols encode how coordinates twist.",
        "Сравнение векторов в разных точках требует связности. Связность Леви-Чивиты — единственная без кручения и согласованная с метрикой; её символы Кристоффеля кодируют закрутку координат.",
      ),
      formula(
        "\\nabla_{\\partial_i}\\partial_j = \\Gamma^k_{ij}\\,\\partial_k",
        "∇ᵢ∂ⱼ = Γᵏᵢⱼ∂ₖ",
      ),
    ]),
    topic("riemannian", "Riemannian Metrics and Geodesics", "Римановы метрики и геодезические", [
      p(
        "A Riemannian metric gives inner products on tangent spaces, hence lengths and angles. Geodesics locally minimize length and satisfy the geodesic equation; general relativity makes gravity the geodesics of spacetime.",
        "Риманова метрика задаёт скалярные произведения в касательных пространствах, отсюда длины и углы. Геодезические локально минимизируют длину и удовлетворяют уравнению геодезических; ОТО делает гравитацию геодезическими пространства-времени.",
      ),
      formula(
        "\\ddot{x}^k + \\Gamma^k_{ij}\\dot{x}^i\\dot{x}^j = 0",
        "ẍᵏ + Γᵏᵢⱼẋⁱẋʲ = 0",
        "Geodesic equation",
        "Уравнение геодезических",
      ),
    ]),
    topic("curvature-tensor", "Riemann and Ricci Curvature", "Тензоры кривизны Римана и Риччи", [
      p(
        "The Riemann tensor measures failure of parallel transport around loops; its contractions give Ricci curvature and scalar curvature. Einstein's equation Gμν = 8πTμν equates geometry with matter.",
        "Тензор Римана измеряет отказ параллельного переноса вокруг петель; его свёртки дают кривизну Риччи и скалярную кривизну. Уравнение Эйнштейна Gμν = 8πTμν приравнивает геометрию материи.",
      ),
      formula(
        "R^\\rho{}_{\\sigma\\mu\\nu}, \\qquad G_{\\mu\\nu} = 8\\pi\\,T_{\\mu\\nu}",
        "R^ρ_σμν;   Gμν = 8πTμν",
        "Riemann tensor; Einstein equation (geometric units)",
        "Тензор Римана; уравнение Эйнштейна (геометрические единицы)",
      ),
    ]),
  ],
  problems: [
    prob(
      "dg1", "easy",
      "Find the length of a circle of radius R.",
      "Найдите длину окружности радиуса R.",
      "2πR",
      "2πR",
      "Parametrize r(t) = (R cos t, R sin t), |r′| = R; integrate over [0, 2π]: 2πR.",
      "Параметризуем r(t) = (R cos t, R sin t), |r′| = R; интегрируем по [0, 2π]: 2πR.",
      {
        choices: [
          ch("2πR", true, "Верно: |r′| = R, интеграл по [0, 2π] даёт 2πR."),
          ch("πR²", false, "Это площадь круга, а не длина окружности; длина линейна по R."),
          ch("πR", false, "Это длина полуокружности: параметр t пробегает [0, π], а нужен полный оборот [0, 2π]."),
          ch("2πR²", false, "Лишний множитель R: скорость |r′| = R, а не R²; проверь вычисление производной."),
        ],
        hints: [
          "Параметризуй окружность: r(t) = (R cos t, R sin t), t ∈ [0, 2π].",
          "Найди скорость: |r′(t)| = R — она постоянна.",
          "Длина — интеграл скорости: ∫₀²π R dt = R·2π.",
        ],
      },
    ),
    prob(
      "dg2", "easy",
      "What is the curvature of a straight line?",
      "Чему равна кривизна прямой?",
      "0",
      "0",
      "The tangent never turns: r″ = 0, so κ = 0.",
      "Касательная не поворачивается: r″ = 0, значит κ = 0.",
      {
        choices: [
          ch("0", true, "Верно: касательная не поворачивается, r″ = 0, значит κ = 0."),
          ch("1", false, "Кривизна 1 была бы у окружности радиуса 1; прямая не поворачивает вовсе."),
          ch("∞", false, "Бесконечная кривизна бывает в точке излома; прямая гладкая и не искривлена."),
          ch("1/R", false, "Это кривизна окружности радиуса R; у прямой радиус кривизны бесконечен, а κ = 0."),
        ],
        hints: [
          "Кривизна измеряет, как быстро поворачивается единичная касательная.",
          "У прямой r(t) = a + tv вторая производная r″ = 0.",
          "Подставь в формулу κ = |r′ × r″|/|r′|³ — числитель равен нулю.",
        ],
      },
    ),
    prob(
      "dg3", "medium",
      "Find the curvature of a circle of radius R.",
      "Найдите кривизну окружности радиуса R.",
      "1/R",
      "1/R",
      "For r(t) = (R cos t, R sin t): |r′| = R, |r′ × r″| = R², so κ = R²/R³ = 1/R.",
      "Для r(t) = (R cos t, R sin t): |r′| = R, |r′ × r″| = R², значит κ = R²/R³ = 1/R.",
      {
        choices: [
          ch("1/R", true, "Верно: κ = |r′ × r″|/|r′|³ = R²/R³ = 1/R."),
          ch("R", false, "Кривизна обратна радиусу: чем больше окружность, тем меньше она искривлена."),
          ch("1/R²", false, "Это гауссова кривизна сферы радиуса R; кривизна плоской кривой — 1/R."),
          ch("2πR", false, "Это длина окружности, а не кривизна."),
        ],
        hints: [
          "Возьми параметризацию r(t) = (R cos t, R sin t) и формулу κ = |r′ × r″|/|r′|³.",
          "Вычисли: |r′| = R, |r′ × r″| = R².",
          "Раздели: κ = R²/R³ = 1/R — кривизна обратна радиусу.",
        ],
      },
    ),
    prob(
      "dg4", "medium",
      "What is the Gaussian curvature of a sphere of radius 2?",
      "Чему равна гауссова кривизна сферы радиуса 2?",
      "1/4",
      "1/4",
      "Both principal curvatures equal 1/R = 1/2, so K = (1/2)² = 1/4.",
      "Обе главные кривизны равны 1/R = 1/2, значит K = (1/2)² = 1/4.",
      {
        choices: [
          ch("1/4", true, "Верно: обе главные кривизны 1/2, K = (1/2)·(1/2) = 1/4."),
          ch("1/2", false, "Это одна главная кривизна 1/R; гауссова — их произведение: (1/2)²."),
          ch("4", false, "Ты взял R² вместо 1/R²: при R = 2 гауссова кривизна равна 1/4."),
          ch("2", false, "Ты взял сам радиус; кривизна равна 1/R² и при R = 2 даёт 1/4."),
        ],
        hints: [
          "Гауссова кривизна — произведение главных кривизн: K = κ₁κ₂.",
          "У сферы радиуса R обе главные кривизны равны 1/R; здесь это 1/2.",
          "Перемножь: K = (1/2)·(1/2) = 1/4.",
        ],
      },
    ),
    prob(
      "dg5", "hard",
      "Use Gauss–Bonnet to find the total curvature of the unit sphere and its Euler characteristic.",
      "Используя теорему Гаусса–Бонне, найдите полную кривизну единичной сферы и её эйлерову характеристику.",
      "Total curvature 4π; χ = 2",
      "Полная кривизна 4π; χ = 2",
      "K = 1 everywhere, area 4π, so ∫K dA = 4π = 2πχ, giving χ = 2. No boundary term for a closed surface.",
      "K = 1 всюду, площадь 4π, значит ∫K dA = 4π = 2πχ, откуда χ = 2. У замкнутой поверхности граничного члена нет.",
      {
        choices: [
          ch("Полная кривизна 4π; χ = 2", true, "Верно: K = 1, площадь 4π, ∫K dA = 4π = 2πχ, откуда χ = 2."),
          ch("Полная кривизна 2π; χ = 1", false, "χ = 1 было бы у проективной плоскости; у сферы χ = 2, а полная кривизна 2π·2 = 4π."),
          ch("Полная кривизна 4π; χ = 4", false, "Ошибка в делении: χ = (∫K dA)/(2π) = 4π/2π = 2, а не 4."),
          ch("Полная кривизна π; χ = 1/2", false, "π — площадь единичного круга; площадь сферы 4π, и χ замкнутой поверхности — целое число."),
        ],
        hints: [
          "У единичной сферы K = 1 всюду, а площадь равна 4π — чему равен ∫K dA?",
          "Теорема Гаусса–Бонне для замкнутой поверхности: ∫K dA = 2πχ (граничного члена нет).",
          "Подставь: 4π = 2πχ, откуда χ = 2.",
        ],
      },
    ),
  ],
};
