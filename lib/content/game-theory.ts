import type { Section } from "../types";
import { ch, formula, list, note, p, prob, topic } from "./helpers";

export const gameTheory: Section = {
  slug: "game-theory",
  title: { en: "Game Theory", ru: "Теория игр" },
  tagline: {
    en: "Strategic interaction and equilibrium",
    ru: "Стратегическое взаимодействие и равновесие",
  },
  description: {
    en: "Game theory models decisions where outcomes depend on everyone's choices. Nash equilibrium captures mutual best responses; zero-sum games have minimax values; classic dilemmas explain cooperation, competition, and conflict.",
    ru: "Теория игр моделирует решения, исход которых зависит от выбора всех участников. Равновесие Нэша фиксирует взаимные наилучшие ответы; игры с нулевой суммой имеют минимаксные значения; классические дилеммы объясняют кооперацию, конкуренцию и конфликт.",
  },
  topics: [
    topic("nash", "Normal-Form Games and Nash Equilibrium", "Игры в нормальной форме и равновесие Нэша", [
      p(
        "A game lists players, strategies, and payoffs. A Nash equilibrium is a profile where no player gains by deviating alone. Nash's theorem: every finite game has an equilibrium in mixed strategies.",
        "Игра задаёт игроков, стратегии и выигрыши. Равновесие Нэша — профиль, в котором никто не выигрывает от одиночного отклонения. Теорема Нэша: в каждой конечной игре есть равновесие в смешанных стратегиях.",
      ),
      formula(
        "u_i(s_i^*, s_{-i}^*) \\ge u_i(s_i, s_{-i}^*) \\quad \\forall s_i,\\ \\forall i",
        "uᵢ(sᵢ*, s₋ᵢ*) ≥ uᵢ(sᵢ, s₋ᵢ*) для всех sᵢ и всех i",
      ),
    ]),
    topic("zero-sum", "Zero-Sum Games and Minimax", "Игры с нулевой суммой и минимакс", [
      p(
        "One player's gain is the other's loss. von Neumann's minimax theorem: with mixed strategies, max-min equals min-max — the game has a value.",
        "Выигрыш одного — проигрыш другого. Теорема Неймана о минимаксе: в смешанных стратегиях максимин равен минимаксу — у игры есть значение.",
      ),
      formula(
        "\\max_x \\min_y\\ x^T A y = \\min_y \\max_x\\ x^T A y",
        "max min xᵀAy = min max xᵀAy",
        "Minimax theorem",
        "Теорема о минимаксе",
      ),
    ]),
    topic("classics", "Classic Games", "Классические игры", [
      p(
        "Prisoner's dilemma: defection is dominant, yet mutual cooperation pays more — the tension between individual and collective rationality. Coordination games have multiple equilibria; chicken rewards brinkmanship.",
        "Дилемма заключённого: предательство доминирует, но взаимная кооперация выгоднее — напряжение между индивидуальной и коллективной рациональностью. Игры координации имеют несколько равновесий; «цыплёнок» поощряет балансирование на грани.",
      ),
      list(
        ["Prisoner's dilemma: (defect, defect) is the unique Nash", "Дилемма заключённого: (предать, предать) — единственное равновесие Нэша"],
        ["Matching pennies: no pure equilibrium, mix 50/50", "Орлянка: нет чистого равновесия, смешивать 50/50"],
        ["Stag hunt: cooperation vs safety", "Охота на оленя: кооперация против безопасности"],
      ),
    ]),
    topic("sequential", "Sequential and Evolutionary Games", "Последовательные и эволюционные игры", [
      p(
        "In sequential games, backward induction finds subgame-perfect equilibria. Evolutionary game theory replaces rationality with replication: evolutionarily stable strategies resist invasion by mutants.",
        "В последовательных играх обратная индукция находит совершенные в подыграх равновесия. Эволюционная теория игр заменяет рациональность размножением: эволюционно устойчивые стратегии отражают вторжение мутантов.",
      ),
      note(
        "Repeated interaction changes everything: the folk theorem sustains cooperation in the repeated prisoner's dilemma.",
        "Повторное взаимодействие меняет всё: «народная теорема» поддерживает кооперацию в повторяющейся дилемме заключённого.",
      ),
    ]),
    topic("extensive-form", "Extensive Form and Game Trees", "Развёрнутая форма и деревья игр", [
      p(
        "Sequential games are trees with information sets. Backward induction solves perfect-information games; subgame perfection refines Nash for dynamic settings (Selten).",
        "Последовательные игры — деревья с информационными множествами. Обратная индукция решает игры с совершенной информацией; совершенство в подыграх уточняет Нэша для динамических ситуаций (Зельтен).",
      ),
      note(
        "Zermelo's theorem: chess (finite, perfect information) is determined — win, lose, or draw with best play.",
        "Теорема Цермело: шахматы (конечные, совершенная информация) детерминированы — выигрыш, проигрыш или ничья при лучшей игре.",
      ),
    ]),
    topic("bayesian-games", "Bayesian Games and Information", "Байесовы игры и информация", [
      p(
        "Players have private types drawn from a common prior; Bayesian Nash equilibrium maximizes expected payoff over types. Signaling and screening models study how information is revealed or extracted.",
        "Игроки имеют частные типы из общего априора; байесово равновесие Нэша максимизирует ожидаемый выигрыш по типам. Модели сигнализации и скрининга изучают, как информация раскрывается или извлекается.",
      ),
      note(
        "Spence's job-market signaling: education can separate types even when it teaches nothing.",
        "Сигнализация Спенса на рынке труда: образование может разделять типы, даже ничему не уча.",
      ),
    ]),
    topic("mechanism-design", "Mechanism Design and Auctions", "Дизайн механизмов и аукционы", [
      p(
        "Mechanism design is reverse game theory: choose rules so selfish play yields a desired outcome. Vickrey (second-price) auctions make truthful bidding dominant; revenue equivalence links standard auction formats.",
        "Дизайн механизмов — обратная теория игр: выбрать правила так, чтобы эгоистичная игра давала нужный исход. Аукционы Викри (вторая цена) делают правдивые ставки доминирующими; эквивалентность выручки связывает стандартные форматы.",
      ),
      formula(
        "\\text{Vickrey: winner pays the second-highest bid}",
        "Викри: победитель платит вторую по величине ставку",
      ),
    ]),
    topic("cooperative", "Cooperative Games and the Shapley Value", "Кооперативные игры и значение Шепли", [
      p(
        "Coalitional games assign value to groups. The core contains stable allocations; the Shapley value splits gains by average marginal contribution — fairness axioms pin it down uniquely.",
        "Коалиционные игры приписывают ценность группам. Ядро содержит устойчивые распределения; значение Шепли делит выигрыш по среднему предельному вкладу — аксиомы справедливости фиксируют его единственно.",
      ),
      formula(
        "\\phi_i = \\sum_{S \\subseteq N \\setminus i}\\frac{|S|!(n-|S|-1)!}{n!}\\big(v(S \\cup i) - v(S)\\big)",
        "φᵢ = Σ |S|!(n − |S| − 1)!/n! · (v(S ∪ i) − v(S))",
        "Shapley value",
        "Значение Шепли",
      ),
    ]),
  ],
  problems: [
    prob(
      "gt1", "easy",
      "In the one-shot prisoner's dilemma, what is each player's dominant strategy?",
      "В одноразовой дилемме заключённого какова доминирующая стратегия каждого игрока?",
      "Defect",
      "Предать",
      "Defecting pays more regardless of the opponent's choice, so it strictly dominates cooperation.",
      "Предательство выгоднее независимо от выбора противника, поэтому строго доминирует кооперацию.",
      {
        choices: [
          ch("Предать", true, "Верно: предательство выгоднее при любом выборе противника — строго доминирует."),
          ch("Сотрудничать", false, "Взаимная кооперация выгоднее взаимного предательства, но индивидуально предать выгоднее при любом ответе противника."),
          ch("Зависит от выбора противника", false, "В дилемме заключённого предательство строго доминирует: оно лучше при любом выборе противника."),
          ch("Доминирующей стратегии нет", false, "Она есть: предать всегда даёт больший индивидуальный выигрыш, чем сотрудничать."),
        ],
        hints: [
          "Доминирующая стратегия даёт больший выигрыш при любом выборе противника. Проверь оба случая.",
          "Если противник сотрудничает, тебе выгоднее предать; если противник предаёт — тоже выгоднее предать.",
          "Значит, предательство строго доминирует кооперацию у обоих игроков.",
        ],
      },
    ),
    prob(
      "gt2", "easy",
      "Does matching pennies have a pure-strategy Nash equilibrium?",
      "Есть ли у орлянки равновесие Нэша в чистых стратегиях?",
      "No",
      "Нет",
      "Whatever pair is chosen, one player wants to switch; only the 50/50 mixed profile is stable.",
      "Какую бы пару ни выбрали, один игрок хочет сменить выбор; устойчив только смешанный профиль 50/50.",
      {
        choices: [
          ch("Нет", true, "Верно: в любой чистой паре один игрок хочет сменить выбор; устойчив только смешанный профиль 50/50."),
          ch("Да, совпадающая пара (орёл, орёл)", false, "При совпадении игроку, которому нужно несовпадение, выгодно отклониться — это не равновесие."),
          ch("Да, несовпадающая пара (орёл, решка)", false, "При несовпадении игроку, которому нужно совпадение, выгодно сменить выбор."),
          ch("Да, все четыре профиля равновесны", false, "В каждом профиле ровно один игрок выигрывает от смены выбора; чистых равновесий нет."),
        ],
        hints: [
          "В орлянке один игрок хочет совпадения, другой — несовпадения. Проверь каждую из четырёх пар.",
          "В любой паре один из игроков может улучшить выигрыш, сменив свой выбор в одиночку.",
          "Значит, чистого равновесия нет; устойчиво только смешивание 50/50.",
        ],
      },
    ),
    prob(
      "gt3", "medium",
      "Coordination game: (A,A) pays (2,2), (B,B) pays (1,1), mismatches pay (0,0). Find all pure Nash equilibria.",
      "Игра координации: (A,A) даёт (2,2), (B,B) даёт (1,1), несовпадения дают (0,0). Найдите все чистые равновесия Нэша.",
      "(A,A) and (B,B)",
      "(A,A) и (B,B)",
      "At matching profiles, deviating alone drops the payoff to 0; at mismatches, either player gains by switching.",
      "В совпадающих профилях одиночное отклонение снижает выигрыш до 0; при несовпадении любой игрок выигрывает, сменив выбор.",
      {
        choices: [
          ch("(A,A) и (B,B)", true, "Верно: в совпадающих профилях одиночное отклонение снижает выигрыш до 0."),
          ch("Только (A,A)", false, "(B,B) тоже равновесие: отклонение даёт 0 вместо 1. Оно просто менее выгодно обоим."),
          ch("Только (B,B)", false, "(A,A) тоже равновесие и притом более выгодное: отклонение даёт 0 вместо 2."),
          ch("Все четыре профиля", false, "В несовпадающих профилях выигрыш 0, и любой игрок выигрывает, сменив выбор."),
        ],
        hints: [
          "Равновесие Нэша — профиль, где никто не выигрывает от одиночного отклонения.",
          "В (A,A) и (B,B) отклонение даёт 0 вместо 2 или 1 — отклоняться невыгодно.",
          "В несовпадениях выигрыш 0, а смена выбора даёт 1 или 2 — это не равновесия.",
        ],
      },
    ),
    prob(
      "gt4", "medium",
      "For the zero-sum matrix [[3, −1], [−2, 2]], does a pure saddle point exist?",
      "Для матрицы нулевой суммы [[3, −1], [−2, 2]] существует ли чистая седловая точка?",
      "No (maximin −1 ≠ minimax 2)",
      "Нет (максимин −1 ≠ минимакс 2)",
      "Row minima: −1, −2 → maximin −1. Column maxima: 3, 2 → minimax 2. They differ, so play must be mixed.",
      "Минимумы строк: −1, −2 → максимин −1. Максимумы столбцов: 3, 2 → минимакс 2. Они различны, значит игра смешанная.",
      {
        choices: [
          ch("Нет (максимин −1 ≠ минимакс 2)", true, "Верно: минимумы строк −1 и −2 дают максимин −1; максимумы столбцов 3 и 2 дают минимакс 2."),
          ch("Да, элемент 3 в левом верхнем углу", false, "3 — максимум столбца, но минимум первой строки равен −1; седловая точка должна быть минимумом строки и максимумом столбца одновременно."),
          ch("Да, элемент 2 в правом нижнем углу", false, "2 — максимум столбца, но минимум второй строки равен −2, а не 2."),
          ch("Нет (максимин −2 ≠ минимакс 3)", false, "Перепутаны минимумы и максимумы: максимин — максимум минимумов строк (−1), минимакс — минимум максимумов столбцов (2)."),
        ],
        hints: [
          "Седловая точка — элемент, одновременно минимум своей строки и максимум своего столбца.",
          "Минимумы строк: −1 и −2, их максимум (максимин) равен −1.",
          "Максимумы столбцов: 3 и 2, их минимум (минимакс) равен 2. Они не равны — седловой точки нет.",
        ],
      },
    ),
    prob(
      "gt5", "hard",
      "Find the mixed Nash equilibrium of matching pennies and the value of the game.",
      "Найдите смешанное равновесие Нэша орлянки и значение игры.",
      "Both mix 1/2–1/2; value 0",
      "Оба смешивают 1/2–1/2; значение 0",
      "Each player must make the opponent indifferent: p = 1/2. The game is symmetric zero-sum, so its value is 0.",
      "Каждый игрок должен сделать противника безразличным: p = 1/2. Игра симметрична с нулевой суммой, её значение 0.",
      {
        choices: [
          ch("Оба смешивают 1/2–1/2; значение 0", true, "Верно: каждый делает противника безразличным при p = 1/2; симметричная игра с нулевой суммой имеет значение 0."),
          ch("Оба смешивают 1/2–1/2; значение 1", false, "Смешивание верно, но игра симметрична с нулевой суммой: выигрыш одного равен проигрышу другого, значение 0."),
          ch("Один играет орла, другой решку; значение 0", false, "Любая чистая пара неустойчива: один игрок захочет отклониться. Нужно смешивание 50/50."),
          ch("Оба смешивают 2/3–1/3; значение 1/3", false, "При p ≠ 1/2 противнику выгодна одна из чистых стратегий — безразличия нет."),
        ],
        hints: [
          "В смешанном равновесии каждый игрок делает противника безразличным между его чистыми стратегиями.",
          "Пусть противник играет орла с вероятностью p. Приравняй ожидаемые выигрыши от орла и решки — получишь p = 1/2.",
          "Игра симметрична и с нулевой суммой, поэтому её значение 0.",
        ],
      },
    ),
  ],
};
