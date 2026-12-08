import type { Section } from "../types";
import { ch, formula, list, note, p, prob, topic } from "./helpers";

export const numberTheory: Section = {
  slug: "number-theory",
  title: { en: "Number Theory", ru: "Теория чисел" },
  tagline: {
    en: "Primes, divisibility, and modular arithmetic",
    ru: "Простые числа, делимость и модульная арифметика",
  },
  description: {
    en: "Number theory studies the integers and their deep structure: primes, divisibility, and congruences. Once “pure” mathematics, it now secures digital communication through cryptography.",
    ru: "Теория чисел изучает целые числа и их глубокую структуру: простые числа, делимость и сравнения. Некогда «чистая» математика, сегодня она защищает цифровую связь благодаря криптографии.",
  },
  topics: [
    topic("divisibility", "Divisibility and Primes", "Делимость и простые числа", [
      p(
        "We say a divides b (written a | b) when b = a·k for some integer k. A prime is an integer greater than 1 whose only positive divisors are 1 and itself. Euclid proved there are infinitely many primes.",
        "Говорят, что a делит b (пишут a | b), если b = a·k для некоторого целого k. Простое число — целое больше 1, единственные положительные делители которого — 1 и оно само. Евклид доказал, что простых чисел бесконечно много.",
      ),
      list(
        ["Divisible by 2: last digit is even", "Делится на 2: последняя цифра чётная"],
        ["Divisible by 3: digit sum is divisible by 3", "Делится на 3: сумма цифр делится на 3"],
        ["Divisible by 5: last digit is 0 or 5", "Делится на 5: последняя цифра 0 или 5"],
        ["Divisible by 9: digit sum is divisible by 9", "Делится на 9: сумма цифр делится на 9"],
      ),
      note(
        "To test n for primality, trial-divide by primes up to √n only.",
        "Для проверки простоты n достаточно пробных делений на простые до √n.",
      ),
    ]),
    topic("factorization", "Fundamental Theorem of Arithmetic", "Основная теорема арифметики", [
      p(
        "Every integer greater than 1 factors into primes uniquely, up to the order of factors. Prime factorization is the fingerprint of a number.",
        "Каждое целое число больше 1 единственным образом (с точностью до порядка) разлагается в произведение простых. Простое разложение — «отпечаток пальца» числа.",
      ),
      formula(
        "n = p_1^{\\alpha_1} p_2^{\\alpha_2} \\cdots p_k^{\\alpha_k}",
        "n = p₁^α₁ · p₂^α₂ · … · pₖ^αₖ",
      ),
      formula(
        "360 = 2^3 \\cdot 3^2 \\cdot 5",
        "360 = 2³ · 3² · 5",
        "Example factorization",
        "Пример разложения",
      ),
    ]),
    topic("gcd-lcm", "GCD, LCM, and the Euclidean Algorithm", "НОД, НОК и алгоритм Евклида", [
      p(
        "The greatest common divisor is found efficiently by repeated remainders: gcd(a, b) = gcd(b, a mod b). The least common multiple is then obtained from the product identity.",
        "Наибольший общий делитель эффективно находится через остатки: gcd(a, b) = gcd(b, a mod b). Наименьшее общее кратное затем получается из тождества произведения.",
      ),
      formula(
        "\\gcd(a, b) = \\gcd(b,\\; a \\bmod b)",
        "НОД(a, b) = НОД(b, a mod b)",
        "Euclidean algorithm step",
        "Шаг алгоритма Евклида",
      ),
      formula(
        "\\gcd(a, b) \\cdot \\mathrm{lcm}(a, b) = a \\cdot b",
        "НОД(a, b) · НОК(a, b) = a · b",
      ),
    ]),
    topic("modular", "Modular Arithmetic", "Модульная арифметика", [
      p(
        "Congruence a ≡ b (mod m) means m divides a − b: a and b leave the same remainder modulo m. Congruences can be added and multiplied, which makes huge powers tractable.",
        "Сравнение a ≡ b (mod m) означает, что m делит a − b: a и b дают одинаковый остаток при делении на m. Сравнения можно складывать и умножать, что позволяет работать с огромными степенями.",
      ),
      formula(
        "a \\equiv b \\pmod{m} \\;\\Leftrightarrow\\; m \\mid (a - b)",
        "a ≡ b (mod m)  ⇔  m | (a − b)",
      ),
      formula(
        "a^p \\equiv a \\pmod{p} \\quad (p \\text{ prime})",
        "a^p ≡ a (mod p)   (p — простое)",
        "Fermat's little theorem",
        "Малая теорема Ферма",
      ),
      note(
        "RSA encryption relies on the difficulty of factoring large numbers and on Fermat–Euler style congruences.",
        "Шифрование RSA опирается на сложность разложения больших чисел и на сравнения в духе теорем Ферма–Эйлера.",
      ),
    ]),
    topic("arithmetic-functions", "Arithmetic Functions and Euler's Theorem", "Арифметические функции и теорема Эйлера", [
      p(
        "Arithmetic functions live on the integers: τ(n) counts divisors, σ(n) sums them, φ(n) counts numbers ≤ n coprime to n. Multiplicative functions are determined by their values on prime powers.",
        "Арифметические функции живут на целых числах: τ(n) считает делители, σ(n) суммирует их, φ(n) считает числа ≤ n, взаимно простые с n. Мультипликативные функции определяются значениями на степенях простых.",
      ),
      formula(
        "\\varphi(n) = n\\prod_{p \\mid n}\\Big(1 - \\frac{1}{p}\\Big)",
        "φ(n) = n·∏ (1 − 1/p)   (по простым p | n)",
        "Euler's totient",
        "Функция Эйлера",
      ),
      formula(
        "a^{\\varphi(n)} \\equiv 1 \\pmod{n} \\quad (\\gcd(a,n) = 1)",
        "a^φ(n) ≡ 1 (mod n)   (НОД(a, n) = 1)",
        "Euler's theorem (generalizes Fermat)",
        "Теорема Эйлера (обобщает теорему Ферма)",
      ),
      note(
        "Euler's theorem is exactly why RSA decryption works: ed ≡ 1 (mod φ(n)) restores the message.",
        "Теорема Эйлера — именно причина работоспособности расшифрования RSA: ed ≡ 1 (mod φ(n)) восстанавливает сообщение.",
      ),
    ]),
    topic("diophantine", "Diophantine Equations", "Диофантовы уравнения", [
      p(
        "Diophantine equations seek integer solutions. Linear ax + by = c is solvable exactly when gcd(a,b) | c. Pythagorean triples are parametrized by (m² − n², 2mn, m² + n²). Fermat's Last Theorem: xⁿ + yⁿ = zⁿ has no positive integer solutions for n > 2 (Wiles, 1995).",
        "Диофантовы уравнения ищут целые решения. Линейное ax + by = c разрешимо ровно когда НОД(a,b) | c. Пифагоровы тройки параметризуются (m² − n², 2mn, m² + n²). Великая теорема Ферма: xⁿ + yⁿ = zⁿ не имеет положительных целых решений при n > 2 (Уайлс, 1995).",
      ),
      formula(
        "ax + by = c \\text{ solvable} \\;\\Leftrightarrow\\; \\gcd(a,b) \\mid c",
        "ax + by = c разрешимо  ⇔  НОД(a,b) | c",
      ),
    ]),
    topic("quadratic-residues", "Quadratic Residues and Reciprocity", "Квадратичные вычеты и взаимность", [
      p(
        "a is a quadratic residue mod p when x² ≡ a (mod p) is solvable. The Legendre symbol records this; quadratic reciprocity relates (p/q) and (q/p) — Gauss's 'golden theorem'.",
        "a — квадратичный вычет по модулю p, если x² ≡ a (mod p) разрешимо. Символ Лежандра фиксирует это; квадратичный закон взаимности связывает (p/q) и (q/p) — «золотая теорема» Гаусса.",
      ),
      formula(
        "\\Big(\\frac{p}{q}\\Big)\\Big(\\frac{q}{p}\\Big) = (-1)^{\\frac{p-1}{2}\\cdot\\frac{q-1}{2}}",
        "(p/q)(q/p) = (−1)^((p−1)/2·(q−1)/2)",
        "Quadratic reciprocity (odd primes p, q)",
        "Квадратичная взаимность (нечётные простые p, q)",
      ),
    ]),
    topic("continued-fractions", "Continued Fractions", "Цепные дроби", [
      p(
        "Every real number expands as a continued fraction; rationals terminate, quadratic irrationals are periodic. Convergents give the best rational approximations — the engine behind Pell's equation and calendar design.",
        "Каждое действительное число раскладывается в цепную дробь; рациональные обрываются, квадратичные иррациональности периодичны. Подходящие дроби дают наилучшие рациональные приближения — двигатель уравнения Пелля и построения календарей.",
      ),
      formula(
        "\\sqrt{2} = [1; 2, 2, 2, \\ldots]",
        "√2 = [1; 2, 2, 2, …]",
      ),
    ]),
    topic("prime-distribution", "Distribution of Primes", "Распределение простых чисел", [
      p(
        "The prime number theorem: π(x) ~ x/ln x. Dirichlet: every arithmetic progression a, a+d, a+2d, … with gcd(a,d) = 1 contains infinitely many primes. Twin primes and Goldbach's conjecture remain open.",
        "Теорема о распределении простых: π(x) ~ x/ln x. Дирихле: каждая арифметическая прогрессия a, a+d, a+2d, … с НОД(a,d) = 1 содержит бесконечно много простых. Близнецы и гипотеза Гольдбаха остаются открытыми.",
      ),
      formula(
        "\\pi(x) \\sim \\frac{x}{\\ln x}",
        "π(x) ~ x/ln x",
        "Prime number theorem",
        "Теорема о распределении простых",
      ),
    ]),
  ],
  problems: [
    prob(
      "n1", "easy",
      "Find the prime factorization of 84.",
      "Разложите 84 на простые множители.",
      "84 = 2² · 3 · 7",
      "84 = 2² · 3 · 7",
      "84 = 2·42 = 2·2·21 = 2²·3·7.",
      "84 = 2·42 = 2·2·21 = 2²·3·7.",
      {
        choices: [
          ch("84 = 2² · 3 · 7", true, "Верно: 84 = 2·42 = 2·2·21 = 2²·3·7, все множители простые."),
          ch("84 = 2 · 3 · 7", false, "Потерян один множитель 2: 2·3·7 = 42, а не 84."),
          ch("84 = 2² · 21", false, "Разложение не завершено: 21 = 3·7 — составное число, его тоже нужно разложить."),
          ch("84 = 2³ · 3 · 7", false, "Неверная степень двойки: 2³·3·7 = 168, а не 84. Двойка входит ровно дважды."),
        ],
        hints: [
          "Дели 84 на наименьшие простые: сначала на 2.",
          "84 = 2·42 = 2·2·21; теперь разложи 21.",
          "21 = 3·7, оба множителя простые: итог 2²·3·7.",
        ],
      },
    ),
    prob(
      "n2", "easy",
      "Find gcd(48, 18).",
      "Найдите НОД(48, 18).",
      "6",
      "6",
      "Euclid: 48 = 2·18 + 12; 18 = 1·12 + 6; 12 = 2·6 + 0. The last nonzero remainder is 6.",
      "Алгоритм Евклида: 48 = 2·18 + 12; 18 = 1·12 + 6; 12 = 2·6 + 0. Последний ненулевой остаток — 6.",
      {
        choices: [
          ch("6", true, "Верно: последний ненулевой остаток в алгоритме Евклида — 6."),
          ch("12", false, "12 — лишь первый остаток (48 mod 18); алгоритм нужно продолжить: 18 mod 12 = 6. К тому же 12 не делит 18."),
          ch("3", false, "3 — общий делитель, но не наибольший: 6 тоже делит и 48, и 18."),
          ch("18", false, "НОД — не просто меньшее число: 18 не делит 48 (48 = 2·18 + 12)."),
        ],
        hints: [
          "Примени алгоритм Евклида: НОД(a, b) = НОД(b, a mod b).",
          "48 mod 18 = 12, затем 18 mod 12 = 6.",
          "12 mod 6 = 0 — последний ненулевой остаток 6 и есть НОД.",
        ],
      },
    ),
    prob(
      "n3", "medium",
      "Find lcm(12, 18).",
      "Найдите НОК(12, 18).",
      "36",
      "36",
      "gcd(12, 18) = 6, so lcm = 12·18/6 = 36. Or from factorizations: 12 = 2²·3, 18 = 2·3², take max powers: 2²·3² = 36.",
      "НОД(12, 18) = 6, значит НОК = 12·18/6 = 36. Или по разложениям: 12 = 2²·3, 18 = 2·3², берём максимальные степени: 2²·3² = 36.",
      {
        choices: [
          ch("36", true, "Верно: НОК = 12·18/НОД(12, 18) = 216/6 = 36."),
          ch("216", false, "Это просто произведение 12·18; нужно разделить на НОД(12, 18) = 6."),
          ch("6", false, "6 — это НОД(12, 18), а не НОК: НОК должно делиться на оба числа."),
          ch("72", false, "72 — общее кратное, но не наименьшее: максимальная степень двойки в разложениях — 2², а не 2³. НОК = 2²·3² = 36."),
        ],
        hints: [
          "Используй тождество НОД(a, b) · НОК(a, b) = a · b.",
          "Найди НОД(12, 18): он равен 6.",
          "НОК = 12·18/6 = 216/6.",
        ],
      },
    ),
    prob(
      "n4", "medium",
      "What is the last digit of 7⁴?",
      "Какова последняя цифра числа 7⁴?",
      "1",
      "1",
      "Last digit means mod 10: 7² = 49 ≡ 9, so 7⁴ ≡ 9² = 81 ≡ 1 (mod 10). Indeed 7⁴ = 2401.",
      "Последняя цифра — это остаток по модулю 10: 7² = 49 ≡ 9, значит 7⁴ ≡ 9² = 81 ≡ 1 (mod 10). Действительно, 7⁴ = 2401.",
      {
        choices: [
          ch("1", true, "Верно: 7⁴ = 2401, последняя цифра 1; по модулю 10: 7² ≡ 9, 9² ≡ 1."),
          ch("7", false, "Последняя цифра степеней 7 меняется по циклу 7, 9, 3, 1; она не всегда 7."),
          ch("9", false, "9 — последняя цифра 7² = 49; нужно возвести в четвёртую степень, то есть ещё раз в квадрат."),
          ch("3", false, "3 — последняя цифра 7³ = 343; здесь степень 4, а не 3."),
        ],
        hints: [
          "Последняя цифра числа — это его остаток при делении на 10.",
          "Считай по модулю 10: 7² = 49 ≡ 9.",
          "7⁴ = (7²)² ≡ 9² = 81 ≡ 1 (mod 10).",
        ],
      },
    ),
    prob(
      "n5", "hard",
      "Solve the congruence 3x ≡ 1 (mod 7).",
      "Решите сравнение 3x ≡ 1 (mod 7).",
      "x ≡ 5 (mod 7)",
      "x ≡ 5 (mod 7)",
      "We need the inverse of 3 modulo 7. Testing: 3·5 = 15 ≡ 1 (mod 7), so x ≡ 5 (mod 7).",
      "Нужен обратный к 3 по модулю 7. Перебором: 3·5 = 15 ≡ 1 (mod 7), значит x ≡ 5 (mod 7).",
      {
        choices: [
          ch("x ≡ 5 (mod 7)", true, "Верно: 3·5 = 15 ≡ 1 (mod 7), значит x ≡ 5 (mod 7)."),
          ch("x ≡ 2 (mod 7)", false, "3·2 = 6 ≡ −1 (mod 7), а не 1: ошибка знака."),
          ch("x ≡ 4 (mod 7)", false, "3·4 = 12 ≡ 5 (mod 7). Число 4 — аддитивный обратный (3 + 4 ≡ 0), а нужен мультипликативный."),
          ch("x ≡ 3 (mod 7)", false, "3·3 = 9 ≡ 2 (mod 7), а не 1: элемент не обязан быть обратным сам себе."),
        ],
        hints: [
          "Решить 3x ≡ 1 (mod 7) — значит найти обратный к 3 по модулю 7.",
          "Перебирай x = 1, 2, …, 6 и вычисляй 3x по модулю 7.",
          "3·5 = 15 = 2·7 + 1 ≡ 1 (mod 7) — вот нужное значение.",
        ],
      },
    ),
    prob(
      "n6", "medium",
      "Compute φ(12).",
      "Вычислите φ(12).",
      "4",
      "4",
      "12 = 2²·3, so φ(12) = 12·(1 − 1/2)(1 − 1/3) = 12·(1/2)·(2/3) = 4. The coprime numbers are 1, 5, 7, 11.",
      "12 = 2²·3, значит φ(12) = 12·(1 − 1/2)(1 − 1/3) = 12·(1/2)·(2/3) = 4. Взаимно простые числа: 1, 5, 7, 11.",
      {
        choices: [
          ch("4", true, "Верно: φ(12) = 12·(1/2)·(2/3) = 4; взаимно простые с 12 числа: 1, 5, 7, 11."),
          ch("6", false, "Учтён только множитель (1 − 1/2): 12·(1/2) = 6. Нужны оба простых делителя — ещё (1 − 1/3)."),
          ch("8", false, "Учтён только множитель (1 − 1/3): 12·(2/3) = 8. Не забудь про множитель (1 − 1/2)."),
          ch("12", false, "φ(n) < n при n > 1: чётные числа и кратные 3 не взаимно просты с 12, их нужно исключить."),
        ],
        hints: [
          "φ(n) считает числа от 1 до n, взаимно простые с n. Используй формулу φ(n) = n·∏(1 − 1/p) по простым делителям.",
          "Разложи 12 = 2²·3: простые делители — 2 и 3.",
          "φ(12) = 12·(1 − 1/2)·(1 − 1/3) = 12·(1/2)·(2/3).",
        ],
      },
    ),
  ],
};
