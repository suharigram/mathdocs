import type { Section } from "../types";
import { ch, formula, list, note, p, prob, topic } from "./helpers";

export const calculusOfVariations: Section = {
  slug: "calculus-of-variations",
  title: { en: "Calculus of Variations", ru: "Вариационное исчисление" },
  tagline: {
    en: "Optimizing over functions, not numbers",
    ru: "Оптимизация по функциям, а не по числам",
  },
  description: {
    en: "The calculus of variations finds functions that minimize functionals — integrals depending on a whole curve. The Euler–Lagrange equation is its central tool; classical problems include shortest paths, the brachistochrone, and the shapes of soap films.",
    ru: "Вариационное исчисление находит функции, минимизирующие функционалы — интегралы, зависящие от целой кривой. Уравнение Эйлера–Лагранжа — его главный инструмент; классические задачи: кратчайшие пути, брахистохрона и формы мыльных плёнок.",
  },
  topics: [
    topic("euler-lagrange", "Functionals and Euler–Lagrange", "Функционалы и уравнение Эйлера–Лагранжа", [
      p(
        "A functional J[y] = ∫L(x, y, y′)dx assigns a number to each curve. A minimizing curve satisfies the Euler–Lagrange equation — the infinite-dimensional analogue of f′ = 0.",
        "Функционал J[y] = ∫L(x, y, y′)dx сопоставляет каждой кривой число. Минимизирующая кривая удовлетворяет уравнению Эйлера–Лагранжа — бесконечномерному аналогу f′ = 0.",
      ),
      formula(
        "\\frac{\\partial L}{\\partial y} - \\frac{d}{dx}\\frac{\\partial L}{\\partial y'} = 0",
        "∂L/∂y − d/dx(∂L/∂y′) = 0",
        "Euler–Lagrange equation",
        "Уравнение Эйлера–Лагранжа",
      ),
    ]),
    topic("classics", "Classic Problems", "Классические задачи", [
      p(
        "Shortest path between points: L = √(1 + y′²) gives straight lines. The brachistochrone — fastest slide under gravity — is a cycloid, not a straight line. Geodesics generalize shortest paths to curved surfaces.",
        "Кратчайший путь между точками: L = √(1 + y′²) даёт прямые. Брахистохрона — быстрейший спуск под действием тяжести — циклоида, а не прямая. Геодезические обобщают кратчайшие пути на искривлённые поверхности.",
      ),
      list(
        ["Shortest path → straight line", "Кратчайший путь → прямая"],
        ["Brachistochrone → cycloid", "Брахистохрона → циклоида"],
        ["Minimal surface of revolution → catenary", "Минимальная поверхность вращения → цепная линия"],
      ),
    ]),
    topic("noether", "Constraints and Noether's Theorem", "Ограничения и теорема Нётер", [
      p(
        "Isoperimetric constraints (fixed length, fixed area) are handled with Lagrange multipliers inside L. Noether's theorem: every continuous symmetry of the action yields a conserved quantity — time shifts give energy, rotations give angular momentum.",
        "Изопериметрические ограничения (фиксированная длина, площадь) учитываются множителями Лагранжа внутри L. Теорема Нётер: каждая непрерывная симметрия действия даёт сохраняющуюся величину — сдвиг времени даёт энергию, вращение — момент импульса.",
      ),
      formula(
        "\\text{symmetry of } L \\;\\Rightarrow\\; \\text{conserved quantity}",
        "симметрия L  ⇒  сохраняющаяся величина",
        "Noether's theorem (schematic)",
        "Теорема Нётер (схематично)",
      ),
      note(
        "This is why physics writes laws as variational principles: least action unifies mechanics, optics, and field theory.",
        "Поэтому физика записывает законы как вариационные принципы: наименьшее действие объединяет механику, оптику и теорию поля.",
      ),
    ]),
    topic("second-variation", "Second Variation and Sufficiency", "Вторая вариация и достаточность", [
      p(
        "Euler–Lagrange is necessary; the second variation decides min vs max. Legendre's condition L_{y′y′} ≥ 0 and absence of conjugate points (Jacobi) certify a weak minimum.",
        "Эйлер–Лагранж необходим; вторая вариация решает, минимум это или максимум. Условие Лежандра L_{y′y′} ≥ 0 и отсутствие сопряжённых точек (Якоби) удостоверяют слабый минимум.",
      ),
      formula(
        "\\delta^2 J = \\int \\big(L_{yy}\\eta^2 + 2L_{yy'}\\eta\\eta' + L_{y'y'}\\eta'^2\\big)dx",
        "δ²J = ∫ (L_yy η² + 2L_yy′ ηη′ + L_y′y′ η′²) dx",
      ),
    ]),
    topic("hamiltonian-form", "Hamiltonian Form and Legendre Transform", "Гамильтонова форма и преобразование Лежандра", [
      p(
        "The Legendre transform p = ∂L/∂y′ trades velocities for momenta, turning Euler–Lagrange into Hamilton's canonical system — the bridge to symplectic geometry and mechanics.",
        "Преобразование Лежандра p = ∂L/∂y′ меняет скорости на импульсы, превращая Эйлера–Лагранжа в каноническую систему Гамильтона — мост к симплектической геометрии и механике.",
      ),
      formula(
        "H = p y' - L, \\qquad y' = H_p,\\ p' = -H_y",
        "H = py′ − L;   y′ = H_p;   p′ = −H_y",
      ),
    ]),
    topic("optimal-control", "Optimal Control: Pontryagin", "Оптимальное управление: Понтрягин", [
      p(
        "Control problems steer dynamics ẋ = f(x,u) to minimize cost. Pontryagin's maximum principle generalizes Euler–Lagrange with a Hamiltonian maximized over controls; bang-bang solutions switch abruptly.",
        "Задачи управления ведут динамику ẋ = f(x,u) к минимуму затрат. Принцип максимума Понтрягина обобщает Эйлера–Лагранжа гамильтонианом, максимизируемым по управлениям; bang-bang решения переключаются скачком.",
      ),
      formula(
        "H(x,u,\\lambda) = \\lambda^T f(x,u) - L(x,u), \\qquad u^* = \\arg\\max_u H",
        "H(x,u,λ) = λᵀf(x,u) − L(x,u);   u* = argmax H",
      ),
    ]),
  ],
  problems: [
    prob(
      "cv1", "easy",
      "Apply Euler–Lagrange to L = (y′)². What are the extremals?",
      "Примените уравнение Эйлера–Лагранжа к L = (y′)². Каковы экстремали?",
      "Straight lines (y″ = 0)",
      "Прямые (y″ = 0)",
      "∂L/∂y = 0, ∂L/∂y′ = 2y′, so d/dx(2y′) = 0 ⇒ y″ = 0.",
      "∂L/∂y = 0, ∂L/∂y′ = 2y′, значит d/dx(2y′) = 0 ⇒ y″ = 0.",
      {
        choices: [
          ch("Прямые (y″ = 0)", true, "Верно: ∂L/∂y = 0 и d/dx(2y′) = 0 дают y″ = 0 — все прямые."),
          ch("Константы (y′ = 0)", false, "Ты приравнял ∂L/∂y′ = 2y′ к нулю напрямую, но в уравнении стоит d/dx(∂L/∂y′) = 0: константы — лишь частный случай прямых."),
          ch("Экспоненты (y″ = y)", false, "Это экстремали для L = y² + (y′)²; здесь L не зависит от y, поэтому ∂L/∂y = 0."),
          ch("Синусоиды (y″ = −y)", false, "Ошибка знака и лишнее слагаемое: уравнение даёт y″ = 0, а не y″ = −y."),
        ],
        hints: [
          "Уравнение Эйлера–Лагранжа: ∂L/∂y − d/dx(∂L/∂y′) = 0.",
          "Для L = (y′)²: ∂L/∂y = 0, ∂L/∂y′ = 2y′.",
          "Остаётся d/dx(2y′) = 0, то есть y″ = 0 — решением являются прямые.",
        ],
      },
    ),
    prob(
      "cv2", "easy",
      "Derive the Euler–Lagrange equation for L = y² + (y′)².",
      "Выведите уравнение Эйлера–Лагранжа для L = y² + (y′)².",
      "y″ = y",
      "y″ = y",
      "∂L/∂y = 2y, ∂L/∂y′ = 2y′: 2y − 2y″ = 0 ⇒ y″ = y.",
      "∂L/∂y = 2y, ∂L/∂y′ = 2y′: 2y − 2y″ = 0 ⇒ y″ = y.",
      {
        choices: [
          ch("y″ = y", true, "Верно: 2y − 2y″ = 0 даёт y″ = y."),
          ch("y″ = −y", false, "Ошибка знака: уравнение Эйлера–Лагранжа ∂L/∂y − d/dx(∂L/∂y′) = 0 даёт 2y − 2y″ = 0, то есть y″ = y."),
          ch("y″ = 0", false, "Ты потерял слагаемое ∂L/∂y = 2y: L зависит и от y, и от y′."),
          ch("y″ = 2y", false, "Множители 2 сокращаются: 2y − 2y″ = 0 ⇒ y″ = y, а не 2y."),
        ],
        hints: [
          "Вычисли частные производные: ∂L/∂y = 2y и ∂L/∂y′ = 2y′.",
          "Подставь в уравнение Эйлера–Лагранжа: 2y − d/dx(2y′) = 0.",
          "d/dx(2y′) = 2y″, сократи двойки: y − y″ = 0.",
        ],
      },
    ),
    prob(
      "cv3", "medium",
      "What curve solves the brachistochrone problem?",
      "Какая кривая решает задачу о брахистохроне?",
      "A cycloid",
      "Циклоида",
      "The curve traced by a point on a rolling circle minimizes descent time under gravity (Johann Bernoulli, 1696).",
      "Кривая, которую чертит точка катящейся окружности, минимизирует время спуска под действием тяжести (Иоганн Бернулли, 1696).",
      {
        choices: [
          ch("Циклоида", true, "Верно: циклоида — кривая быстрейшего спуска (Иоганн Бернулли, 1696)."),
          ch("Прямая", false, "Прямая — кратчайший путь, но не быстрейший: циклоида выигрывает за счёт раннего набора скорости."),
          ch("Парабола", false, "Парабола — траектория тела в поле тяжести, но не решение задачи о брахистохроне."),
          ch("Окружность", false, "Дуга окружности не минимизирует время спуска; ответ — циклоида."),
        ],
        hints: [
          "Брахистохрона — кривая, по которой тело скатывается под действием тяжести за минимальное время.",
          "Кратчайший путь (прямая) не обязан быть быстрейшим: важно раньше набрать скорость.",
          "Решение — кривая, которую чертит точка катящейся окружности.",
        ],
      },
    ),
    prob(
      "cv4", "medium",
      "Among all closed curves of fixed perimeter, which encloses the most area?",
      "Среди всех замкнутых кривых фиксированного периметра какая ограничивает наибольшую площадь?",
      "The circle",
      "Окружность",
      "The isoperimetric inequality: 4πA ≤ L², with equality only for the circle.",
      "Изопериметрическое неравенство: 4πA ≤ L², равенство только для окружности.",
      {
        choices: [
          ch("Окружность", true, "Верно: изопериметрическое неравенство 4πA ≤ L² обращается в равенство только для окружности."),
          ch("Квадрат", false, "Среди четырёхугольников фиксированного периметра квадрат лучший, но окружность даёт ещё большую площадь."),
          ch("Равносторонний треугольник", false, "Треугольник уступает и квадрату, и окружности: чем больше симметрии, тем больше площадь при том же периметре."),
          ch("Эллипс", false, "Вытянутый эллипс проигрывает окружности; равенство в изопериметрическом неравенстве — только для окружности."),
        ],
        hints: [
          "Это изопериметрическая задача: максимум площади при фиксированном периметре.",
          "Изопериметрическое неравенство: 4πA ≤ L².",
          "Равенство достигается только для окружности.",
        ],
      },
    ),
    prob(
      "cv5", "hard",
      "By Noether's theorem, what conserved quantity corresponds to time-translation symmetry of the Lagrangian?",
      "Какая сохраняющаяся величина по теореме Нётер соответствует симметрии лагранжиана относительно сдвига времени?",
      "Energy",
      "Энергия",
      "If L has no explicit time dependence, the Hamiltonian (energy) E = y′·∂L/∂y′ − L is conserved along extremals.",
      "Если L явно не зависит от времени, гамильтониан (энергия) E = y′·∂L/∂y′ − L сохраняется вдоль экстремалей.",
      {
        choices: [
          ch("Энергия", true, "Верно: сдвиг времени по теореме Нётер даёт сохранение энергии (гамильтониана)."),
          ch("Импульс", false, "Импульс сохраняется при симметрии относительно сдвига пространства, а не времени."),
          ch("Момент импульса", false, "Момент импульса соответствует симметрии вращения, а не сдвига времени."),
          ch("Масса", false, "Масса не является сохраняющейся величиной теоремы Нётер для сдвига времени; ответ — энергия."),
        ],
        hints: [
          "Теорема Нётер: каждой непрерывной симметрии действия соответствует сохраняющаяся величина.",
          "Сдвиг пространства даёт импульс, вращение — момент импульса; а что даёт сдвиг времени?",
          "Если L явно не зависит от времени, сохраняется гамильтониан E = y′·∂L/∂y′ − L — энергия.",
        ],
      },
    ),
  ],
};
