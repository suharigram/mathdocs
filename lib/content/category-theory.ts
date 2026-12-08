import type { Section } from "../types";
import { ch, formula, note, p, prob, topic } from "./helpers";

export const categoryTheory: Section = {
  slug: "category-theory",
  title: { en: "Category Theory", ru: "Теория категорий" },
  tagline: {
    en: "The mathematics of structure-preserving maps",
    ru: "Математика сохраняющих структуру отображений",
  },
  description: {
    en: "Category theory studies mathematical structures through the maps between them: categories, functors, natural transformations, and universal properties. It unifies algebra, topology, logic, and computer science.",
    ru: "Теория категорий изучает математические структуры через отображения между ними: категории, функторы, естественные преобразования и универсальные свойства. Она объединяет алгебру, топологию, логику и информатику.",
  },
  topics: [
    topic("categories", "Categories and Morphisms", "Категории и морфизмы", [
      p(
        "A category has objects and arrows (morphisms) with associative composition and identities. Examples: Set (sets and functions), Grp (groups and homomorphisms), Top (spaces and continuous maps).",
        "Категория имеет объекты и стрелки (морфизмы) с ассоциативной композицией и тождественными. Примеры: Set (множества и функции), Grp (группы и гомоморфизмы), Top (пространства и непрерывные отображения).",
      ),
      formula(
        "f: A \\to B,\\ g: B \\to C \\;\\Rightarrow\\; g \\circ f: A \\to C",
        "f: A → B, g: B → C  ⇒  g∘f: A → C",
      ),
    ]),
    topic("functors", "Functors", "Функторы", [
      p(
        "A functor maps objects to objects and arrows to arrows, preserving composition and identities. Forgetful functors drop structure (Grp → Set); the fundamental group is a functor Top → Grp.",
        "Функтор отображает объекты в объекты и стрелки в стрелки, сохраняя композицию и тождественные. Забывающие функторы сбрасывают структуру (Grp → Set); фундаментальная группа — функтор Top → Grp.",
      ),
      formula(
        "F(g \\circ f) = F(g) \\circ F(f), \\qquad F(\\mathrm{id}_A) = \\mathrm{id}_{F(A)}",
        "F(g∘f) = F(g)∘F(f);   F(id_A) = id_F(A)",
      ),
    ]),
    topic("natural", "Natural Transformations", "Естественные преобразования", [
      p(
        "A natural transformation is a family of arrows between two functors that commutes with every morphism — a “morphism of functors”. Categories, functors, and natural transformations form a 2-category.",
        "Естественное преобразование — семейство стрелок между двумя функторами, коммутирующее с каждым морфизмом, — «морфизм функторов». Категории, функторы и естественные преобразования образуют 2-категорию.",
      ),
      formula(
        "\\eta_B \\circ F(f) = G(f) \\circ \\eta_A",
        "η_B ∘ F(f) = G(f) ∘ η_A",
        "Naturality square",
        "Квадрат естественности",
      ),
    ]),
    topic("universal", "Universal Properties and Yoneda", "Универсальные свойства и лемма Йонеды", [
      p(
        "Products, coproducts, limits, and colimits are defined by universal mapping properties, unique up to unique isomorphism. The Yoneda lemma: an object is completely determined by the arrows into it from all objects.",
        "Произведения, копроизведения, пределы и копределы определяются универсальными свойствами отображений, единственны с точностью до единственного изоморфизма. Лемма Йонеды: объект полностью определяется стрелками в него из всех объектов.",
      ),
      formula(
        "\\mathrm{Nat}(\\mathrm{Hom}(A, -), F) \\cong F(A)",
        "Nat(Hom(A, −), F) ≅ F(A)",
        "Yoneda lemma",
        "Лемма Йонеды",
      ),
      note(
        "“Ask not what an object is, but how it maps” — universal properties replace element-wise definitions across mathematics.",
        "«Спрашивай не что есть объект, а как он отображается» — универсальные свойства заменяют поэлементные определения по всей математике.",
      ),
    ]),
    topic("limits-colimits", "Limits and Colimits", "Пределы и копределы", [
      p(
        "Limits (products, equalizers, pullbacks) generalize 'best cones into a diagram'; colimits (coproducts, coequalizers, pushouts) glue diagrams together. Many constructions across mathematics are limits in disguise.",
        "Пределы (произведения, уравнители, расслоённые произведения) обобщают «наилучшие конусы в диаграмму»; копределы (копроизведения, коуравнители, копроизведения склейки) склеивают диаграммы. Многие конструкции по всей математике — замаскированные пределы.",
      ),
      note(
        "In Set: limit = subset of a product satisfying equations; colimit = disjoint union modulo identifications.",
        "В Set: предел = подмножество произведения, удовлетворяющее уравнениям; копредел = дизъюнктное объединение по отождествлениям.",
      ),
    ]),
    topic("adjunctions", "Adjunctions", "Сопряжения", [
      p(
        "F ⊣ G means maps F(A) → B correspond naturally to maps A → G(B). Free/forgetful pairs, products/exponentials, and quantifiers are adjunctions — 'the most important concept in category theory'.",
        "F ⊣ G означает, что отображения F(A) → B естественно соответствуют отображениям A → G(B). Пары свободный/забывающий, произведение/экспонента и кванторы — сопряжения: «важнейшее понятие теории категорий».",
      ),
      formula(
        "\\mathrm{Hom}(F A, B) \\cong \\mathrm{Hom}(A, G B)",
        "Hom(FA, B) ≅ Hom(A, GB)",
      ),
    ]),
    topic("monads", "Monads", "Монады", [
      p(
        "A monad is an endofunctor with unit and multiplication obeying coherence laws — abstractly, a monoid in the category of endofunctors. In programming, monads structure effects: maybe, list, state, IO.",
        "Монада — эндофунктор с единицей и умножением, подчинёнными законам когерентности, — абстрактно моноид в категории эндофункторов. В программировании монады структурируют эффекты: maybe, список, состояние, IO.",
      ),
      formula(
        "(T, \\eta: \\mathrm{Id} \\to T, \\mu: T^2 \\to T)",
        "(T, η: Id → T, μ: T² → T)",
      ),
    ]),
    topic("homological", "Homological Algebra", "Гомологическая алгебра", [
      p(
        "Chain complexes and exact sequences measure failure of exactness; derived functors Ext and Tor repair it. Homology and cohomology theories across mathematics are instances of this machinery.",
        "Цепные комплексы и точные последовательности измеряют отказ точности; производные функторы Ext и Tor чинят его. Теории гомологий и когомологий по всей математике — экземпляры этой машинерии.",
      ),
      formula(
        "H_n = \\ker d_n / \\mathrm{im}\\, d_{n+1}",
        "Hₙ = ker dₙ / im dₙ₊₁",
        "Homology of a chain complex",
        "Гомологии цепного комплекса",
      ),
    ]),
  ],
  problems: [
    prob(
      "ct1", "easy",
      "What are the morphisms in the category Set?",
      "Каковы морфизмы в категории Set?",
      "Functions between sets",
      "Функции между множествами",
      "Objects are sets; arrows are ordinary functions, composed as usual.",
      "Объекты — множества; стрелки — обычные функции с обычной композицией.",
      {
        choices: [
          ch("Функции между множествами", true, "Верно: в Set стрелки — обычные функции с обычной композицией."),
          ch("Биекции между множествами", false, "Биекции — лишь часть функций; в Set стрелками являются все функции, не только обратимые."),
          ch("Отношения между множествами", false, "Отношения — это морфизмы категории Rel, а не Set."),
          ch("Подмножества множеств", false, "Подмножества — объекты другой конструкции; стрелки в Set — функции."),
        ],
        hints: [
          "Вспомни, что такое категория Set: её объекты — множества.",
          "Морфизмы — это отображения между объектами, сохраняющие структуру; для множеств структура тривиальна.",
          "Между множествами естественные отображения — это обычные функции.",
        ],
      },
    ),
    prob(
      "ct2", "easy",
      "What is an isomorphism in Grp?",
      "Что такое изоморфизм в Grp?",
      "A bijective homomorphism",
      "Биективный гомоморфизм",
      "An arrow with a two-sided inverse that is also a homomorphism; equivalently, a bijective homomorphism.",
      "Стрелка с двусторонним обратным, также являющимся гомоморфизмом; эквивалентно — биективный гомоморфизм.",
      {
        choices: [
          ch("Биективный гомоморфизм", true, "Верно: изоморфизм в Grp — биективный гомоморфизм (обратный тоже гомоморфизм)."),
          ch("Любая биекция между группами", false, "Биекция без сохранения операции — не изоморфизм групп; нужно ещё быть гомоморфизмом."),
          ch("Инъективный гомоморфизм", false, "Инъективность даёт вложение, но не сюръективность — образ может быть собственной подгруппой."),
          ch("Сюръективный гомоморфизм", false, "Сюръективность без инъективности допускает нетривиальное ядро — это не изоморфизм."),
        ],
        hints: [
          "Изоморфизм в категории — стрелка с двусторонним обратным.",
          "В Grp стрелки — гомоморфизмы; обратный тоже должен быть гомоморфизмом.",
          "Гомоморфизм обратим тогда и только тогда, когда он биективен.",
        ],
      },
    ),
    prob(
      "ct3", "medium",
      "What construction is the categorical product in Set?",
      "Какая конструкция является категориальным произведением в Set?",
      "The Cartesian product with projections",
      "Декартово произведение с проекциями",
      "A × B with π₁, π₂ satisfies the universal property: maps into A × B correspond to pairs of maps into A and B.",
      "A × B с π₁, π₂ удовлетворяет универсальному свойству: отображения в A × B соответствуют парам отображений в A и B.",
      {
        choices: [
          ch("Декартово произведение с проекциями", true, "Верно: A × B с проекциями π₁, π₂ удовлетворяет универсальному свойству произведения."),
          ch("Дизъюнктное объединение с инъекциями", false, "Это копроизведение в Set, а не произведение."),
          ch("Множество функций из A в B", false, "Это экспонента B^A, связанная с произведением через сопряжение, но не само произведение."),
          ch("Пересечение множеств", false, "Пересечение — предел другой диаграммы; произведение — декартово произведение."),
        ],
        hints: [
          "Произведение определяется универсальным свойством: отображения в него соответствуют парам отображений в факторы.",
          "В Set нужно множество, элементы которого — пары (a, b), с проекциями на компоненты.",
          "Это декартово произведение A × B с проекциями π₁ и π₂.",
        ],
      },
    ),
    prob(
      "ct4", "medium",
      "What does the forgetful functor Grp → Set forget?",
      "Что забывает забывающий функтор Grp → Set?",
      "The group operation (keeps the underlying set)",
      "Групповую операцию (оставляет носитель)",
      "It sends each group to its underlying set and each homomorphism to the same function.",
      "Он отправляет каждую группу в её носитель, а каждый гомоморфизм — в ту же функцию.",
      {
        choices: [
          ch("Групповую операцию (оставляет носитель)", true, "Верно: функтор забывает операцию, оставляя лишь носитель множества."),
          ch("Носитель (оставляет групповую операцию)", false, "Наоборот: операция сбрасывается, а носитель сохраняется."),
          ch("Ничего: Grp и Set — одна и та же категория", false, "Grp несёт дополнительную структуру (операцию); функтор её забывает, это не тождество."),
          ch("Только коммутативность групп", false, "Забывается вся групповая структура, а не одно свойство вроде коммутативности."),
        ],
        hints: [
          "Забывающий функтор сбрасывает часть структуры объекта.",
          "Группа — это носитель плюс операция; в Set остаётся только носитель.",
          "Значит, функтор забывает групповую операцию, сохраняя множество.",
        ],
      },
    ),
    prob(
      "ct5", "hard",
      "By the Yoneda lemma, what determines an object A up to isomorphism?",
      "Что по лемме Йонеды определяет объект A с точностью до изоморфизма?",
      "The functor Hom(A, −) — all arrows into A",
      "Функтор Hom(A, −) — все стрелки в A",
      "Natural transformations Hom(A,−) → F correspond to elements of F(A); taking F = Hom(B,−) shows A ≅ B iff their hom-functors are naturally isomorphic.",
      "Естественные преобразования Hom(A,−) → F соответствуют элементам F(A); при F = Hom(B,−) получаем A ≅ B тогда и только тогда, когда их hom-функторы естественно изоморфны.",
      {
        choices: [
          ch("Функтор Hom(A, −) — все стрелки в A", true, "Верно: объект определяется hom-функтором Hom(A, −), то есть всеми стрелками в него."),
          ch("Множество элементов A", false, "В произвольной категории у объекта может не быть «элементов»; Йонеда работает через стрелки, а не элементы."),
          ch("Группа автоморфизмов A", false, "Автоморфизмы не различают объекты: неизоморфные объекты могут иметь одинаковые группы автоморфизмов."),
          ch("Количество объектов категории", false, "Это глобальная характеристика категории, никак не определяющая конкретный объект A."),
        ],
        hints: [
          "Лемма Йонеды связывает объект с функтором Hom(A, −).",
          "Естественные преобразования Hom(A, −) → F соответствуют элементам F(A).",
          "Взяв F = Hom(B, −), получаем: A ≅ B ⇔ их hom-функторы естественно изоморфны.",
        ],
      },
    ),
  ],
};
