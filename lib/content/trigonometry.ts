import type { Section } from "../types";
import { ch, example, formula, list, note, p, prob, topic } from "./helpers";

export const trigonometry: Section = {
  slug: "trigonometry",
  title: { en: "Trigonometry", ru: "Тригонометрия" },
  tagline: {
    en: "Angles, circles, and periodic functions",
    ru: "Углы, окружности и периодические функции",
  },
  description: {
    en: "Trigonometry connects angles with side ratios in triangles and, through the unit circle, with periodic functions. It is essential for geometry, calculus, waves, and physics.",
    ru: "Тригонометрия связывает углы с отношениями сторон в треугольниках, а через единичную окружность — с периодическими функциями. Она необходима для геометрии, анализа, теории волн и физики.",
  },
  topics: [
    topic("unit-circle", "Radians and the Unit Circle", "Радианы и единичная окружность", [
      p(
        "One full turn is 360° = 2π radians, so 180° = π rad. On the unit circle, a point at angle θ has coordinates (cos θ, sin θ); the tangent is sin θ / cos θ.",
        "Полный оборот — 360° = 2π радиан, поэтому 180° = π рад. На единичной окружности точка с углом θ имеет координаты (cos θ, sin θ); тангенс равен sin θ / cos θ.",
      ),
      formula(
        "\\theta_{\\text{rad}} = \\theta_{\\text{deg}} \\cdot \\frac{\\pi}{180}",
        "θ(рад) = θ(град) · π/180",
      ),
      list(
        ["sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2", "sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2"],
        ["cos 30° = √3/2, cos 45° = √2/2, cos 60° = 1/2", "cos 30° = √3/2, cos 45° = √2/2, cos 60° = 1/2"],
        ["tan 45° = 1; tan is undefined where cos θ = 0", "tg 45° = 1; тангенс не определён там, где cos θ = 0"],
      ),
    ]),
    topic("identities", "Key Identities", "Основные тождества", [
      p(
        "The Pythagorean identity follows directly from the unit circle. Double-angle formulas express functions of 2x through functions of x.",
        "Основное тригонометрическое тождество следует прямо из единичной окружности. Формулы двойного угла выражают функции от 2x через функции от x.",
      ),
      formula(
        "\\sin^2 x + \\cos^2 x = 1, \\qquad \\tan x = \\frac{\\sin x}{\\cos x}",
        "sin²x + cos²x = 1;   tg x = sin x / cos x",
      ),
      formula(
        "\\sin 2x = 2\\sin x\\cos x, \\qquad \\cos 2x = \\cos^2 x - \\sin^2 x",
        "sin 2x = 2 sin x cos x;   cos 2x = cos²x − sin²x",
        "Double-angle formulas",
        "Формулы двойного угла",
      ),
      note(
        "From cos 2x = cos²x − sin²x and the Pythagorean identity we also get cos 2x = 1 − 2sin²x = 2cos²x − 1.",
        "Из cos 2x = cos²x − sin²x и основного тождества получаем также cos 2x = 1 − 2sin²x = 2cos²x − 1.",
      ),
      example(
        "Given sin θ = 3/5 and θ is acute, find cos θ.",
        "Известно, что sin θ = 3/5 и θ — острый угол. Найдите cos θ.",
        [
          ["Use sin²θ + cos²θ = 1, so cos²θ = 1 − sin²θ.", "Используем sin²θ + cos²θ = 1, значит cos²θ = 1 − sin²θ."],
          ["Compute: 1 − (3/5)² = 1 − 9/25 = 16/25.", "Вычисляем: 1 − (3/5)² = 1 − 9/25 = 16/25."],
          ["Since θ is acute, cos θ > 0, so cos θ = √(16/25) = 4/5.", "Так как θ острый, cos θ > 0, поэтому cos θ = √(16/25) = 4/5."],
        ],
        "cos θ = 4/5.",
        "cos θ = 4/5.",
      ),
    ]),
    topic("solving-triangles", "Solving Triangles", "Решение треугольников", [
      p(
        "The Law of Sines relates sides to the sines of opposite angles. The Law of Cosines generalizes the Pythagorean theorem to arbitrary triangles.",
        "Теорема синусов связывает стороны с синусами противолежащих углов. Теорема косинусов обобщает теорему Пифагора на произвольные треугольники.",
      ),
      formula(
        "\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R",
        "a/sin A = b/sin B = c/sin C = 2R",
        "Law of Sines (R is the circumradius)",
        "Теорема синусов (R — радиус описанной окружности)",
      ),
      formula(
        "c^2 = a^2 + b^2 - 2ab\\cos C",
        "c² = a² + b² − 2ab·cos C",
        "Law of Cosines",
        "Теорема косинусов",
      ),
      formula(
        "S = \\tfrac{1}{2}ab\\sin C",
        "S = ½ab·sin C",
        "Area from two sides and the included angle",
        "Площадь по двум сторонам и углу между ними",
      ),
    ]),
    topic("graphs", "Graphs and Periodicity", "Графики и периодичность", [
      p(
        "Sine and cosine repeat every 2π; tangent repeats every π. In y = A·sin(Bx + C), the amplitude is |A|, the period is 2π/|B|, and C shifts the graph horizontally.",
        "Синус и косинус повторяются через 2π; тангенс — через π. В записи y = A·sin(Bx + C) амплитуда равна |A|, период равен 2π/|B|, а C сдвигает график по горизонтали.",
      ),
      formula(
        "y = A\\sin(Bx + C): \\quad \\text{period} = \\frac{2\\pi}{|B|}",
        "y = A·sin(Bx + C):   период = 2π/|B|",
      ),
      list(
        ["sin(−x) = −sin x (odd); cos(−x) = cos x (even)", "sin(−x) = −sin x (нечётная); cos(−x) = cos x (чётная)"],
        ["Range of sin and cos is [−1, 1]; range of tan is all real numbers", "Область значений sin и cos: [−1, 1]; тангенса — все действительные числа"],
      ),
    ]),
    topic("inverse-trig", "Inverse Functions and General Solutions", "Обратные функции и общие решения", [
      p(
        "Arcsin, arccos, arctan invert the trig functions on restricted domains: arcsin returns values in [−π/2, π/2], arccos in [0, π]. General solutions of trig equations add the period.",
        "Arcsin, arccos, arctan обращают тригонометрические функции на ограниченных областях: arcsin возвращает значения из [−π/2, π/2], arccos — из [0, π]. Общие решения тригонометрических уравнений добавляют период.",
      ),
      formula(
        "\\sin x = a \\;\\Rightarrow\\; x = (-1)^n \\arcsin a + \\pi n, \\quad n \\in \\mathbb{Z}",
        "sin x = a  ⇒  x = (−1)ⁿ·arcsin a + πn,   n ∈ Z",
      ),
      formula(
        "\\cos x = a \\;\\Rightarrow\\; x = \\pm\\arccos a + 2\\pi n",
        "cos x = a  ⇒  x = ±arccos a + 2πn",
      ),
      note(
        "arcsin and arccos are defined only for arguments in [−1, 1]; arctan accepts all real numbers.",
        "arcsin и arccos определены только для аргументов из [−1, 1]; arctan принимает все действительные числа.",
      ),
    ]),
    topic("right-triangle-trig", "Right Triangle Trigonometry", "Тригонометрия прямоугольного треугольника", [
      p(
        "In a right triangle, sine = opposite/hypotenuse, cosine = adjacent/hypotenuse, tangent = opposite/adjacent (SOH-CAH-TOA). These ratios solve for missing sides and angles; angles of elevation and depression apply them to heights and distances.",
        "В прямоугольном треугольнике синус = противолежащий/гипотенуза, косинус = прилежащий/гипотенуза, тангенс = противолежащий/прилежащий (SOH-CAH-TOA). Эти отношения находят недостающие стороны и углы; углы возвышения и склонения применяют их к высотам и расстояниям.",
      ),
      formula(
        "\\sin\\theta = \\frac{\\text{opp}}{\\text{hyp}}, \\quad \\cos\\theta = \\frac{\\text{adj}}{\\text{hyp}}, \\quad \\tan\\theta = \\frac{\\text{opp}}{\\text{adj}}",
        "sin θ = opp/hyp;   cos θ = adj/hyp;   tg θ = opp/adj",
      ),
    ]),
    topic("sum-difference", "Sum and Difference Formulas", "Формулы сложения", [
      p(
        "Addition formulas expand functions of a ± b and generate double-angle and half-angle identities as special cases.",
        "Формулы сложения раскрывают функции от a ± b и порождают тождества двойного и половинного угла как частные случаи.",
      ),
      formula(
        "\\sin(a \\pm b) = \\sin a\\cos b \\pm \\cos a\\sin b",
        "sin(a ± b) = sin a·cos b ± cos a·sin b",
      ),
      formula(
        "\\cos(a \\pm b) = \\cos a\\cos b \\mp \\sin a\\sin b",
        "cos(a ± b) = cos a·cos b ∓ sin a·sin b",
      ),
    ]),
    topic("half-angle", "Half-Angle and Power-Reduction", "Половинный угол и понижение степени", [
      p(
        "Power-reduction formulas rewrite squares in terms of cos 2x — essential for integration. Half-angle formulas follow by substituting x/2.",
        "Формулы понижения степени переписывают квадраты через cos 2x — необходимы для интегрирования. Формулы половинного угла получаются подстановкой x/2.",
      ),
      formula(
        "\\sin^2 x = \\frac{1 - \\cos 2x}{2}, \\qquad \\cos^2 x = \\frac{1 + \\cos 2x}{2}",
        "sin²x = (1 − cos 2x)/2;   cos²x = (1 + cos 2x)/2",
      ),
    ]),
    topic("polar-coordinates", "Polar Coordinates", "Полярные координаты", [
      p(
        "A point is (r, θ): distance and angle. Conversion links polar and Cartesian coordinates; polar equations draw roses, cardioids, and spirals naturally.",
        "Точка — (r, θ): расстояние и угол. Переход связывает полярные и декартовы координаты; полярные уравнения естественно рисуют розы, кардиоиды и спирали.",
      ),
      formula(
        "x = r\\cos\\theta, \\quad y = r\\sin\\theta, \\quad r^2 = x^2 + y^2",
        "x = r·cos θ;   y = r·sin θ;   r² = x² + y²",
      ),
    ]),
    topic("trig-applications", "Periodic Models", "Периодические модели", [
      p(
        "Simple harmonic motion x = A·cos(ωt + φ) models springs, pendulums (small angles), tides, and sound. Amplitude, angular frequency, and phase fully describe the oscillation.",
        "Простое гармоническое движение x = A·cos(ωt + φ) моделирует пружины, маятники (малые углы), приливы и звук. Амплитуда, круговая частота и фаза полностью описывают колебание.",
      ),
      formula(
        "x(t) = A\\cos(\\omega t + \\varphi), \\qquad T = \\frac{2\\pi}{\\omega}",
        "x(t) = A·cos(ωt + φ);   T = 2π/ω",
      ),
    ]),
  ],
  problems: [
    prob(
      "t1", "easy",
      "Convert 150° to radians.",
      "Переведите 150° в радианы.",
      "5π/6",
      "5π/6",
      "150° · π/180 = 150π/180 = 5π/6.",
      "150° · π/180 = 150π/180 = 5π/6.",
      {
        choices: [
          ch("5π/6", true, "Верно: 150/180 = 5/6."),
          ch("π/6", false, "Это 30°, а не 150°."),
          ch("5π/3", false, "Это 300°. Проверь сокращение 150/180."),
          ch("3π/4", false, "Это 135°, не 150°."),
        ],
        hints: [
          "Чтобы перевести градусы в радианы, умножь на π/180.",
          "Получится 150π/180.",
          "Сократи дробь 150/180 на 30.",
        ],
      },
    ),
    prob(
      "t2", "easy",
      "Given sin θ = 3/5 and θ is acute, find cos θ.",
      "Известно, что sin θ = 3/5 и θ — острый угол. Найдите cos θ.",
      "cos θ = 4/5",
      "cos θ = 4/5",
      "cos²θ = 1 − sin²θ = 1 − 9/25 = 16/25. Since θ is acute, cos θ = 4/5.",
      "cos²θ = 1 − sin²θ = 1 − 9/25 = 16/25. Так как θ острый, cos θ = 4/5.",
      {
        choices: [
          ch("cos θ = 4/5", true, "Верно: cos²θ = 16/25, cos θ = 4/5 (угол острый)."),
          ch("cos θ = −4/5", false, "Для острого угла косинус положителен."),
          ch("cos θ = 2/5", false, "Вычитай квадраты: 1 − 9/25 = 16/25, а не 4/25."),
          ch("cos θ = 16/25", false, "Это cos²θ, извлеки корень."),
        ],
        hints: [
          "Используй основное тождество: sin²θ + cos²θ = 1.",
          "cos²θ = 1 − (3/5)² = 1 − 9/25 = 16/25.",
          "Извлеки корень; для острого угла косинус положителен.",
        ],
      },
    ),
    prob(
      "t3", "medium",
      "Solve 2·sin x = 1 for x in [0, 2π).",
      "Решите уравнение 2·sin x = 1 на промежутке [0, 2π).",
      "x = π/6 or x = 5π/6",
      "x = π/6 или x = 5π/6",
      "sin x = 1/2. Sine is positive in quadrants I and II: x = π/6 and x = π − π/6 = 5π/6.",
      "sin x = 1/2. Синус положителен в I и II четвертях: x = π/6 и x = π − π/6 = 5π/6.",
      {
        choices: [
          ch("x = π/6 или x = 5π/6", true, "Верно: синус 1/2 в I и II четвертях."),
          ch("x = π/6", false, "Потерян второй корень: синус положителен и во II четверти."),
          ch("x = π/3 или x = 2π/3", false, "Это углы с синусом √3/2, а не 1/2."),
          ch("x = π/6 или x = 7π/6", false, "7π/6 — III четверть, там синус отрицательный."),
        ],
        hints: [
          "Раздели на 2: sin x = 1/2.",
          "Вспомни, где синус равен 1/2: x = π/6 в I четверти.",
          "Синус положителен и во II четверти: второй корень π − π/6.",
        ],
      },
    ),
    prob(
      "t4", "medium",
      "A triangle has sides a = 7, b = 8 with included angle C = 60°. Find side c.",
      "В треугольнике стороны a = 7, b = 8, угол между ними C = 60°. Найдите сторону c.",
      "c = √57 ≈ 7.55",
      "c = √57 ≈ 7,55",
      "c² = 49 + 64 − 2·7·8·cos 60° = 113 − 112·(1/2) = 57, so c = √57.",
      "c² = 49 + 64 − 2·7·8·cos 60° = 113 − 112·(1/2) = 57, значит c = √57.",
      {
        choices: [
          ch("c = √57", true, "Верно: 113 − 56 = 57."),
          ch("c = √113", false, "Ты забыл вычесть 2ab·cos C."),
          ch("c = √169 = 13", false, "Это если бы угол был 180°… проверь cos 60° = 1/2."),
          ch("c = 57", false, "Это c², извлеки корень."),
        ],
        hints: [
          "Теорема косинусов: c² = a² + b² − 2ab·cos C.",
          "Подставь: 49 + 64 − 2·7·8·cos 60°. Вспомни cos 60° = 1/2.",
          "113 − 112·(1/2) = 113 − 56 = 57, извлеки корень.",
        ],
      },
    ),
    prob(
      "t5", "hard",
      "Solve 2cos²x − 1 = 0 for x in [0, 2π).",
      "Решите уравнение 2cos²x − 1 = 0 на промежутке [0, 2π).",
      "x = π/4, 3π/4, 5π/4, 7π/4",
      "x = π/4, 3π/4, 5π/4, 7π/4",
      "2cos²x − 1 = cos 2x, so cos 2x = 0. Then 2x = π/2 + πk, giving x = π/4 + πk/2. In [0, 2π) this yields π/4, 3π/4, 5π/4, 7π/4.",
      "2cos²x − 1 = cos 2x, поэтому cos 2x = 0. Тогда 2x = π/2 + πk, откуда x = π/4 + πk/2. На [0, 2π) получаем π/4, 3π/4, 5π/4, 7π/4.",
      {
        choices: [
          ch("x = π/4, 3π/4, 5π/4, 7π/4", true, "Верно: cos 2x = 0 даёт четыре корня на [0, 2π)."),
          ch("x = π/4, 7π/4", false, "Потеряны корни из II и III четвертей."),
          ch("x = π/2, 3π/2", false, "Это нули cos x, а не cos 2x."),
          ch("x = π/4", false, "Только один корень, а на [0, 2π) их четыре."),
        ],
        hints: [
          "Заметь, что 2cos²x − 1 = cos 2x (формула двойного угла).",
          "Уравнение cos 2x = 0: 2x = π/2 + πk.",
          "Раздели на 2: x = π/4 + πk/2. Выпиши все корни в [0, 2π).",
        ],
      },
    ),
    prob(
      "t6", "medium",
      "Evaluate arcsin(1/2) and arccos(−1).",
      "Вычислите arcsin(1/2) и arccos(−1).",
      "π/6 and π",
      "π/6 и π",
      "arcsin returns the angle in [−π/2, π/2] with sine 1/2: π/6. arccos returns the angle in [0, π] with cosine −1: π.",
      "arcsin возвращает угол из [−π/2, π/2] с синусом 1/2: π/6. arccos возвращает угол из [0, π] с косинусом −1: π.",
      {
        choices: [
          ch("π/6 и π", true, "Верно: arcsin(1/2) = π/6, arccos(−1) = π."),
          ch("π/3 и π", false, "arcsin(1/2) = π/6, а π/3 — это arcsin(√3/2)."),
          ch("π/6 и 0", false, "arccos(−1) = π, а arccos(1) = 0."),
          ch("5π/6 и π", false, "arcsin возвращает значение из [−π/2, π/2], то есть π/6."),
        ],
        hints: [
          "arcsin(1/2) — угол из [−π/2, π/2], синус которого 1/2.",
          "arccos(−1) — угол из [0, π], косинус которого −1.",
          "Вспомни единичную окружность: cos π = −1.",
        ],
      },
    ),
  ],
};
