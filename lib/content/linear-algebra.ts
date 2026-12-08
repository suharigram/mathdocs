import type { Section } from "../types";
import { ch, formula, list, note, p, prob, topic } from "./helpers";

export const linearAlgebra: Section = {
  slug: "linear-algebra",
  title: { en: "Linear Algebra", ru: "Линейная алгебра" },
  tagline: {
    en: "Vectors, matrices, and linear systems",
    ru: "Векторы, матрицы и линейные системы",
  },
  description: {
    en: "Linear algebra studies vectors, matrices, and linear mappings. It powers computer graphics, data science, engineering, and quantum mechanics, and gives systematic methods for solving systems of linear equations.",
    ru: "Линейная алгебра изучает векторы, матрицы и линейные отображения. Она лежит в основе компьютерной графики, науки о данных, инженерии и квантовой механики и даёт систематические методы решения систем линейных уравнений.",
  },
  topics: [
    topic("vectors", "Vectors", "Векторы", [
      p(
        "A vector has magnitude and direction. In coordinates, vectors add componentwise; the dot product measures alignment and detects perpendicularity.",
        "Вектор имеет длину и направление. В координатах векторы складываются покомпонентно; скалярное произведение измеряет сонаправленность и позволяет проверять перпендикулярность.",
      ),
      formula(
        "\\|\\mathbf{v}\\| = \\sqrt{x^2 + y^2 + z^2}",
        "|v| = √(x² + y² + z²)",
        "Magnitude of a vector",
        "Длина вектора",
      ),
      formula(
        "\\mathbf{a} \\cdot \\mathbf{b} = a_1b_1 + a_2b_2 + a_3b_3 = \\|\\mathbf{a}\\|\\,\\|\\mathbf{b}\\|\\cos\\theta",
        "a·b = a₁b₁ + a₂b₂ + a₃b₃ = |a|·|b|·cos θ",
      ),
      note(
        "Two nonzero vectors are perpendicular exactly when their dot product is zero.",
        "Два ненулевых вектора перпендикулярны тогда и только тогда, когда их скалярное произведение равно нулю.",
      ),
    ]),
    topic("matrices", "Matrices and Determinants", "Матрицы и определители", [
      p(
        "A matrix is a rectangular array of numbers. Matrix multiplication combines rows of the first with columns of the second; it is associative but not commutative. The determinant of a 2×2 matrix detects invertibility.",
        "Матрица — прямоугольная таблица чисел. Умножение матриц сочетает строки первой со столбцами второй; оно ассоциативно, но не коммутативно. Определитель матрицы 2×2 показывает, обратима ли она.",
      ),
      formula(
        "\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc",
        "det [[a, b], [c, d]] = ad − bc",
      ),
      formula(
        "A^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}",
        "A⁻¹ = 1/(ad − bc) · [[d, −b], [−c, a]]",
        "Inverse of a 2×2 matrix (when ad − bc ≠ 0)",
        "Обратная матрица 2×2 (при ad − bc ≠ 0)",
      ),
    ]),
    topic("systems", "Systems and Gaussian Elimination", "Системы и метод Гаусса", [
      p(
        "Any linear system can be written as Ax = b. Gaussian elimination uses row operations — swapping rows, scaling a row, adding a multiple of one row to another — to reach triangular form, then back-substitutes.",
        "Любую линейную систему можно записать как Ax = b. Метод Гаусса элементарными преобразованиями строк (перестановка, умножение на число, прибавление кратного другой строки) приводит систему к треугольному виду, затем выполняется обратная подстановка.",
      ),
      formula(
        "A\\mathbf{x} = \\mathbf{b} \\;\\Rightarrow\\; \\mathbf{x} = A^{-1}\\mathbf{b}",
        "Ax = b  ⇒  x = A⁻¹b",
        "Matrix form of a linear system",
        "Матричная форма линейной системы",
      ),
      list(
        ["det A ≠ 0: exactly one solution", "det A ≠ 0: ровно одно решение"],
        ["det A = 0: no solution or infinitely many", "det A = 0: решений нет или их бесконечно много"],
      ),
    ]),
    topic("eigen", "Eigenvalues and Eigenvectors", "Собственные значения и векторы", [
      p(
        "An eigenvector v of A is a nonzero vector whose direction is preserved by A: Av = λv. The scalar λ is the corresponding eigenvalue, found from the characteristic equation.",
        "Собственный вектор v матрицы A — ненулевой вектор, направление которого A сохраняет: Av = λv. Число λ — соответствующее собственное значение; оно находится из характеристического уравнения.",
      ),
      formula(
        "A\\mathbf{v} = \\lambda\\mathbf{v}, \\qquad \\det(A - \\lambda I) = 0",
        "Av = λv;   det(A − λI) = 0",
      ),
      note(
        "For a 2×2 matrix, the eigenvalues satisfy λ² − (trace A)·λ + det A = 0.",
        "Для матрицы 2×2 собственные значения удовлетворяют уравнению λ² − (след A)·λ + det A = 0.",
      ),
    ]),
    topic("vector-spaces", "Vector Spaces and Linear Maps", "Векторные пространства и линейные отображения", [
      p(
        "A vector space is a set closed under addition and scalar multiplication. A basis is a linearly independent spanning set; its size is the dimension. Linear maps preserve both operations and are represented by matrices once bases are chosen.",
        "Векторное пространство — множество, замкнутое относительно сложения и умножения на скаляр. Базис — линейно независимая порождающая система; его размер — размерность. Линейные отображения сохраняют обе операции и представляются матрицами после выбора базисов.",
      ),
      formula(
        "\\dim V = \\dim\\ker T + \\dim\\mathrm{im}\\,T",
        "dim V = dim ker T + dim im T",
        "Rank–nullity theorem",
        "Теорема о ранге и дефекте",
      ),
    ]),
    topic("tensors", "Tensors and Bilinear Forms", "Тензоры и билинейные формы", [
      p(
        "Bilinear forms generalize the dot product; tensors are multilinear objects whose components transform by fixed rules under change of basis. They are the language of continuum mechanics and relativity.",
        "Билинейные формы обобщают скалярное произведение; тензоры — полилинейные объекты, компоненты которых преобразуются по фиксированным правилам при смене базиса. Это язык механики сплошных сред и теории относительности.",
      ),
      formula(
        "T'_{ij} = \\sum_{k,l} a_{ik} a_{jl} T_{kl}",
        "T′ᵢⱼ = Σ aᵢₖaⱼₗTₖₗ",
        "Transformation law of a rank-2 tensor",
        "Закон преобразования тензора ранга 2",
      ),
      note(
        "The metric tensor gᵢⱼ measures lengths and angles; in relativity it encodes gravity itself.",
        "Метрический тензор gᵢⱼ измеряет длины и углы; в теории относительности он кодирует саму гравитацию.",
      ),
    ]),
    topic("transformations-matrices", "Linear Transformations and Standard Matrices", "Линейные преобразования и стандартные матрицы", [
      p(
        "Every linear map of the plane is a matrix. Rotations, reflections, projections, and shears have explicit standard matrices; composition corresponds to matrix multiplication.",
        "Каждое линейное отображение плоскости — матрица. Повороты, отражения, проекции и сдвиги имеют явные стандартные матрицы; композиция соответствует умножению матриц.",
      ),
      formula(
        "R_\\theta = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}",
        "R(θ) = [[cos θ, −sin θ], [sin θ, cos θ]]",
        "Rotation by angle θ",
        "Поворот на угол θ",
      ),
    ]),
    topic("change-basis", "Change of Basis", "Замена базиса", [
      p(
        "Coordinates depend on the basis. If P columns are the new basis vectors, then [v]old = P[v]new, and a matrix transforms as A′ = P⁻¹AP — similarity.",
        "Координаты зависят от базиса. Если столбцы P — новые базисные векторы, то [v]стар = P[v]нов, а матрица преобразуется как A′ = P⁻¹AP — подобие.",
      ),
      formula(
        "A' = P^{-1}AP",
        "A′ = P⁻¹AP",
        "Similarity transformation",
        "Преобразование подобия",
      ),
    ]),
    topic("orthogonality", "Orthogonality, Gram–Schmidt, and Least Squares", "Ортогональность, Грам–Шмидт и наименьшие квадраты", [
      p(
        "Orthogonal projections minimize distance. Gram–Schmidt orthonormalizes a basis (QR decomposition); least squares solves inconsistent systems Ax = b via the normal equations AᵀAx = Aᵀb.",
        "Ортогональные проекции минимизируют расстояние. Грам–Шмидт ортонормирует базис (QR-разложение); наименьшие квадраты решают несовместные системы Ax = b через нормальные уравнения AᵀAx = Aᵀb.",
      ),
      formula(
        "A^TA\\hat{x} = A^Tb",
        "AᵀAx̂ = Aᵀb",
        "Normal equations",
        "Нормальные уравнения",
      ),
    ]),
    topic("diagonalization", "Diagonalization", "Диагонализация", [
      p(
        "If A has n independent eigenvectors, A = PDP⁻¹ with D diagonal. Powers become trivial: Aᵏ = PDᵏP⁻¹ — the engine behind matrix exponentials and Markov chain limits.",
        "Если у A есть n независимых собственных векторов, A = PDP⁻¹ с диагональной D. Степени тривиальны: Aᵏ = PDᵏP⁻¹ — двигатель матричных экспонент и пределов цепей Маркова.",
      ),
      formula(
        "A = PDP^{-1}, \\qquad A^k = PD^kP^{-1}",
        "A = PDP⁻¹;   Aᵏ = PDᵏP⁻¹",
      ),
    ]),
    topic("svd", "Singular Value Decomposition", "Сингулярное разложение (SVD)", [
      p(
        "Every matrix factors as A = UΣVᵀ: rotation, scaling, rotation. Singular values rank importance — truncating them compresses images, denoises data, and powers recommendation systems.",
        "Любая матрица раскладывается как A = UΣVᵀ: поворот, масштабирование, поворот. Сингулярные числа ранжируют важность — их усечение сжимает изображения, очищает данные и питает рекомендательные системы.",
      ),
      formula(
        "A = U\\Sigma V^T",
        "A = UΣVᵀ",
      ),
    ]),
  ],
  problems: [
    prob(
      "l1", "easy",
      "Compute the dot product (1, 2, 3)·(4, −5, 6).",
      "Вычислите скалярное произведение (1, 2, 3)·(4, −5, 6).",
      "12",
      "12",
      "1·4 + 2·(−5) + 3·6 = 4 − 10 + 18 = 12.",
      "1·4 + 2·(−5) + 3·6 = 4 − 10 + 18 = 12.",
      {
        choices: [
          ch("12", true, "Верно: 1·4 + 2·(−5) + 3·6 = 4 − 10 + 18 = 12."),
          ch("32", false, "Потерян знак минус: 2·(−5) = −10, а не +10. Тогда 4 + 10 + 18 = 32 — неверно."),
          ch("−12", false, "Ошибка в знаках при сложении: 4 − 10 + 18 = 12, результат положительный."),
          ch("22", false, "Пропущено слагаемое 2·(−5) = −10: 4 + 18 = 22, но нужно 4 − 10 + 18."),
        ],
        hints: [
          "Скалярное произведение — сумма попарных произведений координат: a₁b₁ + a₂b₂ + a₃b₃.",
          "Вычисли каждое произведение: 1·4 = 4, 2·(−5) = −10, 3·6 = 18.",
          "Сложи со знаками: 4 − 10 + 18.",
        ],
      },
    ),
    prob(
      "l2", "easy",
      "Find the determinant of the matrix [[3, 2], [1, 4]].",
      "Найдите определитель матрицы [[3, 2], [1, 4]].",
      "10",
      "10",
      "det = 3·4 − 2·1 = 12 − 2 = 10.",
      "det = 3·4 − 2·1 = 12 − 2 = 10.",
      {
        choices: [
          ch("10", true, "Верно: ad − bc = 3·4 − 2·1 = 12 − 2 = 10."),
          ch("14", false, "Определитель — это ad − bc, а не ad + bc: 12 − 2 = 10, а не 12 + 2."),
          ch("−10", false, "Перепутан порядок вычитания: нужно ad − bc = 12 − 2, а не bc − ad = 2 − 12."),
          ch("12", false, "Взято только произведение главной диагонали 3·4 = 12; нужно вычесть 2·1 = 2."),
        ],
        hints: [
          "Для матрицы [[a, b], [c, d]] определитель равен ad − bc.",
          "Здесь a = 3, b = 2, c = 1, d = 4.",
          "Вычисли 3·4 − 2·1 = 12 − 2.",
        ],
      },
    ),
    prob(
      "l3", "medium",
      "Find the magnitude of the vector (3, 4, 12).",
      "Найдите длину вектора (3, 4, 12).",
      "13",
      "13",
      "|v| = √(9 + 16 + 144) = √169 = 13.",
      "|v| = √(9 + 16 + 144) = √169 = 13.",
      {
        choices: [
          ch("13", true, "Верно: √(9 + 16 + 144) = √169 = 13."),
          ch("19", false, "Длина — не сумма координат 3 + 4 + 12: нужен корень из суммы квадратов."),
          ch("169", false, "169 — это сумма квадратов; длина вектора — её квадратный корень: √169 = 13."),
          ch("7", false, "12² = 144, а не 24: квадрат — это 12·12, не 12·2. Верно: √(9 + 16 + 144) = 13."),
        ],
        hints: [
          "Длина вектора — корень из суммы квадратов координат: √(x² + y² + z²).",
          "Возведи координаты в квадрат: 3² = 9, 4² = 16, 12² = 144.",
          "Сложи: 9 + 16 + 144 = 169, затем извлеки корень: √169 = 13.",
        ],
      },
    ),
    prob(
      "l4", "medium",
      "Solve the system: 2x + y = 5 and x − y = 1.",
      "Решите систему: 2x + y = 5 и x − y = 1.",
      "x = 2, y = 1",
      "x = 2, y = 1",
      "Add the equations: 3x = 6, so x = 2. Then y = x − 1 = 1.",
      "Сложим уравнения: 3x = 6, откуда x = 2. Тогда y = x − 1 = 1.",
      {
        choices: [
          ch("x = 2, y = 1", true, "Верно: сложение даёт 3x = 6, x = 2, затем y = x − 1 = 1."),
          ch("x = 1, y = 2", false, "Значения перепутаны местами: проверка 2·1 + 2 = 4 ≠ 5 не проходит."),
          ch("x = 2, y = −1", false, "Ошибка знака: из x − y = 1 при x = 2 следует y = 1, а не −1 (2 − (−1) = 3 ≠ 1)."),
          ch("x = 6, y = 5", false, "После сложения получилось 3x = 6 — нужно разделить на 3: x = 2, а не 6."),
        ],
        hints: [
          "Сложи оба уравнения: слагаемые +y и −y взаимно уничтожатся.",
          "Получится 3x = 6, откуда x = 2.",
          "Подставь x во второе уравнение: y = x − 1 = 1.",
        ],
      },
    ),
    prob(
      "l5", "hard",
      "Find the eigenvalues of the matrix [[2, 1], [1, 2]].",
      "Найдите собственные значения матрицы [[2, 1], [1, 2]].",
      "λ = 3 and λ = 1",
      "λ = 3 и λ = 1",
      "det(A − λI) = (2 − λ)² − 1 = 0, so 2 − λ = ±1, giving λ = 3 or λ = 1. Eigenvectors: (1, 1) for λ = 3 and (1, −1) for λ = 1.",
      "det(A − λI) = (2 − λ)² − 1 = 0, значит 2 − λ = ±1, откуда λ = 3 или λ = 1. Собственные векторы: (1, 1) для λ = 3 и (1, −1) для λ = 1.",
      {
        choices: [
          ch("λ = 3 и λ = 1", true, "Верно: (2 − λ)² − 1 = 0, значит 2 − λ = ±1, откуда λ = 3 или λ = 1."),
          ch("λ = 2 и λ = 2", false, "Диагональные элементы — не собственные значения: матрица не диагональна. Решай det(A − λI) = 0."),
          ch("λ = 3 и λ = −1", false, "Из (2 − λ)² = 1 следует 2 − λ = ±1, то есть λ = 1 или 3. Значение −1 характеристическому уравнению не удовлетворяет."),
          ch("λ = 4 и λ = 0", false, "Сумма собственных значений равна следу 4, но произведение должно равняться определителю 3, а не 0."),
        ],
        hints: [
          "Собственные значения находятся из характеристического уравнения det(A − λI) = 0.",
          "Для этой матрицы det(A − λI) = (2 − λ)² − 1.",
          "Реши (2 − λ)² = 1: 2 − λ = ±1, откуда два значения λ.",
        ],
      },
    ),
    prob(
      "l6", "medium",
      "What is the dimension of the vector space of all 2×2 real matrices?",
      "Какова размерность пространства всех вещественных матриц 2×2?",
      "4",
      "4",
      "The four matrix units E₁₁, E₁₂, E₂₁, E₂₂ form a basis; each entry is a free parameter.",
      "Четыре матричные единицы E₁₁, E₁₂, E₂₁, E₂₂ образуют базис; каждый элемент — свободный параметр.",
      {
        choices: [
          ch("4", true, "Верно: четыре матричные единицы E₁₁, E₁₂, E₂₁, E₂₂ образуют базис — по одному параметру на элемент."),
          ch("2", false, "2 — это число строк (или столбцов), а не число свободных параметров: элементов у матрицы 2·2 = 4."),
          ch("3", false, "Пересчитай элементы матрицы 2×2: их ровно 4, каждый задаётся независимо."),
          ch("8", false, "У матрицы 2×2 четыре элемента, а не восемь: каждый элемент — один свободный параметр."),
        ],
        hints: [
          "Размерность пространства матриц равна числу независимых элементов.",
          "Матрица 2×2 имеет 2·2 = 4 элемента, и каждый можно задавать независимо.",
          "Базис состоит из матричных единиц E₁₁, E₁₂, E₂₁, E₂₂ — их четыре.",
        ],
      },
    ),
  ],
};
