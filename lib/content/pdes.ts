import type { Section } from "../types";
import { ch, formula, list, note, p, prob, topic } from "./helpers";

export const pdes: Section = {
  slug: "pdes",
  title: { en: "Partial Differential Equations", ru: "Уравнения в частных производных" },
  tagline: {
    en: "Heat, waves, and potentials",
    ru: "Тепло, волны и потенциалы",
  },
  description: {
    en: "PDEs involve unknown functions of several variables and their partial derivatives. The three classical equations — heat, wave, and Laplace — model diffusion, vibration, and equilibrium, and introduce the methods of separation of variables and Fourier analysis.",
    ru: "УрЧП содержат неизвестные функции нескольких переменных и их частные производные. Три классических уравнения — теплопроводности, волновое и Лапласа — моделируют диффузию, колебания и равновесие и вводят методы разделения переменных и анализа Фурье.",
  },
  topics: [
    topic("classification", "Classification of Second-Order PDEs", "Классификация уравнений второго порядка", [
      p(
        "For Auₓₓ + 2Buₓᵧ + Cuᵧᵧ + … = 0 the discriminant B² − AC decides the type: elliptic (equilibrium), parabolic (diffusion), hyperbolic (waves). Type dictates which data and methods apply.",
        "Для Auₓₓ + 2Buₓᵧ + Cuᵧᵧ + … = 0 дискриминант B² − AC определяет тип: эллиптический (равновесие), параболический (диффузия), гиперболический (волны). Тип диктует, какие данные и методы применимы.",
      ),
      list(
        ["Laplace uₓₓ + uᵧᵧ = 0: elliptic", "Лаплас uₓₓ + uᵧᵧ = 0: эллиптический"],
        ["Heat uₜ = uₓₓ: parabolic", "Теплопроводность uₜ = uₓₓ: параболический"],
        ["Wave uₜₜ = c²uₓₓ: hyperbolic", "Волновое uₜₜ = c²uₓₓ: гиперболический"],
      ),
    ]),
    topic("heat", "The Heat Equation", "Уравнение теплопроводности", [
      p(
        "uₜ = αuₓₓ smooths initial data instantly. Separation of variables u = X(x)T(t) produces eigenfunction expansions; on an interval with zero boundary values the solution is a decaying Fourier sine series.",
        "uₜ = αuₓₓ мгновенно сглаживает начальные данные. Разделение переменных u = X(x)T(t) даёт разложения по собственным функциям; на отрезке с нулевыми граничными значениями решение — затухающий синус-ряд Фурье.",
      ),
      formula(
        "u(x,t) = \\sum_{n=1}^{\\infty} b_n e^{-\\alpha n^2 t}\\sin nx",
        "u(x,t) = Σ bₙ·e^(−αn²t)·sin nx",
        "Dirichlet problem on [0, π]",
        "Задача Дирихле на [0, π]",
      ),
    ]),
    topic("wave", "The Wave Equation", "Волновое уравнение", [
      p(
        "uₜₜ = c²uₓₓ propagates disturbances at speed c without smoothing. d'Alembert's formula writes the solution as two traveling waves; energy is conserved.",
        "uₜₜ = c²uₓₓ переносит возмущения со скоростью c без сглаживания. Формула Даламбера записывает решение как две бегущие волны; энергия сохраняется.",
      ),
      formula(
        "u(x,t) = \\tfrac{1}{2}\\big[f(x-ct) + f(x+ct)\\big] + \\frac{1}{2c}\\int_{x-ct}^{x+ct} g(s)\\,ds",
        "u(x,t) = ½[f(x − ct) + f(x + ct)] + (1/2c)∫ g(s) ds",
        "d'Alembert's formula (initial data f, g)",
        "Формула Даламбера (начальные данные f, g)",
      ),
    ]),
    topic("laplace", "Laplace and Poisson Equations", "Уравнения Лапласа и Пуассона", [
      p(
        "Harmonic functions (Δu = 0) describe equilibrium potentials. They obey the mean value property and the maximum principle: extrema live on the boundary. Poisson's equation Δu = f adds sources.",
        "Гармонические функции (Δu = 0) описывают равновесные потенциалы. Они обладают свойством среднего и принципом максимума: экстремумы живут на границе. Уравнение Пуассона Δu = f добавляет источники.",
      ),
      formula(
        "\\Delta u = 0, \\qquad u(x_0) = \\text{average of } u \\text{ on any sphere around } x_0",
        "Δu = 0;   u(x₀) = среднее u по любой сфере вокруг x₀",
      ),
      note(
        "Boundary conditions come in three flavors: Dirichlet (value), Neumann (normal derivative), Robin (mixed).",
        "Граничные условия бывают трёх типов: Дирихле (значение), Неймана (нормальная производная), Робена (смешанное).",
      ),
    ]),
    topic("first-order", "First-Order PDEs and Characteristics", "Уравнения первого порядка и характеристики", [
      p(
        "The transport equation uₜ + c·uₓ = 0 moves the initial profile at speed c. The method of characteristics reduces first-order PDEs to ODEs along characteristic curves.",
        "Уравнение переноса uₜ + c·uₓ = 0 двигает начальный профиль со скоростью c. Метод характеристик сводит уравнения первого порядка к ОДУ вдоль характеристических кривых.",
      ),
      formula(
        "u_t + c\\,u_x = 0 \\;\\Rightarrow\\; u(x,t) = f(x - ct)",
        "uₜ + c·uₓ = 0  ⇒  u(x,t) = f(x − ct)",
      ),
    ]),
    topic("well-posedness", "Boundary Conditions and Well-Posedness", "Граничные условия и корректность", [
      p(
        "A problem is well-posed (Hadamard) when a solution exists, is unique, and depends continuously on the data. Elliptic equations need boundary values; evolution equations need initial data plus boundary conditions.",
        "Задача корректна (Адамар), если решение существует, единственно и непрерывно зависит от данных. Эллиптическим уравнениям нужны граничные значения; эволюционным — начальные данные плюс граничные условия.",
      ),
      note(
        "The backward heat equation is ill-posed: tiny data errors blow up — diffusion cannot be uniquely reversed.",
        "Обратное уравнение теплопроводности некорректно: малые ошибки данных взрываются — диффузию нельзя однозначно обратить.",
      ),
    ]),
    topic("transforms-green", "Transform Methods and Green's Functions", "Методы преобразований и функции Грина", [
      p(
        "Fourier and Laplace transforms convert PDEs into ODEs or algebra. A Green's function is the response to a point source; superposition against it builds solutions for arbitrary sources.",
        "Преобразования Фурье и Лапласа превращают УрЧП в ОДУ или алгебру. Функция Грина — отклик на точечный источник; суперпозиция с ней строит решения для произвольных источников.",
      ),
      formula(
        "u(x) = \\int G(x, s)\\,f(s)\\,ds, \\qquad \\Delta G = \\delta",
        "u(x) = ∫ G(x,s)f(s) ds;   ΔG = δ",
      ),
    ]),
  ],
  problems: [
    prob(
      "pe1", "easy",
      "Classify uₓₓ + uᵧᵧ = 0.",
      "Классифицируйте уравнение uₓₓ + uᵧᵧ = 0.",
      "Elliptic (Laplace's equation)",
      "Эллиптический (уравнение Лапласа)",
      "A = C = 1, B = 0: B² − AC = −1 < 0, the elliptic case.",
      "A = C = 1, B = 0: B² − AC = −1 < 0, эллиптический случай.",
      {
        choices: [
          ch("Эллиптический (уравнение Лапласа)", true, "Верно: B² − AC = 0 − 1 = −1 < 0 — эллиптический тип."),
          ch("Гиперболический (волновое уравнение)", false, "Гиперболический случай требует B² − AC > 0; здесь дискриминант −1 < 0. Волновое уравнение содержит uₜₜ."),
          ch("Параболический (уравнение теплопроводности)", false, "Параболический случай — это B² − AC = 0, например uₜ = uₓₓ. Здесь две вторые производные с одинаковыми знаками."),
          ch("Тип нельзя определить без граничных условий", false, "Тип определяется только коэффициентами при старших производных; граничные условия для классификации не нужны."),
        ],
        hints: [
          "Тип уравнения второго порядка задаёт дискриминант B² − AC для Auₓₓ + 2Buₓᵧ + Cuᵧᵧ.",
          "Здесь A = C = 1, B = 0. Вычисли B² − AC.",
          "Дискриминант равен −1 < 0 — это эллиптический случай, уравнение Лапласа.",
        ],
      },
    ),
    prob(
      "pe2", "easy",
      "Does u(x,t) = e^(−t)·sin x solve uₜ = uₓₓ?",
      "Является ли u(x,t) = e^(−t)·sin x решением uₜ = uₓₓ?",
      "Yes",
      "Да",
      "uₜ = −e^(−t)sin x and uₓₓ = −e^(−t)sin x — equal.",
      "uₜ = −e^(−t)sin x и uₓₓ = −e^(−t)sin x — равны.",
      {
        choices: [
          ch("Да", true, "Верно: uₜ = −e^(−t)sin x и uₓₓ = −e^(−t)sin x совпадают."),
          ch("Нет, uₜ = e^(−t)sin x, а uₓₓ = −e^(−t)sin x", false, "Производная e^(−t) по t равна −e^(−t), а не e^(−t): минус появляется из цепного правила."),
          ch("Нет, uₓₓ = e^(−t)sin x", false, "Вторая производная sin x равна −sin x, а не sin x: два дифференцирования дают два знака минус."),
          ch("Нет, решение должно затухать как e^(−2t)", false, "Для моды sin x (n = 1) затухание идёт как e^(−n²t) = e^(−t); множитель e^(−2t) уравнению не соответствует."),
        ],
        hints: [
          "Подставь функцию в уравнение: найди uₜ и uₓₓ по отдельности.",
          "uₜ = −e^(−t)·sin x. Для uₓₓ вспомни: вторая производная sin x равна −sin x.",
          "Сравни обе производные: они равны −e^(−t)·sin x, значит уравнение выполнено.",
        ],
      },
    ),
    prob(
      "pe3", "medium",
      "Solve uₜₜ = 4uₓₓ with u(x,0) = f(x), uₜ(x,0) = 0.",
      "Решите uₜₜ = 4uₓₓ при u(x,0) = f(x), uₜ(x,0) = 0.",
      "u = ½[f(x − 2t) + f(x + 2t)]",
      "u = ½[f(x − 2t) + f(x + 2t)]",
      "c = 2; d'Alembert with zero initial velocity gives the average of two traveling copies of f.",
      "c = 2; Даламбер с нулевой начальной скоростью даёт среднее двух бегущих копий f.",
      {
        choices: [
          ch("u = ½[f(x − 2t) + f(x + 2t)]", true, "Верно: c = √4 = 2, нулевая начальная скорость даёт среднее двух бегущих копий f."),
          ch("u = ½[f(x − 4t) + f(x + 4t)]", false, "Скорость c = √4 = 2, а не 4: в уравнении uₜₜ = c²uₓₓ коэффициент 4 — это c²."),
          ch("u = f(x − 2t)", false, "Одна бегущая волна даёт uₜ(x,0) = −2f′(x) ≠ 0. При нулевой начальной скорости нужны обе волны с коэффициентом ½."),
          ch("u = ½[f(x − 2t) − f(x + 2t)]", false, "Минус между волнами нарушает начальное условие: при t = 0 получится 0, а не f(x)."),
        ],
        hints: [
          "Это волновое уравнение uₜₜ = c²uₓₓ. Найди скорость c из равенства c² = 4.",
          "Примени формулу Даламбера. Начальная скорость g = 0, поэтому интегральный член исчезает.",
          "Подставь c = 2 в ½[f(x − ct) + f(x + ct)].",
        ],
      },
    ),
    prob(
      "pe4", "medium",
      "Is u(x,y) = x² − y² harmonic?",
      "Гармонична ли функция u(x,y) = x² − y²?",
      "Yes",
      "Да",
      "uₓₓ = 2, uᵧᵧ = −2, so Δu = 0 everywhere.",
      "uₓₓ = 2, uᵧᵧ = −2, значит Δu = 0 всюду.",
      {
        choices: [
          ch("Да", true, "Верно: uₓₓ = 2, uᵧᵧ = −2, поэтому Δu = 0 всюду."),
          ch("Нет, Δu = 4", false, "uᵧᵧ = −2, а не 2: производная от −y² даёт минус. Сумма 2 + (−2) = 0."),
          ch("Нет, Δu = 2", false, "Учтена только uₓₓ. Лапласиан — сумма обеих вторых производных: 2 + (−2) = 0."),
          ch("Нет, Δu = 2x² − 2y²", false, "Лапласиан — сумма вторых производных, а не удвоенная функция: uₓₓ = 2 и uᵧᵧ = −2 — константы."),
        ],
        hints: [
          "Функция гармонична, если её лапласиан Δu = uₓₓ + uᵧᵧ равен нулю.",
          "Найди вторые производные: uₓₓ = 2, uᵧᵧ = −2.",
          "Сложи их: 2 + (−2) = 0 — условие гармоничности выполнено всюду.",
        ],
      },
    ),
    prob(
      "pe5", "hard",
      "Solve uₜ = uₓₓ on [0,π] with u(0,t) = u(π,t) = 0 and u(x,0) = sin x.",
      "Решите uₜ = uₓₓ на [0,π] при u(0,t) = u(π,t) = 0 и u(x,0) = sin x.",
      "u(x,t) = e^(−t)·sin x",
      "u(x,t) = e^(−t)·sin x",
      "The initial data is already the n = 1 eigenfunction; its mode decays as e^(−n²t) = e^(−t).",
      "Начальные данные — уже собственная функция с n = 1; её мода затухает как e^(−n²t) = e^(−t).",
      {
        choices: [
          ch("u(x,t) = e^(−t)·sin x", true, "Верно: sin x — собственная функция с n = 1, её мода затухает как e^(−n²t) = e^(−t)."),
          ch("u(x,t) = e^(−2t)·sin x", false, "Затухание моды sin(nx) идёт как e^(−n²t); при n = 1 это e^(−t), а не e^(−2t)."),
          ch("u(x,t) = e^(t)·sin x", false, "Теплопроводность сглаживает данные: множитель должен затухать, e^(−t), а не расти как e^(t)."),
          ch("u(x,t) = sin x", false, "Это стационарное решение: uₜ = 0, но uₓₓ = −sin x ≠ 0. Уравнению теплопроводности нужен затухающий множитель."),
        ],
        hints: [
          "Начальные данные sin x уже удовлетворяют граничным условиям и являются собственной функцией sin(nx) с n = 1.",
          "В задаче теплопроводности каждая мода sin(nx) затухает во времени как e^(−n²t).",
          "При n = 1 множитель равен e^(−t): остаётся умножить sin x на e^(−t).",
        ],
      },
    ),
  ],
};
