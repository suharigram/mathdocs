import type { Section } from "../types";
import { ch, formula, list, note, p, prob, topic } from "./helpers";

export const probabilityStatistics: Section = {
  slug: "probability-statistics",
  title: { en: "Probability & Statistics", ru: "Теория вероятностей и статистика" },
  tagline: {
    en: "Uncertainty, data, and informed decisions",
    ru: "Неопределённость, данные и обоснованные решения",
  },
  description: {
    en: "Probability quantifies uncertainty; statistics draws conclusions from data. Together they underpin science, finance, machine learning, and everyday risk assessment.",
    ru: "Теория вероятностей количественно описывает неопределённость; статистика делает выводы из данных. Вместе они лежат в основе науки, финансов, машинного обучения и повседневной оценки рисков.",
  },
  topics: [
    topic("basic-probability", "Counting and Basic Probability", "Комбинаторика и основы вероятности", [
      p(
        "For equally likely outcomes, probability is the ratio of favorable outcomes to all outcomes. Counting techniques — permutations and combinations — supply the totals.",
        "Для равновозможных исходов вероятность — отношение числа благоприятных исходов к общему числу исходов. Комбинаторные методы (перестановки и сочетания) дают эти числа.",
      ),
      formula(
        "P(A) = \\frac{|A|}{|\\Omega|}, \\qquad 0 \\le P(A) \\le 1",
        "P(A) = |A| / |Ω|,   0 ≤ P(A) ≤ 1",
      ),
      formula(
        "P(n, k) = \\frac{n!}{(n-k)!}, \\qquad C(n, k) = \\binom{n}{k} = \\frac{n!}{k!(n-k)!}",
        "P(n, k) = n!/(n − k)!;   C(n, k) = n!/(k!(n − k)!)",
        "Permutations (order matters) and combinations (order ignored)",
        "Размещения (порядок важен) и сочетания (порядок не важен)",
      ),
      note(
        "P(not A) = 1 − P(A). For “at least one” problems, the complement is often much easier to count.",
        "P(не A) = 1 − P(A). В задачах «хотя бы один» часто проще считать дополнение.",
      ),
    ]),
    topic("conditional", "Conditional Probability and Bayes", "Условная вероятность и формула Байеса", [
      p(
        "Conditional probability updates the sample space to the given information. Events are independent when knowing one does not change the probability of the other. Bayes' theorem reverses the conditioning.",
        "Условная вероятность сужает пространство исходов до известной информации. События независимы, если знание одного не меняет вероятность другого. Формула Байеса «переворачивает» условие.",
      ),
      formula(
        "P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}",
        "P(A|B) = P(A ∩ B) / P(B)",
      ),
      formula(
        "P(A \\mid B) = \\frac{P(B \\mid A)\\,P(A)}{P(B)}",
        "P(A|B) = P(B|A)·P(A) / P(B)",
        "Bayes' theorem",
        "Формула Байеса",
      ),
      list(
        ["Independent events: P(A ∩ B) = P(A)·P(B)", "Независимые события: P(A ∩ B) = P(A)·P(B)"],
        ["General addition: P(A ∪ B) = P(A) + P(B) − P(A ∩ B)", "Общее сложение: P(A ∪ B) = P(A) + P(B) − P(A ∩ B)"],
      ),
    ]),
    topic("random-variables", "Random Variables and Distributions", "Случайные величины и распределения", [
      p(
        "A random variable assigns a number to each outcome. Its expectation is the probability-weighted average; variance measures spread. The binomial distribution counts successes in n independent trials; the normal distribution describes many natural measurements.",
        "Случайная величина сопоставляет каждому исходу число. Математическое ожидание — взвешенное по вероятностям среднее; дисперсия измеряет разброс. Биномиальное распределение считает число успехов в n независимых испытаниях; нормальное описывает многие природные измерения.",
      ),
      formula(
        "E[X] = \\sum_i x_i p_i, \\qquad \\mathrm{Var}(X) = E[X^2] - (E[X])^2",
        "E[X] = Σ xᵢpᵢ;   Var(X) = E[X²] − (E[X])²",
      ),
      formula(
        "P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}",
        "P(X = k) = C(n, k)·p^k·(1 − p)^(n − k)",
        "Binomial distribution",
        "Биномиальное распределение",
      ),
    ]),
    topic("descriptive", "Descriptive Statistics", "Описательная статистика", [
      p(
        "The mean averages the data, the median is the middle value, and the mode is the most frequent one. Standard deviation is the square root of variance and is expressed in the same units as the data.",
        "Среднее арифметическое усредняет данные, медиана — серединное значение, мода — самое частое. Стандартное отклонение — корень из дисперсии; оно выражается в тех же единицах, что и данные.",
      ),
      formula(
        "\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n} x_i, \\qquad s = \\sqrt{\\frac{1}{n}\\sum_{i=1}^{n}(x_i - \\bar{x})^2}",
        "x̄ = (1/n)·Σ xᵢ;   s = √((1/n)·Σ (xᵢ − x̄)²)",
      ),
      note(
        "The median resists outliers better than the mean — that is why income is usually reported as a median.",
        "Медиана устойчивее к выбросам, чем среднее, — поэтому доходы обычно приводят как медиану.",
      ),
    ]),
    topic("limit-theorems", "Limit Theorems", "Предельные теоремы", [
      p(
        "The law of large numbers: sample averages converge to the expectation. The central limit theorem: sums of many independent effects become approximately normal, regardless of the original distribution — the reason the bell curve is everywhere.",
        "Закон больших чисел: выборочные средние сходятся к математическому ожиданию. Центральная предельная теорема: суммы многих независимых воздействий становятся приблизительно нормальными независимо от исходного распределения — причина повсеместности колоколообразной кривой.",
      ),
      formula(
        "\\bar{X}_n \\to \\mu, \\qquad \\frac{\\bar{X}_n - \\mu}{\\sigma/\\sqrt{n}} \\xrightarrow{d} N(0,1)",
        "X̄ₙ → μ;   (X̄ₙ − μ)/(σ/√n) → N(0, 1) по распределению",
        "LLN and CLT",
        "ЗБЧ и ЦПТ",
      ),
    ]),
    topic("inference", "Statistical Inference", "Статистический вывод", [
      p(
        "Inference estimates parameters and tests hypotheses from samples. A confidence interval covers the true value with a stated long-run frequency; a p-value measures how surprising the data are under the null hypothesis. Regression fits relationships between variables.",
        "Вывод оценивает параметры и проверяет гипотезы по выборкам. Доверительный интервал накрывает истинное значение с заявленной частотой в долгосрочной перспективе; p-значение измеряет, насколько данные неожиданны при нулевой гипотезе. Регрессия подгоняет связи между переменными.",
      ),
      formula(
        "\\bar{x} \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}, \\qquad \\hat{\\beta} = \\frac{\\mathrm{Cov}(x,y)}{\\mathrm{Var}(x)}",
        "x̄ ± z·σ/√n;   β̂ = Cov(x,y)/Var(x)",
        "Confidence interval (known σ); least-squares slope",
        "Доверительный интервал (известна σ); наклон МНК",
      ),
      note(
        "A p-value is not the probability that the null hypothesis is true — a common and consequential misreading.",
        "p-значение — не вероятность истинности нулевой гипотезы: частое и важное заблуждение.",
      ),
    ]),
    topic("distributions-catalog", "Common Distributions", "Основные распределения", [
      p(
        "Discrete: Bernoulli, binomial, geometric, Poisson. Continuous: uniform, exponential, normal. Each models a canonical situation: counts of successes, waiting times, measurement noise.",
        "Дискретные: Бернулли, биномиальное, геометрическое, Пуассона. Непрерывные: равномерное, экспоненциальное, нормальное. Каждое моделирует каноническую ситуацию: числа успехов, времена ожидания, шум измерений.",
      ),
      list(
        ["Binomial(n,p): mean np, variance np(1−p)", "Биномиальное(n,p): среднее np, дисперсия np(1−p)"],
        ["Poisson(λ): mean = variance = λ", "Пуассона(λ): среднее = дисперсия = λ"],
        ["Exponential(λ): mean 1/λ, memoryless", "Экспоненциальное(λ): среднее 1/λ, без памяти"],
        ["Normal(μ,σ²): 68–95–99.7 rule within 1–2–3 σ", "Нормальное(μ,σ²): правило 68–95–99,7 в пределах 1–2–3 σ"],
      ),
    ]),
    topic("joint-correlation", "Joint Distributions and Correlation", "Совместные распределения и корреляция", [
      p(
        "Joint distributions describe several variables together; marginals and conditionals derive from them. Covariance measures joint variability; correlation normalizes it to [−1, 1]. Zero correlation does not imply independence.",
        "Совместные распределения описывают несколько переменных вместе; маргинальные и условные выводятся из них. Ковариация измеряет совместную изменчивость; корреляция нормирует её в [−1, 1]. Нулевая корреляция не влечёт независимость.",
      ),
      formula(
        "\\rho_{XY} = \\frac{\\mathrm{Cov}(X,Y)}{\\sigma_X \\sigma_Y}",
        "ρ(X,Y) = Cov(X,Y)/(σₓσᵧ)",
      ),
    ]),
    topic("estimation", "Estimation and Sampling", "Оценивание и выборки", [
      p(
        "Estimators are judged by bias, variance, and consistency. Maximum likelihood picks parameters making the data most probable; the sample mean and (n−1)-corrected variance are the workhorses.",
        "Оценки судят по смещению, дисперсии и состоятельности. Максимальное правдоподобие выбирает параметры, делающие данные наиболее вероятными; выборочное среднее и дисперсия с поправкой (n−1) — рабочие лошадки.",
      ),
      formula(
        "s^2 = \\frac{1}{n-1}\\sum (x_i - \\bar{x})^2",
        "s² = (1/(n − 1))·Σ (xᵢ − x̄)²",
        "Unbiased sample variance",
        "Несмещённая выборочная дисперсия",
      ),
    ]),
    topic("tests-catalog", "Hypothesis Tests in Practice", "Проверка гипотез на практике", [
      p(
        "t-tests compare means, chi-square tests check fit and independence, ANOVA compares several groups, F-tests compare variances. Type I error is the false positive rate α; power is 1 − β.",
        "t-критерии сравнивают средние, хи-квадрат проверяет согласие и независимость, ANOVA сравнивает несколько групп, F-критерий — дисперсии. Ошибка I рода — частота ложных срабатываний α; мощность — 1 − β.",
      ),
      note(
        "Multiple testing inflates false positives — Bonferroni and FDR corrections compensate.",
        "Множественные проверки раздувают ложные срабатывания — поправки Бонферрони и FDR компенсируют.",
      ),
    ]),
    topic("bayesian", "Bayesian Statistics", "Байесовская статистика", [
      p(
        "Bayes treats parameters as random: prior × likelihood → posterior. Conjugate priors keep updates closed-form; credible intervals state direct probability about parameters, unlike confidence intervals.",
        "Байес считает параметры случайными: априор × правдоподобие → апостериор. Сопряжённые априорные распределения сохраняют обновления в замкнутой форме; байесовские интервалы говорят прямую вероятность о параметрах, в отличие от доверительных.",
      ),
      formula(
        "p(\\theta \\mid D) \\propto p(D \\mid \\theta)\\,p(\\theta)",
        "p(θ|D) ∝ p(D|θ)·p(θ)",
        "Posterior ∝ likelihood × prior",
        "Апостериор ∝ правдоподобие × априор",
      ),
    ]),
  ],
  problems: [
    prob(
      "p1", "easy",
      "A fair die is rolled. What is the probability of an even number?",
      "Бросают честную игральную кость. Какова вероятность чётного числа?",
      "1/2",
      "1/2",
      "Even outcomes are 2, 4, 6 — three out of six equally likely outcomes: 3/6 = 1/2.",
      "Чётные исходы: 2, 4, 6 — три из шести равновозможных: 3/6 = 1/2.",
      {
        choices: [
          ch("1/2", true, "Верно: чётных граней три (2, 4, 6) из шести, 3/6 = 1/2."),
          ch("1/3", false, "Это 2/6 — ты посчитал только два чётных исхода, а их три: 2, 4, 6."),
          ch("1/6", false, "Это вероятность одной конкретной грани, а не любого чётного числа."),
          ch("2/3", false, "Это 4/6 — чётных граней три, а не четыре."),
        ],
        hints: [
          "У честной кости шесть равновозможных исходов: 1, 2, 3, 4, 5, 6.",
          "Перечисли чётные: 2, 4, 6 — их три.",
          "Вероятность = благоприятные / все = 3/6.",
        ],
      },
    ),
    prob(
      "p2", "easy",
      "Find the mean of 2, 4, 6, 8, 10.",
      "Найдите среднее арифметическое чисел 2, 4, 6, 8, 10.",
      "6",
      "6",
      "Sum = 30; mean = 30/5 = 6.",
      "Сумма = 30; среднее = 30/5 = 6.",
      {
        choices: [
          ch("6", true, "Верно: сумма 30, делим на 5 чисел — получаем 6."),
          ch("30", false, "Это только сумма; среднее требует деления на количество чисел."),
          ch("5", false, "Ты разделил 30 на 6, а чисел в наборе пять."),
          ch("7,5", false, "Ты разделил 30 на 4, а чисел пять: 30/5 = 6."),
        ],
        hints: [
          "Среднее арифметическое — сумма всех значений, делённая на их количество.",
          "Сложи: 2 + 4 + 6 + 8 + 10 = 30.",
          "Чисел пять, поэтому раздели 30 на 5.",
        ],
      },
    ),
    prob(
      "p3", "medium",
      "In how many ways can 2 people be chosen from a group of 5?",
      "Сколькими способами можно выбрать 2 человек из группы из 5?",
      "10",
      "10",
      "Order does not matter: C(5, 2) = 5!/(2!·3!) = 10.",
      "Порядок не важен: C(5, 2) = 5!/(2!·3!) = 10.",
      {
        choices: [
          ch("10", true, "Верно: порядок не важен, C(5, 2) = 5!/(2!·3!) = 10."),
          ch("20", false, "Это размещения P(5, 2) = 5·4 — ты учёл порядок, а при выборе пары он не важен."),
          ch("25", false, "Это 5·5 — выбор с возвращением, когда одного человека можно выбрать дважды."),
          ch("15", false, "Это C(6, 2) — ты взял 6 вместо 5; в группе пять человек."),
        ],
        hints: [
          "Выбор пары людей — порядок не важен, значит это сочетания, а не размещения.",
          "Формула сочетаний: C(n, k) = n!/(k!(n − k)!).",
          "Подставь n = 5, k = 2: C(5, 2) = (5·4)/(2·1).",
        ],
      },
    ),
    prob(
      "p4", "medium",
      "Two fair coins are tossed. Find the probability of at least one head.",
      "Бросают две честные монеты. Найдите вероятность хотя бы одного орла.",
      "3/4",
      "3/4",
      "Complement: P(no heads) = P(TT) = 1/4. So P(at least one head) = 1 − 1/4 = 3/4.",
      "Через дополнение: P(ни одного орла) = P(РР) = 1/4. Тогда P(хотя бы один орёл) = 1 − 1/4 = 3/4.",
      {
        choices: [
          ch("3/4", true, "Верно: дополнение P(РР) = 1/4, поэтому 1 − 1/4 = 3/4."),
          ch("1/2", false, "Это вероятность ровно одного орла (или одного броска); «хотя бы один» включает и два орла."),
          ch("1/4", false, "Это P(ни одного орла) = P(РР) — ты нашёл дополнение, а не само событие."),
          ch("1", false, "Событие не гарантировано: возможен исход РР без орлов."),
        ],
        hints: [
          "«Хотя бы один» удобнее считать через дополнение: 1 − P(ни одного).",
          "Ни одного орла — это РР; у двух честных монет P(РР) = 1/4.",
          "Вычти из единицы: 1 − 1/4.",
        ],
      },
    ),
    prob(
      "p5", "hard",
      "A bag has 3 red and 2 blue balls. Two balls are drawn without replacement. Find the probability that both are red.",
      "В мешке 3 красных и 2 синих шара. Без возвращения вынимают два шара. Найдите вероятность того, что оба красные.",
      "3/10",
      "3/10",
      "P(first red) = 3/5; then 2 red remain out of 4: P(second red | first red) = 2/4. Multiply: (3/5)·(2/4) = 3/10.",
      "P(первый красный) = 3/5; затем осталось 2 красных из 4: P(второй красный | первый красный) = 2/4. Перемножаем: (3/5)·(2/4) = 3/10.",
      {
        choices: [
          ch("3/10", true, "Верно: (3/5)·(2/4) = 3/10 — без возвращения знаменатель уменьшается."),
          ch("9/25", false, "Это (3/5)² — выбор с возвращением; здесь шары не возвращают."),
          ch("6/25", false, "Ты оставил знаменатель 5 для второго шара; после извлечения осталось 4 шара: (3/5)·(2/4)."),
          ch("3/5", false, "Это вероятность только первого красного шара; нужно учесть и второй."),
        ],
        hints: [
          "Шары вынимают без возвращения, поэтому вероятности зависимы: перемножай P(первый) и P(второй | первый).",
          "P(первый красный) = 3/5; после этого осталось 2 красных из 4 шаров.",
          "Перемножь: (3/5)·(2/4) = 6/20 = 3/10.",
        ],
      },
    ),
    prob(
      "p6", "medium",
      "A population has σ = 10. For samples of size n = 100, what is the standard error of the mean?",
      "Генеральная совокупность имеет σ = 10. Для выборок объёма n = 100 какова стандартная ошибка среднего?",
      "1",
      "1",
      "SE = σ/√n = 10/10 = 1. By the CLT, sample means are approximately N(μ, 1).",
      "SE = σ/√n = 10/10 = 1. По ЦПТ выборочные средние приблизительно N(μ, 1).",
      {
        choices: [
          ch("1", true, "Верно: SE = σ/√n = 10/√100 = 10/10 = 1."),
          ch("10", false, "Это само σ; стандартная ошибка меньше — её делят на √n."),
          ch("0,1", false, "Ты разделил σ на n (10/100), а нужно на √n = 10."),
          ch("100", false, "Ты умножил σ на √n вместо деления: SE = σ/√n, а не σ·√n."),
        ],
        hints: [
          "Стандартная ошибка среднего — это σ, делённое на корень из объёма выборки.",
          "Формула: SE = σ/√n.",
          "Подставь: √100 = 10, поэтому SE = 10/10.",
        ],
      },
    ),
  ],
};
