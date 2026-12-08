import type { Section } from "../types";
import { ch, formula, note, p, prob, topic } from "./helpers";

export const functionalAnalysis: Section = {
  slug: "functional-analysis",
  title: { en: "Functional Analysis", ru: "Функциональный анализ" },
  tagline: {
    en: "Infinite-dimensional spaces and operators",
    ru: "Бесконечномерные пространства и операторы",
  },
  description: {
    en: "Functional analysis studies spaces of functions as geometric objects: Banach and Hilbert spaces, bounded operators, and spectra. It is the framework of quantum mechanics and modern PDE theory.",
    ru: "Функциональный анализ изучает пространства функций как геометрические объекты: банаховы и гильбертовы пространства, ограниченные операторы и спектры. Это каркас квантовой механики и современной теории УрЧП.",
  },
  topics: [
    topic("banach", "Normed and Banach Spaces", "Нормированные и банаховы пространства", [
      p(
        "A norm measures vector size; a Banach space is a normed space where every Cauchy sequence converges. C[0,1] with the sup norm and the Lᵖ spaces are central examples.",
        "Норма измеряет размер вектора; банахово пространство — нормированное пространство, где сходится каждая последовательность Коши. C[0,1] с sup-нормой и пространства Lᵖ — ключевые примеры.",
      ),
      formula(
        "\\|f\\|_\\infty = \\sup_{x} |f(x)|",
        "‖f‖∞ = sup |f(x)|",
        "Sup norm on C[0,1]",
        "Sup-норма на C[0,1]",
      ),
    ]),
    topic("hilbert", "Hilbert Spaces", "Гильбертовы пространства", [
      p(
        "A Hilbert space is a complete inner-product space — geometry with angles and orthogonality in infinite dimensions. Orthonormal bases give Fourier expansions and Parseval's identity.",
        "Гильбертово пространство — полное пространство со скалярным произведением: геометрия с углами и ортогональностью в бесконечной размерности. Ортонормированные базисы дают разложения Фурье и равенство Парсеваля.",
      ),
      formula(
        "\\|x\\|^2 = \\sum_n |\\langle x, e_n \\rangle|^2",
        "‖x‖² = Σ |⟨x, eₙ⟩|²",
        "Parseval's identity",
        "Равенство Парсеваля",
      ),
      note(
        "Every closed convex set in a Hilbert space has a unique nearest-point projection.",
        "У каждого замкнутого выпуклого множества в гильбертовом пространстве есть единственная проекция ближайшей точки.",
      ),
    ]),
    topic("operators", "Bounded Operators and Big Theorems", "Ограниченные операторы и основные теоремы", [
      p(
        "Linear operators between Banach spaces are continuous exactly when bounded. Three pillars: Hahn–Banach extends functionals, Banach–Steinhaus controls families, and the open mapping theorem makes bounded bijections isomorphisms.",
        "Линейные операторы между банаховыми пространствами непрерывны тогда и только тогда, когда ограничены. Три опоры: теорема Хана–Банаха продолжает функционалы, Банаха–Штейнгауза контролирует семейства, теорема об открытом отображении делает ограниченные биекции изоморфизмами.",
      ),
      formula(
        "\\|T\\| = \\sup_{\\|x\\| = 1} \\|Tx\\|",
        "‖T‖ = sup {‖Tx‖ : ‖x‖ = 1}",
        "Operator norm",
        "Операторная норма",
      ),
    ]),
    topic("spectral", "Spectral Theory", "Спектральная теория", [
      p(
        "The spectrum generalizes eigenvalues to infinite dimensions. Compact self-adjoint operators admit an orthonormal basis of eigenvectors — the spectral theorem behind quantum observables.",
        "Спектр обобщает собственные значения на бесконечную размерность. Компактные самосопряжённые операторы допускают ортонормированный базис из собственных векторов — спектральная теорема, стоящая за квантовыми наблюдаемыми.",
      ),
      formula(
        "Tx = \\sum_n \\lambda_n \\langle x, e_n \\rangle e_n",
        "Tx = Σ λₙ⟨x, eₙ⟩eₙ",
        "Spectral decomposition (compact self-adjoint T)",
        "Спектральное разложение (компактный самосопряжённый T)",
      ),
    ]),
    topic("dual-weak", "Dual Spaces and Weak Convergence", "Сопряжённые пространства и слабая сходимость", [
      p(
        "The dual X* collects continuous linear functionals. Weak convergence tests against all functionals; Banach–Alaoglu makes the dual unit ball weak-* compact — the engine of existence proofs.",
        "Сопряжённое X* собирает непрерывные линейные функционалы. Слабая сходимость проверяется всеми функционалами; Банах–Алаоглу делает единичный шар сопряжённого слабо-* компактным — двигатель доказательств существования.",
      ),
      formula(
        "x_n \\rightharpoonup x \\;\\Leftrightarrow\\; \\varphi(x_n) \\to \\varphi(x)\\ \\forall \\varphi \\in X^*",
        "xₙ ⇀ x  ⇔  φ(xₙ) → φ(x) для всех φ ∈ X*",
      ),
    ]),
    topic("compact-operators", "Compact Operators", "Компактные операторы", [
      p(
        "Compact operators send bounded sets to relatively compact ones — infinite-dimensional analogues of matrices. Their spectrum is discrete (except 0), and the Fredholm alternative governs solvability of (I − T)x = y.",
        "Компактные операторы переводят ограниченные множества в относительно компактные — бесконечномерные аналоги матриц. Их спектр дискретен (кроме 0), альтернатива Фредгольма управляет разрешимостью (I − T)x = y.",
      ),
      note(
        "Integral operators with continuous kernels on C[a,b] are compact — the classical source of examples.",
        "Интегральные операторы с непрерывными ядрами на C[a,b] компактны — классический источник примеров.",
      ),
    ]),
    topic("unbounded", "Unbounded Operators and Quantum Mechanics", "Неограниченные операторы и квантовая механика", [
      p(
        "Position and momentum are unbounded; domains matter. Self-adjointness (not mere symmetry) guarantees a real spectrum and a spectral resolution — the mathematical backbone of quantum observables and Stone's theorem on time evolution.",
        "Координата и импульс неограничены; области определения важны. Самосопряжённость (не просто симметричность) гарантирует действительный спектр и спектральное разложение — математический каркас квантовых наблюдаемых и теоремы Стоуна об эволюции.",
      ),
      formula(
        "[\\hat{x}, \\hat{p}] = i\\hbar",
        "[x̂, p̂] = iℏ",
        "Canonical commutation relation",
        "Каноническое коммутационное соотношение",
      ),
    ]),
    topic("distributions", "Distributions (Generalized Functions)", "Обобщённые функции (распределения)", [
      p(
        "Distributions are continuous functionals on test functions: the Dirac δ, derivatives of discontinuous functions, and fundamental solutions live here. They make differentiation total and PDE solving flexible.",
        "Распределения — непрерывные функционалы на пробных функциях: δ Дирака, производные разрывных функций и фундаментальные решения живут здесь. Они делают дифференцирование всюду определённым, а решение УрЧП — гибким.",
      ),
      formula(
        "\\langle \\delta, \\varphi \\rangle = \\varphi(0), \\qquad \\langle T', \\varphi \\rangle = -\\langle T, \\varphi' \\rangle",
        "⟨δ, φ⟩ = φ(0);   ⟨T′, φ⟩ = −⟨T, φ′⟩",
      ),
    ]),
  ],
  problems: [
    prob(
      "fa1", "easy",
      "Find the Euclidean norm of (3, 4).",
      "Найдите евклидову норму вектора (3, 4).",
      "5",
      "5",
      "‖(3,4)‖ = √(9 + 16) = 5.",
      "‖(3,4)‖ = √(9 + 16) = 5.",
      {
        choices: [
          ch("5", true, "Верно: √(3² + 4²) = √25 = 5."),
          ch("7", false, "Ты сложил координаты: 3 + 4. Евклидова норма — корень из суммы квадратов."),
          ch("25", false, "Это 3² + 4² без извлечения корня."),
          ch("√7", false, "Это √(3 + 4): складывать нужно квадраты координат, а не сами координаты."),
        ],
        hints: [
          "Евклидова норма вектора (a, b) — это √(a² + b²).",
          "Вычисли квадраты: 3² = 9, 4² = 16.",
          "Сложи и извлеки корень: √(9 + 16) = √25.",
        ],
      },
    ),
    prob(
      "fa2", "easy",
      "Are (1, 0) and (0, 1) orthogonal in R²?",
      "Ортогональны ли (1, 0) и (0, 1) в R²?",
      "Yes — inner product is 0",
      "Да — скалярное произведение равно 0",
      "⟨(1,0), (0,1)⟩ = 1·0 + 0·1 = 0.",
      "⟨(1,0), (0,1)⟩ = 1·0 + 0·1 = 0.",
      {
        choices: [
          ch("Да — скалярное произведение равно 0", true, "Верно: ⟨(1,0),(0,1)⟩ = 1·0 + 0·1 = 0 — векторы ортогональны."),
          ch("Нет — скалярное произведение равно 1", false, "Перемножать нужно соответствующие координаты: 1·0 + 0·1 = 0, а не 1·1."),
          ch("Да — оба вектора единичной длины", false, "Единичная длина не означает ортогональность: критерий — нулевое скалярное произведение."),
          ch("Нет — векторы не коллинеарны", false, "Неколлинеарность не мешает ортогональности; ортогональность как раз означает нулевое скалярное произведение."),
        ],
        hints: [
          "Вспомни критерий ортогональности: скалярное произведение равно нулю.",
          "Скалярное произведение — сумма произведений соответствующих координат.",
          "Вычисли: 1·0 + 0·1 = 0.",
        ],
      },
    ),
    prob(
      "fa3", "medium",
      "Is C[0,1] with the sup norm a Banach space?",
      "Является ли C[0,1] с sup-нормой банаховым пространством?",
      "Yes",
      "Да",
      "A uniform limit of continuous functions is continuous, so every Cauchy sequence converges inside the space.",
      "Равномерный предел непрерывных функций непрерывен, поэтому каждая последовательность Коши сходится внутри пространства.",
      {
        choices: [
          ch("Да", true, "Верно: равномерный предел непрерывных функций непрерывен, C[0,1] с sup-нормой полно."),
          ch("Нет — предел последовательности Коши может быть разрывным", false, "В sup-норме сходимость равномерная, а равномерный предел непрерывных функций непрерывен."),
          ch("Нет — C[0,1] не полно в sup-норме", false, "Именно sup-норма делает C[0,1] полным; неполнота возникает, например, в L¹-норме на непрерывных функциях."),
          ch("Да, но только для монотонных последовательностей", false, "Полнота означает сходимость любой последовательности Коши, без дополнительных условий."),
        ],
        hints: [
          "Банахово пространство — полное нормированное: каждая последовательность Коши сходится внутри пространства.",
          "Сходимость в sup-норме — это равномерная сходимость.",
          "Равномерный предел непрерывных функций непрерывен, значит предел остаётся в C[0,1].",
        ],
      },
    ),
    prob(
      "fa4", "medium",
      "Verify Parseval's identity for x = (1, 2) with the standard basis of R².",
      "Проверьте равенство Парсеваля для x = (1, 2) со стандартным базисом R².",
      "‖x‖² = 5 = 1² + 2²",
      "‖x‖² = 5 = 1² + 2²",
      "Coefficients are 1 and 2; sum of squares is 5, equal to ‖x‖² = 1 + 4.",
      "Коэффициенты равны 1 и 2; сумма квадратов равна 5, что совпадает с ‖x‖² = 1 + 4.",
      {
        choices: [
          ch("‖x‖² = 5 = 1² + 2²", true, "Верно: коэффициенты 1 и 2, сумма квадратов 1 + 4 = 5 = ‖x‖²."),
          ch("‖x‖² = 3 = 1 + 2", false, "В равенстве Парсеваля складывают квадраты коэффициентов, а не сами коэффициенты."),
          ch("‖x‖² = 9 = (1 + 2)²", false, "Это квадрат суммы координат; в ортонормированном базисе перекрёстных членов нет: 1² + 2² = 5."),
          ch("‖x‖² = √5 = √(1² + 2²)", false, "Равенство Парсеваля связывает квадрат нормы с суммой квадратов: ‖x‖² = 5, а √5 — сама норма."),
        ],
        hints: [
          "Равенство Парсеваля: ‖x‖² = Σ |⟨x, eₙ⟩|² по ортонормированному базису.",
          "Коэффициенты x = (1, 2) в стандартном базисе — это 1 и 2.",
          "Сложи квадраты: 1² + 2² = 5; проверь, что ‖x‖² = 1 + 4 = 5.",
        ],
      },
    ),
    prob(
      "fa5", "hard",
      "Find the operator norm of the matrix [[2, 0], [0, 3]] on R² with the Euclidean norm.",
      "Найдите операторную норму матрицы [[2, 0], [0, 3]] в R² с евклидовой нормой.",
      "3",
      "3",
      "For a diagonal matrix the norm is the largest absolute diagonal entry: max(2, 3) = 3, attained at (0, 1).",
      "Для диагональной матрицы норма — наибольший по модулю диагональный элемент: max(2, 3) = 3, достигается на (0, 1).",
      {
        choices: [
          ch("3", true, "Верно: для диагональной матрицы норма — max(|2|, |3|) = 3, достигается на (0, 1)."),
          ch("2", false, "Это меньший диагональный элемент; норма — наибольший по модулю: max(2, 3) = 3."),
          ch("5", false, "Это сумма 2 + 3; операторная норма — супремум ‖Tx‖ по единичным x, а не сумма элементов."),
          ch("√13", false, "Это √(2² + 3²) — евклидова норма вектора (2, 3), а не операторная норма матрицы."),
        ],
        hints: [
          "Операторная норма — sup ‖Tx‖ по всем x с ‖x‖ = 1.",
          "Для диагональной матрицы ‖T(x, y)‖² = 4x² + 9y² при x² + y² = 1.",
          "Максимум достигается на (0, 1): норма равна большему диагональному элементу, max(2, 3) = 3.",
        ],
      },
    ),
  ],
};
