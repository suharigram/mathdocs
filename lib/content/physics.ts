import type { Section } from "../types";
import { ch, formula, list, note, p, prob, topic } from "./helpers";

export const physics: Section = {
  slug: "physics",
  title: { en: "Physics", ru: "Физика" },
  tagline: {
    en: "Mathematics applied to the natural world",
    ru: "Математика, применённая к природе",
  },
  description: {
    en: "Physics uses mathematics to model motion, forces, energy, and fields. This section covers the core formulas of mechanics and electricity with the algebra and calculus tools you have already seen.",
    ru: "Физика использует математику для моделирования движения, сил, энергии и полей. Этот раздел охватывает основные формулы механики и электричества с уже знакомыми вам алгебраическими и аналитическими инструментами.",
  },
  topics: [
    topic("kinematics", "Kinematics", "Кинематика", [
      p(
        "Kinematics describes motion without asking about its causes. For constant acceleration, three equations connect position, velocity, acceleration, and time.",
        "Кинематика описывает движение, не задаваясь вопросом о его причинах. При постоянном ускорении три уравнения связывают координату, скорость, ускорение и время.",
      ),
      formula(
        "v = v_0 + at, \\qquad x = x_0 + v_0 t + \\tfrac{1}{2}at^2",
        "v = v₀ + at;   x = x₀ + v₀t + ½at²",
      ),
      formula(
        "v^2 = v_0^2 + 2a\\,\\Delta x",
        "v² = v₀² + 2a·Δx",
        "Time-free equation",
        "Уравнение без времени",
      ),
      note(
        "Free fall is constant acceleration with a = g ≈ 9.8 m/s² (often rounded to 10 m/s² in problems).",
        "Свободное падение — равноускоренное движение с a = g ≈ 9,8 м/с² (в задачах часто округляют до 10 м/с²).",
      ),
    ]),
    topic("newton", "Newton's Laws and Dynamics", "Законы Ньютона и динамика", [
      p(
        "Newton's second law links force to acceleration. Forces are vectors and add as vectors. Weight is the gravitational force mg; dry friction is proportional to the normal force.",
        "Второй закон Ньютона связывает силу с ускорением. Силы — векторы и складываются векторно. Вес — сила тяжести mg; сила трения скольжения пропорциональна силе нормальной реакции.",
      ),
      formula(
        "\\mathbf{F}_{\\text{net}} = m\\mathbf{a}",
        "F(равнодейств.) = m·a",
        "Newton's second law",
        "Второй закон Ньютона",
      ),
      formula(
        "W = mg, \\qquad f = \\mu N",
        "W = mg;   f = μN",
        "Weight and friction",
        "Вес и сила трения",
      ),
      list(
        ["First law: with zero net force, velocity stays constant", "Первый закон: при нулевой равнодействующей скорость постоянна"],
        ["Third law: forces come in equal and opposite pairs", "Третий закон: силы возникают равными по модулю и противоположными парами"],
      ),
    ]),
    topic("energy", "Work, Energy, and Power", "Работа, энергия и мощность", [
      p(
        "Work transfers energy when a force acts through a displacement. Kinetic energy belongs to motion, potential energy to position. With no friction, mechanical energy is conserved.",
        "Работа передаёт энергию, когда сила действует на перемещении. Кинетическая энергия принадлежит движению, потенциальная — положению. Без трения механическая энергия сохраняется.",
      ),
      formula(
        "W = Fd\\cos\\theta, \\qquad P = \\frac{W}{t}",
        "W = Fd·cos θ;   P = W/t",
      ),
      formula(
        "E_k = \\tfrac{1}{2}mv^2, \\qquad E_p = mgh",
        "Eₖ = ½mv²;   Eₚ = mgh",
        "Kinetic and gravitational potential energy",
        "Кинетическая и потенциальная энергия тяжести",
      ),
      formula(
        "E_k + E_p = \\text{const} \\quad \\text{(no friction)}",
        "Eₖ + Eₚ = const   (без трения)",
        "Conservation of mechanical energy",
        "Закон сохранения механической энергии",
      ),
    ]),
    topic("electricity", "Electricity and Magnetism", "Электричество и магнетизм", [
      p(
        "Coulomb's law gives the force between charges; Ohm's law relates voltage, current, and resistance. Resistors add directly in series and reciprocally in parallel.",
        "Закон Кулона даёт силу между зарядами; закон Ома связывает напряжение, ток и сопротивление. Резисторы складываются напрямую последовательно и обратно — параллельно.",
      ),
      formula(
        "F = k\\frac{q_1 q_2}{r^2}, \\qquad k \\approx 9 \\times 10^9 \\ \\text{N·m}^2/\\text{C}^2",
        "F = k·q₁q₂/r²;   k ≈ 9·10⁹ Н·м²/Кл²",
        "Coulomb's law",
        "Закон Кулона",
      ),
      formula(
        "V = IR, \\qquad P = IV = I^2R",
        "V = IR;   P = IV = I²R",
        "Ohm's law and electric power",
        "Закон Ома и электрическая мощность",
      ),
      formula(
        "R_{\\text{series}} = R_1 + R_2, \\qquad \\frac{1}{R_{\\text{parallel}}} = \\frac{1}{R_1} + \\frac{1}{R_2}",
        "R(посл.) = R₁ + R₂;   1/R(парал.) = 1/R₁ + 1/R₂",
      ),
    ]),
    topic("thermodynamics", "Thermodynamics", "Термодинамика", [
      p(
        "The first law conserves energy: ΔU = Q − W. The second law says entropy of an isolated system never decreases. The ideal gas law links pressure, volume, and temperature.",
        "Первое начало сохраняет энергию: ΔU = Q − W. Второе начало: энтропия изолированной системы не убывает. Уравнение идеального газа связывает давление, объём и температуру.",
      ),
      formula(
        "\\Delta U = Q - W, \\qquad PV = nRT, \\qquad \\Delta S \\ge 0",
        "ΔU = Q − W;   PV = nRT;   ΔS ≥ 0",
      ),
    ]),
    topic("waves-optics", "Waves and Optics", "Волны и оптика", [
      p(
        "Waves carry energy without carrying matter: v = fλ. Light refracts according to Snell's law; interference and diffraction reveal its wave nature.",
        "Волны переносят энергию, не перенося вещество: v = fλ. Свет преломляется по закону Снелла; интерференция и дифракция раскрывают его волновую природу.",
      ),
      formula(
        "v = f\\lambda, \\qquad n_1\\sin\\theta_1 = n_2\\sin\\theta_2",
        "v = fλ;   n₁sin θ₁ = n₂sin θ₂",
        "Wave speed; Snell's law",
        "Скорость волны; закон Снелла",
      ),
    ]),
    topic("quantum", "Quantum Physics", "Квантовая физика", [
      p(
        "Energy comes in quanta E = hf. The Schrödinger equation governs the wavefunction; position and momentum cannot both be sharp (uncertainty principle).",
        "Энергия приходит квантами E = hf. Уравнение Шрёдингера управляет волновой функцией; координата и импульс не могут быть одновременно точными (принцип неопределённости).",
      ),
      formula(
        "E = hf, \\qquad i\\hbar\\frac{\\partial\\psi}{\\partial t} = \\hat{H}\\psi, \\qquad \\Delta x\\,\\Delta p \\ge \\frac{\\hbar}{2}",
        "E = hf;   iℏ∂ψ/∂t = Ĥψ;   Δx·Δp ≥ ℏ/2",
      ),
    ]),
    topic("relativity", "Relativity", "Теория относительности", [
      p(
        "Moving clocks run slow and lengths contract by the Lorentz factor γ. Mass and energy are equivalent: E = mc². Gravity is curvature of spacetime.",
        "Движущиеся часы идут медленнее, длины сокращаются с лоренц-фактором γ. Масса и энергия эквивалентны: E = mc². Гравитация — искривление пространства-времени.",
      ),
      formula(
        "\\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}}, \\qquad \\Delta t' = \\gamma\\,\\Delta t, \\qquad E = mc^2",
        "γ = 1/√(1 − v²/c²);   Δt′ = γΔt;   E = mc²",
      ),
    ]),
    topic("statics-rotation", "Statics, Torque, and Rotation", "Статика, момент и вращение", [
      p(
        "Equilibrium requires zero net force and zero net torque. Rotational dynamics mirrors linear: torque = Iα, angular momentum L = Iω is conserved without external torque.",
        "Равновесие требует нулевой равнодействующей силы и нулевого момента. Динамика вращения зеркальна линейной: момент = Iα, момент импульса L = Iω сохраняется без внешнего момента.",
      ),
      formula(
        "\\tau = rF\\sin\\theta, \\qquad \\tau = I\\alpha, \\qquad L = I\\omega",
        "τ = rF·sin θ;   τ = Iα;   L = Iω",
      ),
    ]),
    topic("circular-gravitation", "Circular Motion and Gravitation", "Круговое движение и тяготение", [
      p(
        "Circular motion needs centripetal acceleration v²/r. Newton's gravitation gives orbits: Kepler's laws follow from the inverse-square force; escape speed is √(2GM/R).",
        "Круговое движение требует центростремительного ускорения v²/r. Тяготение Ньютона даёт орбиты: законы Кеплера следуют из обратно-квадратичной силы; вторая космическая скорость √(2GM/R).",
      ),
      formula(
        "F = G\\frac{m_1 m_2}{r^2}, \\qquad a_c = \\frac{v^2}{r}",
        "F = Gm₁m₂/r²;   a(ц) = v²/r",
      ),
    ]),
    topic("oscillations", "Oscillations and Resonance", "Колебания и резонанс", [
      p(
        "A spring obeys x″ = −(k/m)x with period 2π√(m/k); a small-angle pendulum 2π√(L/g). Damping decays oscillations; driving near the natural frequency produces resonance.",
        "Пружина подчиняется x″ = −(k/m)x с периодом 2π√(m/k); маятник при малых углах — 2π√(L/g). Демпфирование гасит колебания; возбуждение вблизи собственной частоты даёт резонанс.",
      ),
      formula(
        "T_{\\text{spring}} = 2\\pi\\sqrt{m/k}, \\qquad T_{\\text{pend}} = 2\\pi\\sqrt{L/g}",
        "T(пружины) = 2π√(m/k);   T(маятника) = 2π√(L/g)",
      ),
    ]),
    topic("fluids", "Fluid Mechanics", "Механика жидкостей", [
      p(
        "Pressure grows with depth: p = p₀ + ρgh. Pascal transmits pressure; Archimedes' buoyancy equals displaced weight. Bernoulli links speed and pressure along a streamline.",
        "Давление растёт с глубиной: p = p₀ + ρgh. Паскаль передаёт давление; архимедова сила равна весу вытесненной жидкости. Бернулли связывает скорость и давление вдоль линии тока.",
      ),
      formula(
        "p + \\tfrac{1}{2}\\rho v^2 + \\rho gh = \\text{const}",
        "p + ½ρv² + ρgh = const",
        "Bernoulli's equation",
        "Уравнение Бернулли",
      ),
    ]),
    topic("circuits-magnetism", "Circuits, Capacitors, and Induction", "Цепи, конденсаторы и индукция", [
      p(
        "Kirchhoff's laws conserve charge and energy in circuits; capacitors store charge Q = CV, inductors oppose current change. Faraday: changing magnetic flux induces EMF; Lorentz force acts on moving charges.",
        "Законы Кирхгофа сохраняют заряд и энергию в цепях; конденсаторы хранят заряд Q = CV, индуктивности противятся изменению тока. Фарадей: изменение магнитного потока индуцирует ЭДС; сила Лоренца действует на движущиеся заряды.",
      ),
      formula(
        "Q = CV, \\qquad \\mathcal{E} = -\\frac{d\\Phi_B}{dt}, \\qquad \\mathbf{F} = q(\\mathbf{E} + \\mathbf{v}\\times\\mathbf{B})",
        "Q = CV;   ЭДС = −dΦ/dt;   F = q(E + v × B)",
      ),
    ]),
    topic("nuclear-modern", "Modern and Nuclear Physics", "Современная и ядерная физика", [
      p(
        "The photoelectric effect proved light quanta; Bohr quantized atomic orbits. Radioactive decay is exponential with half-life; fission and fusion release binding energy per E = mc².",
        "Фотоэффект доказал кванты света; Бор квантовал атомные орбиты. Радиоактивный распад экспоненциален с периодом полураспада; деление и синтез высвобождают энергию связи по E = mc².",
      ),
      formula(
        "N(t) = N_0\\,2^{-t/t_{1/2}}, \\qquad E = hf \\text{ (photon)}",
        "N(t) = N₀·2^(−t/t½);   E = hf (фотон)",
      ),
    ]),
  ],
  problems: [
    prob(
      "f1", "easy",
      "A car speeds up from 0 to 20 m/s in 5 s. Find its acceleration.",
      "Автомобиль разгоняется с 0 до 20 м/с за 5 с. Найдите ускорение.",
      "a = 4 m/s²",
      "a = 4 м/с²",
      "a = Δv/Δt = (20 − 0)/5 = 4 m/s².",
      "a = Δv/Δt = (20 − 0)/5 = 4 м/с².",
      {
        choices: [
          ch("a = 4 м/с²", true, "Верно: a = Δv/Δt = 20/5 = 4 м/с²."),
          ch("a = 100 м/с²", false, "Это 20·5 — умножение вместо деления: ускорение есть изменение скорости, делённое на время."),
          ch("a = 0,25 м/с²", false, "Перевёрнутое отношение: получилось 5/20, а нужно Δv/Δt = 20/5."),
          ch("a = 20 м/с²", false, "Это конечная скорость, а не ускорение; раздели изменение скорости на время."),
        ],
        hints: [
          "Ускорение — изменение скорости за единицу времени: a = Δv/Δt.",
          "Δv = 20 − 0 = 20 м/с, Δt = 5 с.",
          "a = 20/5 = 4 м/с².",
        ],
      },
    ),
    prob(
      "f2", "easy",
      "What net force accelerates a 10 kg mass at 2 m/s²?",
      "Какая равнодействующая сила сообщает массе 10 кг ускорение 2 м/с²?",
      "F = 20 N",
      "F = 20 Н",
      "Newton's second law: F = ma = 10·2 = 20 N.",
      "Второй закон Ньютона: F = ma = 10·2 = 20 Н.",
      {
        choices: [
          ch("F = 20 Н", true, "Верно: F = ma = 10·2 = 20 Н."),
          ch("F = 5 Н", false, "Это m/a = 10/2; второй закон Ньютона — умножение: F = ma."),
          ch("F = 12 Н", false, "Это 10 + 2 — сложение вместо умножения; F = ma."),
          ch("F = 200 Н", false, "Ошибка в порядке: 10·2 = 20, а не 200."),
        ],
        hints: [
          "Второй закон Ньютона: F = ma.",
          "Подставь m = 10 кг и a = 2 м/с².",
          "F = 10·2 = 20 Н.",
        ],
      },
    ),
    prob(
      "f3", "medium",
      "Find the kinetic energy of a 2 kg object moving at 3 m/s.",
      "Найдите кинетическую энергию тела массой 2 кг, движущегося со скоростью 3 м/с.",
      "E = 9 J",
      "E = 9 Дж",
      "Eₖ = ½mv² = ½·2·9 = 9 J.",
      "Eₖ = ½mv² = ½·2·9 = 9 Дж.",
      {
        choices: [
          ch("E = 9 Дж", true, "Верно: Eₖ = ½mv² = ½·2·3² = 9 Дж."),
          ch("E = 18 Дж", false, "Забыт множитель ½: mv² = 18, а кинетическая энергия — ½mv²."),
          ch("E = 6 Дж", false, "Скорость умножена на 2 вместо возведения в квадрат: ½·2·(3·2) = 6; нужно 3² = 9."),
          ch("E = 3 Дж", false, "Это ½mv без квадрата скорости; формула Eₖ = ½mv²."),
        ],
        hints: [
          "Кинетическая энергия: Eₖ = ½mv².",
          "Сначала возведи скорость в квадрат: 3² = 9.",
          "Eₖ = ½·2·9 = 9 Дж.",
        ],
      },
    ),
    prob(
      "f4", "medium",
      "A 4 Ω resistor is connected to a 12 V source. Find the current and the power dissipated.",
      "Резистор 4 Ом подключён к источнику 12 В. Найдите ток и выделяемую мощность.",
      "I = 3 A, P = 36 W",
      "I = 3 А, P = 36 Вт",
      "Ohm's law: I = V/R = 12/4 = 3 A. Power: P = IV = 3·12 = 36 W.",
      "Закон Ома: I = V/R = 12/4 = 3 А. Мощность: P = IV = 3·12 = 36 Вт.",
      {
        choices: [
          ch("I = 3 А, P = 36 Вт", true, "Верно: I = V/R = 12/4 = 3 А; P = IV = 3·12 = 36 Вт."),
          ch("I = 48 А, P = 576 Вт", false, "Ток найден как V·R = 48; закон Ома: I = V/R = 12/4 = 3 А."),
          ch("I = 3 А, P = 12 Вт", false, "Ток верный, но мощность — это IV = 3·12 = 36 Вт, а не просто напряжение."),
          ch("I = 0,33 А, P = 4 Вт", false, "Отношение перевёрнуто: получилось R/V = 4/12; нужно I = V/R = 3 А."),
        ],
        hints: [
          "Закон Ома: I = V/R.",
          "I = 12/4 = 3 А.",
          "Мощность P = IV = 3·12 = 36 Вт (или P = V²/R = 144/4 = 36 Вт).",
        ],
      },
    ),
    prob(
      "f5", "hard",
      "A stone is dropped from 45 m. Taking g = 10 m/s², find the fall time and the impact speed.",
      "Камень падает с высоты 45 м. Принимая g = 10 м/с², найдите время падения и скорость при ударе.",
      "t = 3 s, v = 30 m/s",
      "t = 3 с, v = 30 м/с",
      "h = ½gt² ⇒ 45 = 5t² ⇒ t = 3 s. Then v = gt = 10·3 = 30 m/s. Check via energy: v = √(2gh) = √900 = 30 m/s.",
      "h = ½gt² ⇒ 45 = 5t² ⇒ t = 3 с. Тогда v = gt = 10·3 = 30 м/с. Проверка по энергии: v = √(2gh) = √900 = 30 м/с.",
      {
        choices: [
          ch("t = 3 с, v = 30 м/с", true, "Верно: 45 = 5t² ⇒ t = 3 с; v = gt = 30 м/с."),
          ch("t = 9 с, v = 90 м/с", false, "Забыт множитель ½: решено 45 = 10t² вместо 45 = 5t²."),
          ch("t = 3 с, v = 45 м/с", false, "Время верное, но скорость — это gt = 10·3 = 30 м/с, а не высота 45."),
          ch("t = 4,5 с, v = 45 м/с", false, "Это h/g = 45/10; время находится из h = ½gt²: t = √(2h/g) = 3 с."),
        ],
        hints: [
          "Свободное падение из покоя: h = ½gt².",
          "45 = ½·10·t² = 5t², откуда t² = 9 и t = 3 с.",
          "Скорость при ударе v = gt = 10·3 = 30 м/с; проверка: v = √(2gh) = √900 = 30 м/с.",
        ],
      },
    ),
    prob(
      "f6", "medium",
      "One mole of ideal gas is at 300 K. Find PV (R = 8.31 J/(mol·K)).",
      "Один моль идеального газа при 300 K. Найдите PV (R = 8,31 Дж/(моль·К)).",
      "≈ 2493 J",
      "≈ 2493 Дж",
      "PV = nRT = 1·8.31·300 = 2493 J.",
      "PV = nRT = 1·8,31·300 = 2493 Дж.",
      {
        choices: [
          ch("≈ 2493 Дж", true, "Верно: PV = nRT = 1·8,31·300 = 2493 Дж."),
          ch("≈ 249,3 Дж", false, "Ошибка в порядке: 8,31·300 = 2493, а не 249,3."),
          ch("≈ 300 Дж", false, "Умножена только температура; нужно PV = nRT = 1·8,31·300."),
          ch("≈ 831 Дж", false, "Это R·100 — температура подставлена как 100 K вместо 300 K."),
        ],
        hints: [
          "Уравнение идеального газа: PV = nRT.",
          "Подставь n = 1 моль, R = 8,31 Дж/(моль·К), T = 300 K.",
          "PV = 8,31·300 = 2493 Дж.",
        ],
      },
    ),
    prob(
      "f7", "hard",
      "How much energy is equivalent to 1 gram of mass? (c = 3×10⁸ m/s)",
      "Какая энергия эквивалентна 1 грамму массы? (c = 3×10⁸ м/с)",
      "9×10¹³ J",
      "9×10¹³ Дж",
      "E = mc² = 0.001·(3×10⁸)² = 0.001·9×10¹⁶ = 9×10¹³ J — about 21 kilotons of TNT.",
      "E = mc² = 0,001·(3×10⁸)² = 0,001·9×10¹⁶ = 9×10¹³ Дж — около 21 килотонны в тротиловом эквиваленте.",
      {
        choices: [
          ch("9×10¹³ Дж", true, "Верно: E = mc² = 0,001·(3×10⁸)² = 9×10¹³ Дж."),
          ch("9×10¹⁶ Дж", false, "Масса не переведена в килограммы: 1 г = 0,001 кг, а не 1 кг."),
          ch("3×10⁵ Дж", false, "Скорость света не возведена в квадрат: получилось mc = 0,001·3×10⁸."),
          ch("9×10¹⁰ Дж", false, "Ошибка в порядке: (3×10⁸)² = 9×10¹⁶, умножение на 0,001 даёт 9×10¹³."),
        ],
        hints: [
          "Эквивалентность массы и энергии: E = mc².",
          "Переведи массу в килограммы: 1 г = 0,001 кг; c² = (3×10⁸)² = 9×10¹⁶.",
          "E = 0,001·9×10¹⁶ = 9×10¹³ Дж.",
        ],
      },
    ),
  ],
};
