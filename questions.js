/**
 * Quizquake Question Bank
 * -----------------------
 * Contains all 15 categories and 225 multiple-choice questions (15 per category).
 *
 * Structure of each category:
 *   - id: unique slug
 *   - number: display index (1..15)
 *   - name: category title
 *   - description: short card summary
 *   - accent: palette token ('orange' | 'cyan' | 'lime' | 'coral' | 'amber')
 *   - icon: icon identifier rendered by the UI
 *   - questions: array of 15 question objects
 *
 * Structure of each question:
 *   - id: unique question identifier
 *   - difficulty: 'Beginner' | 'Intermediate'
 *   - question: prompt text (inline backticks render as <code> pills)
 *   - choices: array of exactly 4 strings
 *   - correctIndex: 0-based index of the accurate choice in `choices`
 *   - explanation: concise explanation shown after answering
 */
(function (globalScope) {
  'use strict';

  const QUIZQUAKE_CATEGORIES = [
    {
      id: 'cpp-programming',
      number: 1,
      name: 'C++ Programming',
      description: 'Pointers, memory, OOP, templates, and modern C++ semantics.',
      accent: 'cyan',
      icon: 'code',
      questions: [
        {
          id: 'cpp-01',
          difficulty: 'Beginner',
          question: 'What is the key behavioral difference between a pointer and a reference?',
          choices: [
            'A pointer can be reassigned and set to nullptr; a reference must be initialized and cannot be reseated.',
            'A pointer can only store integers; a reference can point to any class or primitive type.',
            'A reference occupies heap memory automatically; a pointer always lives on the stack.',
            'A reference can be set to nullptr at any time; a pointer must always bind to an existing object.'
          ],
          correctIndex: 0,
          explanation: 'In C++, a pointer is a variable storing a memory address that can be reassigned or set to nullptr, whereas a reference is an alias that must be initialized on creation and cannot be rebound.'
        },
        {
          id: 'cpp-02',
          difficulty: 'Intermediate',
          question: 'Why should a base class destructor be declared virtual?',
          choices: [
            'To allow derived classes to overload the destructor with extra parameters.',
            'To ensure the derived class destructor runs when deleting an object through a base class pointer.',
            'To prevent the compiler from allocating the base class on the heap.',
            'To automatically convert raw pointers into std::shared_ptr instances.'
          ],
          correctIndex: 1,
          explanation: 'Without a virtual destructor, deleting a derived object via a base class pointer only invokes the base destructor, causing undefined behavior and leaked derived resources.'
        },
        {
          id: 'cpp-03',
          difficulty: 'Intermediate',
          question: 'What does `const int* ptr` declare?',
          choices: [
            'A constant pointer whose address cannot change, pointing to a modifiable integer.',
            'A modifiable pointer pointing to a constant integer.',
            'An immutable pointer to an immutable integer that cannot be read twice.',
            'A reference to a compile-time constant integer literal.'
          ],
          correctIndex: 1,
          explanation: 'Reading right-to-left, `const int* ptr` is a pointer (`*`) to a `const int`—you can point `ptr` elsewhere, but you cannot modify the integer through `ptr`.'
        },
        {
          id: 'cpp-04',
          difficulty: 'Beginner',
          question: 'Which C++11 smart pointer enforces exclusive ownership?',
          choices: [
            '`std::shared_ptr`',
            '`std::weak_ptr`',
            '`std::unique_ptr`',
            '`std::auto_ref`'
          ],
          correctIndex: 2,
          explanation: '`std::unique_ptr` owns its managed object exclusively—it cannot be copied, only moved with `std::move`.'
        },
        {
          id: 'cpp-05',
          difficulty: 'Beginner',
          question: 'What happens if memory allocated with `new int[10]` is freed using `delete` instead of `delete[]`?',
          choices: [
            'The first element is freed and the remaining nine elements are zero-initialized.',
            'The compiler automatically converts `delete` into `delete[]` at link time.',
            'Undefined behavior.',
            'A standard `std::bad_alloc` exception is guaranteed to be thrown.'
          ],
          correctIndex: 2,
          explanation: 'Mismatched `new[]` and scalar `delete` violates C++ allocation pairing rules and results in undefined behavior.'
        },
        {
          id: 'cpp-06',
          difficulty: 'Intermediate',
          question: 'What is the average time complexity of lookup in `std::unordered_map` vs. `std::map`?',
          choices: [
            'O(1) for `std::unordered_map` on average and O(log n) for `std::map`.',
            'O(log n) for `std::unordered_map` on average and O(1) for `std::map`.',
            'O(n) for `std::unordered_map` on average and O(log n) for `std::map`.',
            'Both provide guaranteed O(1) lookup in every situation.'
          ],
          correctIndex: 0,
          explanation: '`std::unordered_map` uses a hash table for O(1) average lookup, whereas `std::map` uses a balanced binary search tree (typically red-black) with O(log n) lookup.'
        },
        {
          id: 'cpp-07',
          difficulty: 'Beginner',
          question: 'What does declaring a local variable `static` inside a function do?',
          choices: [
            'Deletes the variable automatically as soon as the function returns.',
            'Preserves its value across multiple calls to that function.',
            'Makes the variable globally visible across every source file in the project.',
            'Forces the variable to live in CPU registers instead of memory.'
          ],
          correctIndex: 1,
          explanation: 'A function-local `static` variable has static storage duration: it is initialized once and retains its value between function calls while keeping local scope.'
        },
        {
          id: 'cpp-08',
          difficulty: 'Beginner',
          question: 'In `std::vector`, how does `size()` differ from `capacity()`?',
          choices: [
            '`size()` is the maximum bytes allowed; `capacity()` is the number of bytes currently used.',
            '`size()` is the current number of elements; `capacity()` is the total allocated storage before reallocation is needed.',
            '`size()` counts only initialized elements; `capacity()` counts deleted elements.',
            'They always return the exact same integer value in modern C++.'
          ],
          correctIndex: 1,
          explanation: '`size()` reports how many elements are currently stored in the vector, while `capacity()` reports how many elements its allocated buffer can hold before reallocating.'
        },
        {
          id: 'cpp-09',
          difficulty: 'Intermediate',
          question: 'Which class members must be initialized in a constructor\'s member initializer list?',
          choices: [
            'Only static integer constants and public pointer fields.',
            'Reference members and const non-static data members.',
            'All private array members and virtual functions.',
            'Only floating-point members declared as `mutable`.'
          ],
          correctIndex: 1,
          explanation: 'Reference members and non-static `const` data members cannot be assigned inside the constructor body and must be initialized in the member initializer list.'
        },
        {
          id: 'cpp-10',
          difficulty: 'Intermediate',
          question: 'What does `const` at the end of `int getValue() const;` guarantee?',
          choices: [
            'The returned `int` cannot be stored in a non-const variable.',
            'The function will not modify non-mutable member variables of the object.',
            'The function can only be evaluated at compile time like `constexpr`.',
            'The object can never be destroyed after calling `getValue()`.'
          ],
          correctIndex: 1,
          explanation: 'A trailing `const` qualifier makes the implicit `this` pointer `const`, preventing modifications to non-`mutable` members and allowing calls on `const` objects.'
        },
        {
          id: 'cpp-11',
          difficulty: 'Intermediate',
          question: 'What does `std::move(x)` actually do?',
          choices: [
            'Immediately copies `x` into heap memory and zeroes the original bytes.',
            'Casts `x` to an rvalue reference to enable move semantics.',
            'Swaps the values of two objects without calling any constructor.',
            'Destroys `x` as soon as the statement finishes executing.'
          ],
          correctIndex: 1,
          explanation: 'By itself, `std::move` moves nothing—it unconditionally casts its argument to an rvalue reference so move constructors or move assignment operators can be chosen.'
        },
        {
          id: 'cpp-12',
          difficulty: 'Intermediate',
          question: 'What happens during stack unwinding when an exception is thrown?',
          choices: [
            'All heap allocations made with `new` are freed automatically.',
            'Destructors are called for local objects in exited scopes.',
            'The program jumps directly back to `main()` and skips all destructors.',
            'Global variables are reset to their default values.'
          ],
          correctIndex: 1,
          explanation: 'As control searches up the call stack for a matching `catch` handler, C++ exits each scope and invokes destructors for local automatic objects (making RAII safe).'
        },
        {
          id: 'cpp-13',
          difficulty: 'Beginner',
          question: 'What is the purpose of a `friend` function in a class?',
          choices: [
            'It automatically inherits all virtual methods of the class.',
            'It grants that function access to the class\'s private and protected members.',
            'It ensures the function runs in parallel on a separate thread.',
            'It forces the function to become a member method of every subclass.'
          ],
          correctIndex: 1,
          explanation: 'Declaring a non-member function as a `friend` allows it to read and modify private and protected members of that class.'
        },
        {
          id: 'cpp-14',
          difficulty: 'Intermediate',
          question: 'When is a C++ function template instantiated?',
          choices: [
            'At runtime, the first time a user enters input.',
            'At compile time, for each distinct set of template arguments used.',
            'Only after the operating system loads the compiled binary.',
            'Once per project, regardless of how many types are passed.'
          ],
          correctIndex: 1,
          explanation: 'Templates are blueprints evaluated during compilation; the compiler generates concrete function definitions for each unique set of template arguments instantiated.'
        },
        {
          id: 'cpp-15',
          difficulty: 'Intermediate',
          question: 'What does the Rule of Three state?',
          choices: [
            'Every class should have at most three constructors, three methods, and three fields.',
            'If a class defines a destructor, copy constructor, or copy assignment operator, it should define all three.',
            'Every inheritance hierarchy should never exceed three derived levels.',
            'Each C++ header file must include no more than three standard libraries.'
          ],
          correctIndex: 1,
          explanation: 'A class managing a raw resource that customizes one of destructor, copy constructor, or copy assignment almost always needs all three to handle copying and cleanup safely.'
        }
      ]
    },
    {
      id: 'human-psychology',
      number: 2,
      name: 'Human Psychology',
      description: 'Cognition, conditioning, memory systems, and social behavior.',
      accent: 'orange',
      icon: 'brain',
      questions: [
        {
          id: 'psy-01',
          difficulty: 'Beginner',
          question: 'What is cognitive dissonance?',
          choices: [
            'Mental discomfort from holding conflicting beliefs, attitudes, or behaviors.',
            'The inability to form new long-term memories after sleep deprivation.',
            'A sensory illusion where sounds appear louder in dark rooms.',
            'Automatic muscle tension experienced before public speaking.'
          ],
          correctIndex: 0,
          explanation: 'Proposed by Leon Festinger, cognitive dissonance occurs when two thoughts or actions clash, motivating people to adjust beliefs or rationalize behavior to reduce tension.'
        },
        {
          id: 'psy-02',
          difficulty: 'Beginner',
          question: 'Who proposed the Hierarchy of Needs?',
          choices: [
            'B. F. Skinner',
            'Abraham Maslow',
            'Jean Piaget',
            'Carl Rogers'
          ],
          correctIndex: 1,
          explanation: 'Psychologist Abraham Maslow introduced the Hierarchy of Needs in 1943, progressing from physiological needs up to esteem and self-actualization.'
        },
        {
          id: 'psy-03',
          difficulty: 'Beginner',
          question: 'What is classical conditioning?',
          choices: [
            'Learning by observing and imitating role models in social settings.',
            'Learning through association between a neutral stimulus and an unconditioned stimulus.',
            'Strengthening behavior exclusively with monetary bonuses.',
            'Reorganizing memories during deep REM sleep cycles.'
          ],
          correctIndex: 1,
          explanation: 'Made famous by Ivan Pavlov, classical conditioning pairs a neutral cue (like a bell) with a natural trigger (like food) until the cue alone evokes a conditioned response.'
        },
        {
          id: 'psy-04',
          difficulty: 'Beginner',
          question: 'What is the bystander effect?',
          choices: [
            'People perform simple tasks faster when an audience watches them.',
            'People may be less likely to help in an emergency when more witnesses are present.',
            'Witnesses always remember the exact same details of an event.',
            'Individuals copy the posture of strangers sitting beside them.'
          ],
          correctIndex: 1,
          explanation: 'Diffusion of responsibility and looking to others for social cues can make each witness less likely to intervene as crowd size grows.'
        },
        {
          id: 'psy-05',
          difficulty: 'Beginner',
          question: 'What is confirmation bias?',
          choices: [
            'Remembering the first and last items in a list better than the middle.',
            'The tendency to seek, interpret, and remember information that confirms existing beliefs.',
            'Giving up on a difficult task after repeated failures.',
            'Attributing good luck entirely to personal effort.'
          ],
          correctIndex: 1,
          explanation: 'Confirmation bias leads people to favor evidence that supports what they already think while overlooking or discounting contradicting evidence.'
        },
        {
          id: 'psy-06',
          difficulty: 'Beginner',
          question: 'What is the difference between intrinsic and extrinsic motivation?',
          choices: [
            'Intrinsic motivation comes from internal satisfaction; extrinsic motivation comes from external rewards or punishments.',
            'Intrinsic motivation applies only to children; extrinsic motivation applies only to adults.',
            'Intrinsic motivation relies on grades and trophies; extrinsic motivation relies on curiosity.',
            'There is no measurable difference; both terms describe financial incentives.'
          ],
          correctIndex: 0,
          explanation: 'Doing an activity because it feels rewarding or interesting in itself is intrinsic motivation; doing it for prizes, praise, or avoiding penalties is extrinsic.'
        },
        {
          id: 'psy-07',
          difficulty: 'Intermediate',
          question: 'What is the Halo Effect?',
          choices: [
            'Seeing bright rings around lights after staring at a screen.',
            'One positive trait influences a person\'s overall impression of someone.',
            'Overestimating how much other people notice your minor mistakes.',
            'Forgetting events that happened immediately before waking up.'
          ],
          correctIndex: 1,
          explanation: 'When someone excels in one noticeable quality (such as warmth or confidence), people often assume they also possess other unrelated positive qualities.'
        },
        {
          id: 'psy-08',
          difficulty: 'Beginner',
          question: 'What brain region is strongly associated with fear processing?',
          choices: [
            'The cerebellum',
            'The amygdala',
            'The occipital lobe',
            'The corpus callosum'
          ],
          correctIndex: 1,
          explanation: 'The amygdala, an almond-shaped structure in the limbic system, plays a central role in detecting threats and processing fear responses.'
        },
        {
          id: 'psy-09',
          difficulty: 'Intermediate',
          question: 'What is the Dunning–Kruger effect?',
          choices: [
            'Feeling mentally exhausted after making many small decisions.',
            'A cognitive bias in which people with low ability in a task may overestimate their competence.',
            'Remembering painful experiences as milder than they actually were.',
            'Mistaking a familiar voice for a close friend in a crowd.'
          ],
          correctIndex: 1,
          explanation: 'Lack of skill in a domain can also deprive a person of the metacognitive ability needed to accurately recognize their own errors.'
        },
        {
          id: 'psy-10',
          difficulty: 'Beginner',
          question: 'What is operant conditioning?',
          choices: [
            'Learning in which behavior is shaped by consequences such as rewards and punishments.',
            'Automatically blinking in response to a sudden puff of air.',
            'Memorizing vocabulary strictly through silent repetition.',
            'Experiencing a dream while partially awake.'
          ],
          correctIndex: 0,
          explanation: 'Pioneered by B. F. Skinner, operant conditioning increases behaviors followed by reinforcement and decreases behaviors followed by punishment.'
        },
        {
          id: 'psy-11',
          difficulty: 'Intermediate',
          question: 'What is the fundamental attribution error?',
          choices: [
            'Blaming traffic or bad weather whenever you arrive late yourself.',
            'Overemphasizing personality and underestimating situational factors when judging others\' behavior.',
            'Assuming random coin flips must balance out on the very next toss.',
            'Misreading emotional facial expressions in dim lighting.'
          ],
          correctIndex: 1,
          explanation: 'Observers often attribute someone else\'s mistake to a stable character flaw rather than considering hidden external circumstances.'
        },
        {
          id: 'psy-12',
          difficulty: 'Intermediate',
          question: 'What is working memory?',
          choices: [
            'Permanent archival storage of childhood events.',
            'A system that temporarily holds and manipulates information for complex tasks.',
            'Muscle memory used exclusively when riding a bicycle.',
            'Subconscious reflexes controlled solely by the spinal cord.'
          ],
          correctIndex: 1,
          explanation: 'Unlike passive short-term holding, working memory lets you actively keep and transform information—such as doing mental arithmetic.'
        },
        {
          id: 'psy-13',
          difficulty: 'Beginner',
          question: 'What is the placebo effect?',
          choices: [
            'Side effects caused by taking twice the prescribed dose of medicine.',
            'A change in a person\'s condition associated with belief in a treatment rather than its active ingredient.',
            'A laboratory mistake where control group samples are swapped.',
            'Complete immunity gained after recovering from an infection.'
          ],
          correctIndex: 1,
          explanation: 'Expectations, clinical context, and belief in receiving treatment can produce genuine changes in reported symptoms or measurable responses.'
        },
        {
          id: 'psy-14',
          difficulty: 'Intermediate',
          question: 'What is neuroplasticity?',
          choices: [
            'Surgical implants used to repair fractured bones.',
            'The brain\'s ability to reorganize by forming and changing neural connections.',
            'The rigid hardening of nerve pathways after age eighteen.',
            'A medical scan that measures blood sugar inside neurons.'
          ],
          correctIndex: 1,
          explanation: 'Neuroplasticity enables learning, skill acquisition, and adaptation after injury by strengthening, weakening, or rewiring synapses.'
        },
        {
          id: 'psy-15',
          difficulty: 'Intermediate',
          question: 'What is the Zeigarnik effect?',
          choices: [
            'Preferring items solely because you have seen them repeatedly.',
            'The tendency to remember incomplete or interrupted tasks better than completed ones.',
            'Forgetting someone\'s name seconds after being introduced.',
            'Feeling happier when given fewer choices on a menu.'
          ],
          correctIndex: 1,
          explanation: 'Bluma Zeigarnik observed that unfinished tasks maintain mental tension and stay accessible in memory until resolved.'
        }
      ]
    },
    {
      id: 'world-history',
      number: 3,
      name: 'World History',
      description: 'Empires, revolutions, treaties, and turning points across eras.',
      accent: 'amber',
      icon: 'globe',
      questions: [
        {
          id: 'his-01',
          difficulty: 'Beginner',
          question: 'In what year did the Western Roman Empire fall?',
          choices: [
            '117 CE',
            '476 CE',
            '800 CE',
            '1453 CE'
          ],
          correctIndex: 1,
          explanation: 'In 476 CE, the Germanic leader Odoacer deposed the last Western Roman emperor, Romulus Augustulus (though the Eastern Roman Empire continued until 1453).'
        },
        {
          id: 'his-02',
          difficulty: 'Beginner',
          question: 'Who developed the movable-type printing press in Europe around 1440?',
          choices: [
            'Galileo Galilei',
            'Johannes Gutenberg',
            'Leonardo da Vinci',
            'Martin Luther'
          ],
          correctIndex: 1,
          explanation: 'Johannes Gutenberg introduced mechanical movable metal type in Mainz, revolutionizing the spread of books and literacy across Europe.'
        },
        {
          id: 'his-03',
          difficulty: 'Beginner',
          question: 'What treaty formally ended World War I between Germany and the Allied Powers?',
          choices: [
            'The Treaty of Westphalia, signed in 1648.',
            'The Treaty of Versailles, signed in 1919.',
            'The Treaty of Utrecht, signed in 1713.',
            'The Potsdam Agreement, signed in 1945.'
          ],
          correctIndex: 1,
          explanation: 'Signed on June 28, 1919 at the Palace of Versailles near Paris, the treaty formally concluded the state of war between Germany and the Allied Powers.'
        },
        {
          id: 'his-04',
          difficulty: 'Beginner',
          question: 'Which civilization built Machu Picchu?',
          choices: [
            'The Maya civilization',
            'The Inca Empire',
            'The Aztec Empire',
            'The Olmec civilization'
          ],
          correctIndex: 1,
          explanation: 'Machu Picchu was constructed in the 15th century high in the Peruvian Andes by the Inca Empire.'
        },
        {
          id: 'his-05',
          difficulty: 'Beginner',
          question: 'In what year did the Berlin Wall fall?',
          choices: [
            '1975',
            '1989',
            '1991',
            '1995'
          ],
          correctIndex: 1,
          explanation: 'On November 9, 1989, East Berlin checkpoints opened and crowds dismantled the Berlin Wall, symbolizing the approaching end of the Cold War.'
        },
        {
          id: 'his-06',
          difficulty: 'Intermediate',
          question: 'Who was the first emperor of a unified China?',
          choices: [
            'Kublai Khan',
            'Qin Shi Huang',
            'Emperor Taizong',
            'Sun Yat-sen'
          ],
          correctIndex: 1,
          explanation: 'In 221 BCE, Ying Zheng united the Warring States and assumed the title Qin Shi Huang ("First Emperor of Qin").'
        },
        {
          id: 'his-07',
          difficulty: 'Beginner',
          question: 'What event helped trigger World War I in 1914?',
          choices: [
            'The sinking of the RMS Titanic.',
            'The assassination of Archduke Franz Ferdinand of Austria.',
            'The signing of the Magna Carta.',
            'The launch of the Marshall Plan.'
          ],
          correctIndex: 1,
          explanation: 'The June 28, 1914 assassination of Austro-Hungarian heir Archduke Franz Ferdinand in Sarajevo set off a cascade of alliance declarations across Europe.'
        },
        {
          id: 'his-08',
          difficulty: 'Intermediate',
          question: 'Which empire was ruled by Mansa Musa in the 14th century?',
          choices: [
            'The Ottoman Empire',
            'The Mali Empire',
            'The Songhai Empire',
            'The Aksumite Kingdom'
          ],
          correctIndex: 1,
          explanation: 'Mansa Musa ruled the wealthy West African Mali Empire (c. 1312–1337), centered along key gold and trans-Saharan trade routes including Timbuktu.'
        },
        {
          id: 'his-09',
          difficulty: 'Beginner',
          question: 'In what year did India gain independence from British rule?',
          choices: [
            '1935',
            '1947',
            '1952',
            '1960'
          ],
          correctIndex: 1,
          explanation: 'India gained independence on August 15, 1947, following a long independence movement and the Indian Independence Act.'
        },
        {
          id: 'his-10',
          difficulty: 'Beginner',
          question: 'What trade network connected East Asia with the Mediterranean world?',
          choices: [
            'The Hanseatic League',
            'The Silk Road',
            'The Amber Canal',
            'The Spice Strait'
          ],
          correctIndex: 1,
          explanation: 'The Silk Road was an interconnected web of overland and maritime trade routes linking China, Central Asia, the Middle East, and the Mediterranean.'
        },
        {
          id: 'his-11',
          difficulty: 'Beginner',
          question: 'Who sealed the Magna Carta in 1215?',
          choices: [
            'King Henry VIII of England',
            'King John of England',
            'King Richard the Lionheart',
            'William the Conqueror'
          ],
          correctIndex: 1,
          explanation: 'Under pressure from rebellious English barons at Runnymede in 1215, King John placed his seal on Magna Carta, limiting royal authority under law.'
        },
        {
          id: 'his-12',
          difficulty: 'Beginner',
          question: 'Which ancient city was buried by the eruption of Mount Vesuvius in 79 CE?',
          choices: [
            'Carthage',
            'Pompeii',
            'Sparta',
            'Alexandria'
          ],
          correctIndex: 1,
          explanation: 'Mount Vesuvius erupted violently in 79 CE, burying Pompeii and neighboring Herculaneum beneath meters of volcanic ash and pumice.'
        },
        {
          id: 'his-13',
          difficulty: 'Beginner',
          question: 'What was the main ideological rivalry of the Cold War?',
          choices: [
            'Absolute monarchy against feudal city-states across Europe.',
            'The United States and its allies promoted capitalism; the Soviet Union and its allies promoted communism.',
            'Agrarian isolationism against maritime mercantilism in East Asia.',
            'Colonial empires fighting solely over Mediterranean shipping canals.'
          ],
          correctIndex: 1,
          explanation: 'From the late 1940s until 1991, the US-led capitalist bloc and the Soviet-led communist bloc competed geopolitically, economically, and technologically.'
        },
        {
          id: 'his-14',
          difficulty: 'Intermediate',
          question: 'Who led the Bolshevik Revolution in Russia in 1917?',
          choices: [
            'Tsar Nicholas II',
            'Vladimir Lenin',
            'Mikhail Gorbachev',
            'Alexander Kerensky'
          ],
          correctIndex: 1,
          explanation: 'Vladimir Lenin led the Bolshevik Party during the October Revolution of 1917, overthrowing the Russian Provisional Government.'
        },
        {
          id: 'his-15',
          difficulty: 'Intermediate',
          question: 'Which civilization developed cuneiform, one of the earliest known writing systems?',
          choices: [
            'The Phoenicians of Carthage',
            'The Sumerians of Mesopotamia',
            'The Minoans of Crete',
            'The Shang Dynasty of China'
          ],
          correctIndex: 1,
          explanation: 'Around 3200 BCE, the Sumerians in southern Mesopotamia pressed wedge-shaped reed marks into clay tablets, creating cuneiform script.'
        }
      ]
    },
    {
      id: 'astrophysics-space',
      number: 4,
      name: 'Astrophysics & Space',
      description: 'Stars, black holes, galaxies, and the cosmos beyond Earth.',
      accent: 'cyan',
      icon: 'planet',
      questions: [
        {
          id: 'ast-01',
          difficulty: 'Beginner',
          question: 'What is the closest star to Earth after the Sun?',
          choices: [
            'Sirius A',
            'Proxima Centauri',
            'Betelgeuse',
            'Polaris'
          ],
          correctIndex: 1,
          explanation: 'Proxima Centauri is a red dwarf star about 4.24 light-years away, making it the nearest known star outside our solar system.'
        },
        {
          id: 'ast-02',
          difficulty: 'Beginner',
          question: 'What is the boundary around a black hole beyond which nothing can escape?',
          choices: [
            'The asteroid belt',
            'The event horizon',
            'The Roche limit',
            'The solar corona'
          ],
          correctIndex: 1,
          explanation: 'Once matter or light crosses the event horizon, the escape velocity exceeds the speed of light, so nothing can return outward.'
        },
        {
          id: 'ast-03',
          difficulty: 'Intermediate',
          question: 'Which planet currently has the most confirmed moons?',
          choices: [
            'Jupiter',
            'Saturn',
            'Uranus',
            'Neptune'
          ],
          correctIndex: 1,
          explanation: 'Recent astronomical discoveries have pushed Saturn well past Jupiter in total confirmed moons, with over 140 recognized moons orbiting Saturn.'
        },
        {
          id: 'ast-04',
          difficulty: 'Beginner',
          question: 'What does a light-year measure?',
          choices: [
            'Time',
            'Distance',
            'Brightness',
            'Stellar mass'
          ],
          correctIndex: 1,
          explanation: 'A light-year is the distance light travels through a vacuum in one Julian year—about 9.46 trillion kilometers.'
        },
        {
          id: 'ast-05',
          difficulty: 'Intermediate',
          question: 'What type of galaxy is the Milky Way?',
          choices: [
            'An elliptical galaxy',
            'A barred spiral galaxy',
            'A ring galaxy',
            'An irregular dwarf galaxy'
          ],
          correctIndex: 1,
          explanation: 'Observations of star distributions show the Milky Way has a central bar-shaped core with sweeping spiral arms—a barred spiral galaxy.'
        },
        {
          id: 'ast-06',
          difficulty: 'Beginner',
          question: 'What is the hottest planet in our solar system?',
          choices: [
            'Mercury',
            'Venus',
            'Mars',
            'Jupiter'
          ],
          correctIndex: 1,
          explanation: 'Even though Mercury is closer to the Sun, Venus\'s thick carbon dioxide atmosphere creates a runaway greenhouse effect averaging around 465°C.'
        },
        {
          id: 'ast-07',
          difficulty: 'Beginner',
          question: 'What causes the phases of the Moon?',
          choices: [
            'Earth casting its shadow across the Moon every single month.',
            'Changing viewing angles of the sunlit Moon as it orbits Earth.',
            'Clouds in Earth\'s upper atmosphere blocking parts of the Moon.',
            'Periodic cooling and brightening of volcanic rock on the Moon.'
          ],
          correctIndex: 1,
          explanation: 'Half of the Moon is always lit by the Sun; as the Moon orbits Earth, we see varying fractions of that illuminated hemisphere.'
        },
        {
          id: 'ast-08',
          difficulty: 'Intermediate',
          question: 'What is the name of the supermassive black hole at the center of the Milky Way?',
          choices: [
            'Cygnus X-1',
            'Sagittarius A*',
            'M87*',
            'Vela Pulsar'
          ],
          correctIndex: 1,
          explanation: 'Sagittarius A* (pronounced "A-star") lies in the direction of the constellation Sagittarius and was directly imaged by the Event Horizon Telescope.'
        },
        {
          id: 'ast-09',
          difficulty: 'Beginner',
          question: 'Which element makes up most of the Sun\'s mass?',
          choices: [
            'Oxygen',
            'Hydrogen',
            'Iron',
            'Carbon'
          ],
          correctIndex: 1,
          explanation: 'Hydrogen accounts for roughly 70–73% of the Sun\'s mass and serves as the primary fuel for nuclear fusion into helium.'
        },
        {
          id: 'ast-10',
          difficulty: 'Beginner',
          question: 'What is a supernova?',
          choices: [
            'A comet passing close enough to Earth to show a glowing tail.',
            'A powerful stellar explosion, often occurring as a massive star dies.',
            'A dark crater left behind on a rocky planet.',
            'A newborn planet forming inside a dusty disk.'
          ],
          correctIndex: 1,
          explanation: 'A supernova blasts stellar material into space at tremendous speeds, briefly outshining entire galaxies and forging heavy elements.'
        },
        {
          id: 'ast-11',
          difficulty: 'Intermediate',
          question: 'What is the Kuiper Belt?',
          choices: [
            'A belt of metallic asteroids orbiting between Mars and Jupiter.',
            'A region of icy bodies beyond Neptune\'s orbit.',
            'The boundary where solar wind collides with Earth\'s magnetic field.',
            'A cluster of young blue stars near the Orion Nebula.'
          ],
          correctIndex: 1,
          explanation: 'Extending beyond Neptune, the Kuiper Belt is a doughnut-shaped zone of icy remnants including Pluto, Eris, and many short-period comets.'
        },
        {
          id: 'ast-12',
          difficulty: 'Intermediate',
          question: 'Which planet rotates on its side with an axial tilt of about 98 degrees?',
          choices: [
            'Saturn',
            'Uranus',
            'Neptune',
            'Mars'
          ],
          correctIndex: 1,
          explanation: 'Uranus has an extreme axial tilt near 98°, likely from a giant early collision, causing it to appear to roll along its orbital plane.'
        },
        {
          id: 'ast-13',
          difficulty: 'Intermediate',
          question: 'What is cosmic microwave background radiation?',
          choices: [
            'Radio signals bounced off communication satellites around Earth.',
            'Radiation left over from the early universe.',
            'Heat generated exclusively by active volcanic moons.',
            'High-energy gamma rays emitted only during solar eclipses.'
          ],
          correctIndex: 1,
          explanation: 'The CMB is faint thermal afterglow released about 380,000 years after the Big Bang when atoms formed and space became transparent to light.'
        },
        {
          id: 'ast-14',
          difficulty: 'Beginner',
          question: 'What was the first artificial satellite launched into space?',
          choices: [
            'Voyager 1, launched in 1977.',
            'Sputnik 1, launched in 1957.',
            'Apollo 1, launched in 1967.',
            'Hubble, launched in 1990.'
          ],
          correctIndex: 1,
          explanation: 'The Soviet Union launched Sputnik 1 into elliptical low Earth orbit on October 4, 1957, inaugurating the Space Age.'
        },
        {
          id: 'ast-15',
          difficulty: 'Beginner',
          question: 'What force governs the large-scale structure of the universe?',
          choices: [
            'Friction',
            'Gravity',
            'Strong nuclear force',
            'Static electricity'
          ],
          correctIndex: 1,
          explanation: 'Unlike short-range nuclear forces or balanced electric charges, gravity acts attractively over cosmic distances to shape galaxies and clusters.'
        }
      ]
    },
    {
      id: 'economics-finance',
      number: 5,
      name: 'Economics & Finance',
      description: 'Markets, policy, compound growth, and smart resource choices.',
      accent: 'lime',
      icon: 'chart',
      questions: [
        {
          id: 'eco-01',
          difficulty: 'Beginner',
          question: 'What is inflation?',
          choices: [
            'A rapid drop in the price of imported raw materials.',
            'A general rise in prices that reduces money\'s purchasing power.',
            'The total profit a company pays out as dividends.',
            'A fixed tax applied exclusively to luxury real estate.'
          ],
          correctIndex: 1,
          explanation: 'When average prices rise across an economy, each unit of currency buys fewer goods and services than before.'
        },
        {
          id: 'eco-02',
          difficulty: 'Beginner',
          question: 'What does GDP stand for?',
          choices: [
            'Global Debt Projection',
            'Gross Domestic Product',
            'Government Deficit Percentage',
            'General Demand Price'
          ],
          correctIndex: 1,
          explanation: 'Gross Domestic Product measures the total market value of all final goods and services produced within a country over a specific period.'
        },
        {
          id: 'eco-03',
          difficulty: 'Beginner',
          question: 'What is opportunity cost?',
          choices: [
            'The retail sticker price of an item plus sales tax.',
            'The value of the next best alternative given up when making a choice.',
            'Any unexpected fee charged for paying an invoice late.',
            'The minimum startup capital required to open a bank account.'
          ],
          correctIndex: 1,
          explanation: 'Because resources and time are scarce, choosing one option means giving up the next best option you could have pursued instead.'
        },
        {
          id: 'eco-04',
          difficulty: 'Beginner',
          question: 'What is the difference between microeconomics and macroeconomics?',
          choices: [
            'Microeconomics studies individuals and firms; macroeconomics studies the economy as a whole.',
            'Microeconomics studies international trade; macroeconomics studies personal budgeting.',
            'Microeconomics measures inflation only; macroeconomics measures stock prices only.',
            'Both analyze identical small-business ledgers using different currencies.'
          ],
          correctIndex: 0,
          explanation: 'Microeconomics examines individual consumers, households, and markets, whereas macroeconomics looks at aggregate outcomes like GDP, inflation, and unemployment.'
        },
        {
          id: 'eco-05',
          difficulty: 'Beginner',
          question: 'What is a bull market?',
          choices: [
            'A market where trading is halted due to falling prices.',
            'A market in which prices are rising or expected to rise.',
            'A specialized exchange used strictly for livestock.',
            'A period when interest rates drop below zero permanently.'
          ],
          correctIndex: 1,
          explanation: 'A bull market reflects investor optimism and sustained upward price momentum—contrasting with a bear market, where prices fall.'
        },
        {
          id: 'eco-06',
          difficulty: 'Beginner',
          question: 'What is compound interest?',
          choices: [
            'A flat annual fee charged regardless of account balance.',
            'Interest calculated on the original principal and accumulated interest.',
            'Interest paid only at the moment a loan is completely paid off.',
            'A penalty applied when withdrawing money early.'
          ],
          correctIndex: 1,
          explanation: 'With compound interest, previously earned interest joins the principal so future interest earns interest on top of itself.'
        },
        {
          id: 'eco-07',
          difficulty: 'Intermediate',
          question: 'What is fiscal policy?',
          choices: [
            'Private companies setting quarterly employee salaries.',
            'Government use of spending and taxation to influence the economy.',
            'Commercial banks printing paper bills inside local branches.',
            'Regulating how stock tickers are displayed on exchanges.'
          ],
          correctIndex: 1,
          explanation: 'Elected governments adjust public spending and tax rates through fiscal policy to stimulate growth or cool overheating demand.'
        },
        {
          id: 'eco-08',
          difficulty: 'Intermediate',
          question: 'What is monetary policy?',
          choices: [
            'Parliamentary votes on highway construction budgets.',
            'Central bank actions, such as changing interest rates, to influence money and economic conditions.',
            'Retail stores offering seasonal holiday discounts.',
            'Auditing an individual household\'s grocery receipts.'
          ],
          correctIndex: 1,
          explanation: 'Central banks (like the Federal Reserve or ECB) conduct monetary policy by adjusting policy interest rates and money supply conditions.'
        },
        {
          id: 'eco-09',
          difficulty: 'Beginner',
          question: 'What is a monopoly?',
          choices: [
            'A market with hundreds of identical competing sellers.',
            'A market dominated by one seller with no close substitutes.',
            'An agreement where consumers refuse to purchase goods.',
            'A nonprofit cooperative run equally by customers.'
          ],
          correctIndex: 1,
          explanation: 'In a monopoly, high barriers to entry leave a single firm supplying a product without close alternatives, giving it strong pricing power.'
        },
        {
          id: 'eco-10',
          difficulty: 'Beginner',
          question: 'What does ROI stand for?',
          choices: [
            'Rate of Inflation',
            'Return on Investment',
            'Reserve Operating Income',
            'Risk of Insolvency'
          ],
          correctIndex: 1,
          explanation: 'Return on Investment compares the net gain or loss from an investment against its cost, usually expressed as a percentage.'
        },
        {
          id: 'eco-11',
          difficulty: 'Intermediate',
          question: 'What is liquidity?',
          choices: [
            'How much physical gold a bank keeps inside its lobby.',
            'How easily an asset can be converted to cash without losing much value.',
            'The speed at which stock prices double in a single day.',
            'The total debt owed by a corporation to its suppliers.'
          ],
          correctIndex: 1,
          explanation: 'Cash is the most liquid asset; checking deposits and publicly traded shares are liquid, while real estate or collectibles take longer to sell cleanly.'
        },
        {
          id: 'eco-12',
          difficulty: 'Beginner',
          question: 'What is a recession?',
          choices: [
            'A temporary three-day holiday closing financial markets.',
            'A significant, widespread decline in economic activity.',
            'An increase in exports paired with higher household savings.',
            'The moment a startup begins selling shares to the public.'
          ],
          correctIndex: 1,
          explanation: 'A recession involves a broad downturn across production, income, employment, and spending lasting beyond a brief blip.'
        },
        {
          id: 'eco-13',
          difficulty: 'Beginner',
          question: 'What is diversification in investing?',
          choices: [
            'Putting every dollar into a single high-growth company.',
            'Spreading investments across assets to reduce risk.',
            'Selling all holdings whenever headlines turn negative.',
            'Borrowing money to double down on a losing trade.'
          ],
          correctIndex: 1,
          explanation: 'Holding varied asset classes, sectors, and regions helps prevent a downturn in one investment from sinking the entire portfolio.'
        },
        {
          id: 'eco-14',
          difficulty: 'Beginner',
          question: 'According to the Law of Demand, what usually happens when a good\'s price rises, all else equal?',
          choices: [
            'The quantity demanded doubles automatically.',
            'The quantity demanded falls.',
            'Buyers ignore price changes entirely.',
            'Supply disappears overnight.'
          ],
          correctIndex: 1,
          explanation: 'Holding other factors constant, higher prices discourage buyers or push them toward substitutes, lowering the quantity demanded.'
        },
        {
          id: 'eco-15',
          difficulty: 'Intermediate',
          question: 'What is a bond?',
          choices: [
            'An ownership certificate granting permanent voting control of a company.',
            'A debt instrument representing a loan from an investor to a borrower.',
            'A tax-free cash grant given to small businesses.',
            'A short-term warranty covering defective electronics.'
          ],
          correctIndex: 1,
          explanation: 'When you buy a bond, you lend money to a government or corporation in exchange for periodic interest payments and repayment at maturity.'
        }
      ]
    },
    {
      id: 'human-biology',
      number: 6,
      name: 'Human Biology & Anatomy',
      description: 'Organs, cells, blood systems, and how the human body runs.',
      accent: 'coral',
      icon: 'heart',
      questions: [
        {
          id: 'bio-01',
          difficulty: 'Beginner',
          question: 'What is the largest organ of the human body?',
          choices: [
            'The liver',
            'The skin',
            'The stomach',
            'The lungs'
          ],
          correctIndex: 1,
          explanation: 'Measured by surface area and overall mass, the skin (integumentary system) is the body\'s largest organ, forming our protective barrier.'
        },
        {
          id: 'bio-02',
          difficulty: 'Beginner',
          question: 'How many bones are in a typical adult human skeleton?',
          choices: [
            '156',
            '206',
            '270',
            '312'
          ],
          correctIndex: 1,
          explanation: 'Babies are born with around 270 softer bones, many of which fuse during growth to leave 206 bones in a typical adult skeleton.'
        },
        {
          id: 'bio-03',
          difficulty: 'Beginner',
          question: 'Which organelle is often called the powerhouse of the cell?',
          choices: [
            'The ribosome',
            'The mitochondrion',
            'The Golgi apparatus',
            'The lysosome'
          ],
          correctIndex: 1,
          explanation: 'Mitochondria generate most of a cell\'s usable chemical energy (ATP) through cellular respiration.'
        },
        {
          id: 'bio-04',
          difficulty: 'Intermediate',
          question: 'Which blood type is commonly called the universal red-cell donor type?',
          choices: [
            'AB positive',
            'O negative',
            'A positive',
            'B negative'
          ],
          correctIndex: 1,
          explanation: 'O negative red blood cells lack A, B, and Rh antigens on their surface, minimizing immune rejection risks in emergencies.'
        },
        {
          id: 'bio-05',
          difficulty: 'Beginner',
          question: 'What protein in red blood cells carries oxygen?',
          choices: [
            'Keratin',
            'Hemoglobin',
            'Collagen',
            'Insulin'
          ],
          correctIndex: 1,
          explanation: 'Hemoglobin contains iron-rich heme groups that bind oxygen in the lungs and release it to tissues throughout the body.'
        },
        {
          id: 'bio-06',
          difficulty: 'Beginner',
          question: 'Which organ produces insulin?',
          choices: [
            'The spleen',
            'The pancreas',
            'The gallbladder',
            'The thyroid gland'
          ],
          correctIndex: 1,
          explanation: 'Beta cells inside the islets of Langerhans in the pancreas produce insulin to help regulate blood glucose levels.'
        },
        {
          id: 'bio-07',
          difficulty: 'Beginner',
          question: 'What is the longest bone in the human body?',
          choices: [
            'The humerus',
            'The femur',
            'The tibia',
            'The radius'
          ],
          correctIndex: 1,
          explanation: 'The femur (thigh bone) is both the longest and strongest bone in the human body, supporting body weight during standing and walking.'
        },
        {
          id: 'bio-08',
          difficulty: 'Beginner',
          question: 'How many chambers does the human heart have?',
          choices: [
            'Two',
            'Four',
            'Three',
            'Six'
          ],
          correctIndex: 1,
          explanation: 'The human heart has four chambers: two upper atria that receive blood and two lower ventricles that pump blood out.'
        },
        {
          id: 'bio-09',
          difficulty: 'Beginner',
          question: 'What is a main function of the kidneys?',
          choices: [
            'Secreting digestive enzymes into the esophagus.',
            'Filtering waste and excess fluid from the blood.',
            'Producing red blood cells inside bone cavities.',
            'Storing long-term visual memories.'
          ],
          correctIndex: 1,
          explanation: 'Using millions of tiny filtering units called nephrons, the kidneys remove metabolic waste, balance electrolytes, and produce urine.'
        },
        {
          id: 'bio-10',
          difficulty: 'Intermediate',
          question: 'Which brain region helps coordinate balance and movement?',
          choices: [
            'The hippocampus',
            'The cerebellum',
            'The pineal gland',
            'The olfactory bulb'
          ],
          correctIndex: 1,
          explanation: 'Tucked at the back of the brain beneath the cerebral hemispheres, the cerebellum fine-tunes posture, coordination, and smooth motor movement.'
        },
        {
          id: 'bio-11',
          difficulty: 'Beginner',
          question: 'What is the shape of DNA commonly called?',
          choices: [
            'A single ring',
            'A double helix',
            'A pleated cube',
            'A flat triangle'
          ],
          correctIndex: 1,
          explanation: 'DNA consists of two complementary nucleotide strands coiled around each other like a twisted ladder, known as a double helix.'
        },
        {
          id: 'bio-12',
          difficulty: 'Beginner',
          question: 'Which blood vessels carry blood away from the heart?',
          choices: [
            'Veins',
            'Arteries',
            'Lymph nodes',
            'Bronchi'
          ],
          correctIndex: 1,
          explanation: 'Arteries carry blood away from the heart under higher pressure, while veins return blood back toward the heart.'
        },
        {
          id: 'bio-13',
          difficulty: 'Beginner',
          question: 'What is the basic functional unit of the nervous system?',
          choices: [
            'The nephron',
            'The neuron',
            'The platelet',
            'The alveolus'
          ],
          correctIndex: 1,
          explanation: 'Neurons transmit electrical impulses and chemical signals across synapses to process information and coordinate body responses.'
        },
        {
          id: 'bio-14',
          difficulty: 'Beginner',
          question: 'Which vitamin can the skin produce with sufficient sunlight exposure?',
          choices: [
            'Vitamin C',
            'Vitamin D',
            'Vitamin B12',
            'Vitamin K'
          ],
          correctIndex: 1,
          explanation: 'Ultraviolet B (UVB) rays trigger a chemical reaction in skin cells that helps synthesize Vitamin D, vital for calcium absorption.'
        },
        {
          id: 'bio-15',
          difficulty: 'Intermediate',
          question: 'What is the body\'s largest internal organ?',
          choices: [
            'The stomach',
            'The liver',
            'The left kidney',
            'The pancreas'
          ],
          correctIndex: 1,
          explanation: 'While skin is largest overall, the liver is the largest internal solid organ, handling detoxification, bile production, and metabolism.'
        }
      ]
    },
    {
      id: 'chemistry',
      number: 7,
      name: 'Chemistry',
      description: 'Atoms, reactions, periodic trends, acids, and molecular bonds.',
      accent: 'lime',
      icon: 'flask',
      questions: [
        {
          id: 'che-01',
          difficulty: 'Beginner',
          question: 'What is the chemical symbol for gold?',
          choices: [
            'Ag',
            'Au',
            'Gd',
            'Go'
          ],
          correctIndex: 1,
          explanation: 'Au comes from the Latin word for gold, "aurum," whereas Ag is silver and Gd is gadolinium.'
        },
        {
          id: 'che-02',
          difficulty: 'Beginner',
          question: 'Which subatomic particle carries a negative electric charge?',
          choices: [
            'Proton',
            'Neutron',
            'Electron',
            'Alpha particle'
          ],
          correctIndex: 2,
          explanation: 'Electrons carry a -1 electric charge, protons carry a +1 charge inside the nucleus, and neutrons are electrically neutral.'
        },
        {
          id: 'che-03',
          difficulty: 'Beginner',
          question: 'On the pH scale, what value represents a neutral solution at 25°C?',
          choices: [
            '0',
            '5',
            '7',
            '14'
          ],
          correctIndex: 2,
          explanation: 'At 25°C, pure neutral water sits at pH 7; values below 7 are acidic and values above 7 are basic (alkaline).'
        },
        {
          id: 'che-04',
          difficulty: 'Beginner',
          question: 'What type of chemical bond involves the sharing of electron pairs between atoms?',
          choices: [
            'Ionic bond',
            'Covalent bond',
            'Metallic bond',
            'Nuclear bond'
          ],
          correctIndex: 1,
          explanation: 'Covalent bonds form when atoms share pairs of valence electrons, whereas ionic bonds form through electron transfer between ions.'
        },
        {
          id: 'che-05',
          difficulty: 'Beginner',
          question: 'What is the atomic number of an element equal to?',
          choices: [
            'The number of protons in its nucleus',
            'The total number of neutrons and electrons',
            'The number of outer electron shells',
            'The element\'s boiling point in Kelvin'
          ],
          correctIndex: 0,
          explanation: 'Every atom of a given element has the exact same number of protons in its nucleus, known as its atomic number.'
        },
        {
          id: 'che-06',
          difficulty: 'Beginner',
          question: 'Which gas makes up approximately 78% of Earth\'s dry atmosphere?',
          choices: [
            'Oxygen',
            'Carbon dioxide',
            'Nitrogen',
            'Argon'
          ],
          correctIndex: 2,
          explanation: 'Dry air consists of roughly 78% nitrogen (N₂), 21% oxygen (O₂), and about 1% argon and trace gases.'
        },
        {
          id: 'che-07',
          difficulty: 'Intermediate',
          question: 'What are atoms of the same element that have different numbers of neutrons called?',
          choices: [
            'Ions',
            'Isotopes',
            'Polymers',
            'Electrolytes'
          ],
          correctIndex: 1,
          explanation: 'Isotopes keep the same proton count (same chemical identity) while differing in neutron count and atomic mass.'
        },
        {
          id: 'che-08',
          difficulty: 'Beginner',
          question: 'What is the chemical formula for table salt (sodium chloride)?',
          choices: [
            'Na₂Cl',
            'NaCl',
            'KCl',
            'NaClO'
          ],
          correctIndex: 1,
          explanation: 'Sodium ions (Na⁺) and chloride ions (Cl⁻) combine in a balanced 1:1 ratio to form NaCl.'
        },
        {
          id: 'che-09',
          difficulty: 'Intermediate',
          question: 'How does adding a catalyst change a chemical reaction?',
          choices: [
            'It speeds up the reaction by lowering the activation energy.',
            'It is permanently used up to create extra atoms.',
            'It freezes the temperature of the container.',
            'It changes the chemical identity of the final products.'
          ],
          correctIndex: 0,
          explanation: 'A catalyst provides an alternative pathway with lower activation energy without being consumed in the overall reaction.'
        },
        {
          id: 'che-10',
          difficulty: 'Intermediate',
          question: 'Which group in the periodic table contains the noble gases such as helium and neon?',
          choices: [
            'Group 1',
            'Group 2',
            'Group 17',
            'Group 18'
          ],
          correctIndex: 3,
          explanation: 'Group 18 contains the noble gases, whose full outer electron shells make them notably stable and unreactive.'
        },
        {
          id: 'che-11',
          difficulty: 'Beginner',
          question: 'What phase change occurs when a solid turns directly into a gas without becoming a liquid first?',
          choices: [
            'Condensation',
            'Sublimation',
            'Evaporation',
            'Freezing'
          ],
          correctIndex: 1,
          explanation: 'Sublimation skips the liquid phase directly from solid to gas—a familiar example being dry ice (solid CO₂) turning into vapor.'
        },
        {
          id: 'che-12',
          difficulty: 'Intermediate',
          question: 'What does Avogadro\'s number (approximately 6.022 × 10²³) represent?',
          choices: [
            'The number of particles in one mole of a substance',
            'The charge of a single proton in coulombs',
            'The number of elements in the periodic table',
            'The density of liquid water in grams per liter'
          ],
          correctIndex: 0,
          explanation: 'One mole of any substance always contains about 6.022 × 10²³ elementary entities, whether atoms, molecules, or ions.'
        },
        {
          id: 'che-13',
          difficulty: 'Intermediate',
          question: 'In an endothermic reaction, what happens to thermal energy?',
          choices: [
            'Heat energy is absorbed from the surroundings.',
            'Heat energy is released into the surroundings.',
            'No energy transfer occurs at any point.',
            'Protons convert directly into electrons.'
          ],
          correctIndex: 0,
          explanation: 'Endothermic processes absorb heat from their surroundings, whereas exothermic processes release heat outward.'
        },
        {
          id: 'che-14',
          difficulty: 'Intermediate',
          question: 'Which metallic element is liquid at standard room temperature (around 20–25°C)?',
          choices: [
            'Aluminum',
            'Mercury',
            'Sodium',
            'Titanium'
          ],
          correctIndex: 1,
          explanation: 'Mercury melts at -38.8°C, making it the only metal that is liquid at typical room temperature.'
        },
        {
          id: 'che-15',
          difficulty: 'Intermediate',
          question: 'In a redox reaction, what does oxidation mean in terms of electrons?',
          choices: [
            'Loss of electrons',
            'Gain of electrons',
            'Gain of neutrons',
            'Splitting of an atomic nucleus'
          ],
          correctIndex: 0,
          explanation: 'A classic mnemonic is OIL RIG: Oxidation Is Loss of electrons, and Reduction Is Gain of electrons.'
        }
      ]
    },
    {
      id: 'physics',
      number: 8,
      name: 'Physics',
      description: 'Motion, forces, energy, waves, electricity, and relativity.',
      accent: 'orange',
      icon: 'bolt',
      questions: [
        {
          id: 'phy-01',
          difficulty: 'Beginner',
          question: 'What is the SI unit of force?',
          choices: [
            'The joule',
            'The newton',
            'The pascal',
            'The watt'
          ],
          correctIndex: 1,
          explanation: 'Named after Isaac Newton, 1 newton equals the force needed to accelerate a 1-kilogram mass at 1 m/s².'
        },
        {
          id: 'phy-02',
          difficulty: 'Beginner',
          question: 'What is the approximate speed of light in a vacuum?',
          choices: [
            '3 × 10⁴ meters per second',
            '3 × 10⁸ meters per second',
            '3 × 10¹² meters per second',
            '343 meters per second'
          ],
          correctIndex: 1,
          explanation: 'Light travels through empty space at roughly 299,792,458 m/s, commonly rounded to 3 × 10⁸ m/s.'
        },
        {
          id: 'phy-03',
          difficulty: 'Beginner',
          question: 'Which law states that an object remains at rest or in uniform motion unless acted on by a net external force?',
          choices: [
            'Newton\'s First Law',
            'Newton\'s Third Law',
            'Ohm\'s Law',
            'Kepler\'s Second Law'
          ],
          correctIndex: 0,
          explanation: 'Newton\'s First Law—often called the law of inertia—describes how motion stays constant unless an unbalanced force acts.'
        },
        {
          id: 'phy-04',
          difficulty: 'Beginner',
          question: 'What is the SI unit of electrical resistance?',
          choices: [
            'The volt',
            'The ohm',
            'The ampere',
            'The coulomb'
          ],
          correctIndex: 1,
          explanation: 'Electrical resistance is measured in ohms (Ω), honoring physicist Georg Simon Ohm.'
        },
        {
          id: 'phy-05',
          difficulty: 'Beginner',
          question: 'What is the energy of motion called?',
          choices: [
            'Potential energy',
            'Kinetic energy',
            'Thermal insulation',
            'Nuclear binding energy'
          ],
          correctIndex: 1,
          explanation: 'Any moving object possesses kinetic energy, given classically by ½mv².'
        },
        {
          id: 'phy-06',
          difficulty: 'Beginner',
          question: 'What force attracts objects with mass toward each other?',
          choices: [
            'Friction',
            'Gravity',
            'Buoyancy',
            'Tension'
          ],
          correctIndex: 1,
          explanation: 'Gravity is the universal attractive interaction acting between objects that have mass or energy.'
        },
        {
          id: 'phy-07',
          difficulty: 'Beginner',
          question: 'What is the SI unit of power?',
          choices: [
            'The joule',
            'The watt',
            'The newton',
            'The tesla'
          ],
          correctIndex: 1,
          explanation: 'Power measures the rate of energy transfer per unit time, where 1 watt equals 1 joule per second.'
        },
        {
          id: 'phy-08',
          difficulty: 'Intermediate',
          question: 'What happens to the frequency of a wave if its period decreases?',
          choices: [
            'Its frequency decreases as well.',
            'Its frequency increases.',
            'Its frequency remains completely unchanged.',
            'The wave immediately stops propagating.'
          ],
          correctIndex: 1,
          explanation: 'Frequency and period are inverses (f = 1 / T): shorter cycles mean more cycles occur every second.'
        },
        {
          id: 'phy-09',
          difficulty: 'Beginner',
          question: 'What is the approximate acceleration due to gravity near Earth\'s surface?',
          choices: [
            '3.7 m/s²',
            '9.8 m/s²',
            '19.6 m/s²',
            '1.6 m/s²'
          ],
          correctIndex: 1,
          explanation: 'Ignoring air resistance, freely falling objects near Earth\'s surface accelerate downward at about 9.8 m/s².'
        },
        {
          id: 'phy-10',
          difficulty: 'Intermediate',
          question: 'What type of lens converges parallel light rays?',
          choices: [
            'A concave lens',
            'A convex lens',
            'A flat glass windowpane',
            'A diverging prism'
          ],
          correctIndex: 1,
          explanation: 'A convex (converging) lens is thicker in the center and bends parallel incoming rays inward toward a focal point.'
        },
        {
          id: 'phy-11',
          difficulty: 'Beginner',
          question: 'What is the SI unit of electric current?',
          choices: [
            'The volt',
            'The ampere',
            'The watt',
            'The henry'
          ],
          correctIndex: 1,
          explanation: 'Electric current is measured in amperes (A), representing the flow of one coulomb of charge per second.'
        },
        {
          id: 'phy-12',
          difficulty: 'Beginner',
          question: 'Who developed the theory of general relativity?',
          choices: [
            'Niels Bohr',
            'Albert Einstein',
            'Michael Faraday',
            'Max Planck'
          ],
          correctIndex: 1,
          explanation: 'Published by Albert Einstein in 1915, general relativity describes gravity as the curvature of spacetime caused by mass and energy.'
        },
        {
          id: 'phy-13',
          difficulty: 'Beginner',
          question: 'What is the SI unit of frequency?',
          choices: [
            'The decibel',
            'The hertz',
            'The radian',
            'The meter'
          ],
          correctIndex: 1,
          explanation: 'One hertz (Hz) equals one cycle or oscillation per second.'
        },
        {
          id: 'phy-14',
          difficulty: 'Beginner',
          question: 'What is inertia?',
          choices: [
            'The rate at which an object gains thermal energy.',
            'The tendency of an object to resist changes in its motion.',
            'The upward push exerted on a submerged object by fluid.',
            'The bending of sound waves around a corner.'
          ],
          correctIndex: 1,
          explanation: 'Mass is a measure of an object\'s inertia—the more mass something has, the more force is needed to change its velocity.'
        },
        {
          id: 'phy-15',
          difficulty: 'Intermediate',
          question: 'How is heat transferred through empty space?',
          choices: [
            'Conduction',
            'Radiation',
            'Convection',
            'Evaporation'
          ],
          correctIndex: 1,
          explanation: 'Unlike conduction and convection, which require matter, thermal radiation travels as electromagnetic waves even through a vacuum.'
        }
      ]
    },
    {
      id: 'world-geography',
      number: 9,
      name: 'World Geography',
      description: 'Oceans, capitals, mountain ranges, deserts, and landmarks.',
      accent: 'cyan',
      icon: 'compass',
      questions: [
        {
          id: 'geo-01',
          difficulty: 'Beginner',
          question: 'What is the largest ocean on Earth?',
          choices: [
            'The Atlantic Ocean',
            'The Pacific Ocean',
            'The Indian Ocean',
            'The Arctic Ocean'
          ],
          correctIndex: 1,
          explanation: 'Covering roughly one-third of Earth\'s surface, the Pacific Ocean is larger than all landmasses combined.'
        },
        {
          id: 'geo-02',
          difficulty: 'Beginner',
          question: 'What is the longest river in Africa?',
          choices: [
            'The Congo River',
            'The Nile River',
            'The Zambezi River',
            'The Niger River'
          ],
          correctIndex: 1,
          explanation: 'Flowing northward roughly 6,650 kilometers through northeastern Africa to the Mediterranean, the Nile is Africa\'s longest river.'
        },
        {
          id: 'geo-03',
          difficulty: 'Beginner',
          question: 'Which country has the largest land area?',
          choices: [
            'Canada',
            'Russia',
            'China',
            'United States'
          ],
          correctIndex: 1,
          explanation: 'Spanning Eastern Europe and northern Asia across eleven time zones, Russia covers more than 17 million square kilometers.'
        },
        {
          id: 'geo-04',
          difficulty: 'Beginner',
          question: 'What is the capital of Australia?',
          choices: [
            'Sydney',
            'Canberra',
            'Melbourne',
            'Brisbane'
          ],
          correctIndex: 1,
          explanation: 'Canberra was purpose-built inland in 1913 as a compromise capital between Australia\'s two largest cities, Sydney and Melbourne.'
        },
        {
          id: 'geo-05',
          difficulty: 'Beginner',
          question: 'What is the world\'s largest hot desert?',
          choices: [
            'The Gobi Desert',
            'The Sahara',
            'The Mojave Desert',
            'The Atacama Desert'
          ],
          correctIndex: 1,
          explanation: 'Covering roughly 9.2 million square kilometers across North Africa, the Sahara is Earth\'s largest hot desert.'
        },
        {
          id: 'geo-06',
          difficulty: 'Beginner',
          question: 'What is the highest mountain above sea level?',
          choices: [
            'K2',
            'Mount Everest',
            'Mount Kilimanjaro',
            'Mont Blanc'
          ],
          correctIndex: 1,
          explanation: 'Located in the Himalayas on the Nepal–China border, Mount Everest rises to about 8,849 meters (29,032 feet) above sea level.'
        },
        {
          id: 'geo-07',
          difficulty: 'Intermediate',
          question: 'Which strait separates Europe and Africa?',
          choices: [
            'The Bering Strait',
            'The Strait of Gibraltar',
            'The Strait of Hormuz',
            'The Strait of Malacca'
          ],
          correctIndex: 1,
          explanation: 'At its narrowest point between Spain and Morocco, the Strait of Gibraltar spans only about 14 kilometers connecting the Atlantic and Mediterranean.'
        },
        {
          id: 'geo-08',
          difficulty: 'Beginner',
          question: 'What is the smallest independent country by area?',
          choices: [
            'Monaco',
            'Vatican City',
            'San Marino',
            'Malta'
          ],
          correctIndex: 1,
          explanation: 'Enclaved within Rome, Vatican City covers just around 0.49 square kilometers, making it the world\'s smallest sovereign state.'
        },
        {
          id: 'geo-09',
          difficulty: 'Beginner',
          question: 'Which continent has the most countries?',
          choices: [
            'Asia',
            'Africa',
            'Europe',
            'South America'
          ],
          correctIndex: 1,
          explanation: 'Africa comprises 54 internationally recognized sovereign nations—more than any other continent.'
        },
        {
          id: 'geo-10',
          difficulty: 'Intermediate',
          question: 'What is the deepest known point in Earth\'s oceans?',
          choices: [
            'The Puerto Rico Trench',
            'Challenger Deep in the Mariana Trench',
            'The Java Trench',
            'The Mid-Atlantic Ridge'
          ],
          correctIndex: 1,
          explanation: 'Located in the western Pacific\'s Mariana Trench, Challenger Deep plunges nearly 11,000 meters beneath the ocean surface.'
        },
        {
          id: 'geo-11',
          difficulty: 'Intermediate',
          question: 'Which mountain range is often used as part of the boundary between Europe and Asia?',
          choices: [
            'The Alps',
            'The Ural Mountains',
            'The Andes',
            'The Pyrenees'
          ],
          correctIndex: 1,
          explanation: 'Running north to south across western Russia, the Ural Mountains serve as a classic geographic divide between Europe and Asia.'
        },
        {
          id: 'geo-12',
          difficulty: 'Beginner',
          question: 'What is the capital of Canada?',
          choices: [
            'Toronto',
            'Ottawa',
            'Vancouver',
            'Montreal'
          ],
          correctIndex: 1,
          explanation: 'Located in Ontario along the Ottawa River bordering Quebec, Ottawa has been Canada\'s capital since 1857.'
        },
        {
          id: 'geo-13',
          difficulty: 'Beginner',
          question: 'Which major river flows through the Amazon Rainforest?',
          choices: [
            'The Orinoco River',
            'The Amazon River',
            'The Danube River',
            'The Mekong River'
          ],
          correctIndex: 1,
          explanation: 'By water discharge volume, the Amazon River is the largest river on Earth and winds thousands of kilometers across South America.'
        },
        {
          id: 'geo-14',
          difficulty: 'Beginner',
          question: 'What imaginary line divides Earth into the Northern and Southern Hemispheres?',
          choices: [
            'The Prime Meridian',
            'The Equator',
            'The Tropic of Cancer',
            'The International Date Line'
          ],
          correctIndex: 1,
          explanation: 'At 0° latitude, the Equator circles Earth midway between the North and South Poles.'
        },
        {
          id: 'geo-15',
          difficulty: 'Beginner',
          question: 'Which country is often called the Land of the Rising Sun?',
          choices: [
            'Thailand',
            'Japan',
            'South Korea',
            'Norway'
          ],
          correctIndex: 1,
          explanation: 'Japan\'s name in Japanese—Nihon or Nippon—literally means "origin of the sun," reflecting its eastern position relative to mainland Asia.'
        }
      ]
    },
    {
      id: 'data-structures-algorithms',
      number: 10,
      name: 'Data Structures & Algorithms',
      description: 'Complexity analysis, trees, graphs, sorting, and core structures.',
      accent: 'coral',
      icon: 'nodes',
      questions: [
        {
          id: 'dsa-01',
          difficulty: 'Beginner',
          question: 'What principle does a stack follow?',
          choices: [
            'FIFO, or First In, First Out.',
            'LIFO, or Last In, First Out.',
            'Random access by numeric index.',
            'Smallest priority element served first.'
          ],
          correctIndex: 1,
          explanation: 'Like a stack of plates, the most recently pushed item is the first one popped off—Last In, First Out (LIFO).'
        },
        {
          id: 'dsa-02',
          difficulty: 'Beginner',
          question: 'What principle does a queue follow?',
          choices: [
            'LIFO, or Last In, First Out.',
            'FIFO, or First In, First Out.',
            'FILO, or First In, Last Out.',
            'Sorted order by key length.'
          ],
          correctIndex: 1,
          explanation: 'Like a ticket line, items enqueued first are dequeued first—First In, First Out (FIFO).'
        },
        {
          id: 'dsa-03',
          difficulty: 'Beginner',
          question: 'What is binary search\'s time complexity on a sorted array?',
          choices: [
            'O(1)',
            'O(log n)',
            'O(n)',
            'O(n log n)'
          ],
          correctIndex: 1,
          explanation: 'Each comparison cuts the remaining search interval in half, leading to logarithmic O(log n) runtime.'
        },
        {
          id: 'dsa-04',
          difficulty: 'Intermediate',
          question: 'What is QuickSort\'s worst-case time complexity?',
          choices: [
            'O(n)',
            'O(n²)',
            'O(n log n)',
            'O(log n)'
          ],
          correctIndex: 1,
          explanation: 'When pivot choices repeatedly split the array extremely unevenly (such as already sorted input with naive pivot selection), QuickSort degrades to O(n²).'
        },
        {
          id: 'dsa-05',
          difficulty: 'Intermediate',
          question: 'What is MergeSort\'s worst-case time complexity?',
          choices: [
            'O(n)',
            'O(n log n)',
            'O(n²)',
            'O(2ⁿ)'
          ],
          correctIndex: 1,
          explanation: 'MergeSort always splits arrays evenly in half and merges in linear time, guaranteeing O(n log n) even in the worst case.'
        },
        {
          id: 'dsa-06',
          difficulty: 'Beginner',
          question: 'Which data structure is typically used for Breadth-First Search?',
          choices: [
            'A stack',
            'A queue',
            'A binary heap only',
            'A doubly linked circular list sorted by value'
          ],
          correctIndex: 1,
          explanation: 'A queue explores vertices in discovery order level by level, making it ideal for Breadth-First Search (BFS).'
        },
        {
          id: 'dsa-07',
          difficulty: 'Beginner',
          question: 'Which data structure is typically used for Depth-First Search?',
          choices: [
            'A FIFO queue',
            'A stack or recursion',
            'A hash set only',
            'A fixed-size ring buffer without backtracking'
          ],
          correctIndex: 1,
          explanation: 'Depth-First Search dives as far as possible along each branch before backtracking, naturally driven by the call stack (recursion) or an explicit stack.'
        },
        {
          id: 'dsa-08',
          difficulty: 'Beginner',
          question: 'What is a hash collision?',
          choices: [
            'When an array runs out of available memory slots.',
            'When different keys produce the same hash value.',
            'When a pointer accidentally dereferences null.',
            'When two sorting algorithms take identical time.'
          ],
          correctIndex: 1,
          explanation: 'Because hash functions map a huge key space into a finite array of buckets, two distinct keys can hash to the same index.'
        },
        {
          id: 'dsa-09',
          difficulty: 'Beginner',
          question: 'How many children can one node have in a binary tree at most?',
          choices: [
            'One',
            'Two',
            'Three',
            'Unlimited'
          ],
          correctIndex: 1,
          explanation: 'In a binary tree, every node has at most two children, conventionally called the left child and the right child.'
        },
        {
          id: 'dsa-10',
          difficulty: 'Beginner',
          question: 'What is the time complexity of accessing an array element by index?',
          choices: [
            'O(1)',
            'O(log n)',
            'O(n)',
            'O(n²)'
          ],
          correctIndex: 0,
          explanation: 'Because array elements sit contiguously in memory, the address `base + index * element_size` is computed directly in constant O(1) time.'
        },
        {
          id: 'dsa-11',
          difficulty: 'Beginner',
          question: 'What is a linked list?',
          choices: [
            'A contiguous fixed block of CPU cache lines.',
            'A sequence of nodes where each node links to the next.',
            'A table mapping string keys directly via hash codes.',
            'A tree where every node connects back to every ancestor.'
          ],
          correctIndex: 1,
          explanation: 'Nodes in a linked list store data alongside a pointer or reference to the following node (and optionally the previous node).'
        },
        {
          id: 'dsa-12',
          difficulty: 'Intermediate',
          question: 'What is dynamic programming?',
          choices: [
            'Writing programs that change their variable types randomly at runtime.',
            'Solving overlapping subproblems and storing results to avoid repeated work.',
            'Allocating extra arrays purely to slow down recursion.',
            'Compiling source code while the program is already running.'
          ],
          correctIndex: 1,
          explanation: 'Dynamic programming optimizes problems with optimal substructure and overlapping subproblems via memoization (top-down) or tabulation (bottom-up).'
        },
        {
          id: 'dsa-13',
          difficulty: 'Intermediate',
          question: 'What does Dijkstra\'s algorithm find when edge weights are non-negative?',
          choices: [
            'Every possible cycle inside an undirected graph.',
            'Shortest paths from a source to other graph nodes.',
            'The longest possible path through every edge.',
            'A balanced binary search tree from sorted strings.'
          ],
          correctIndex: 1,
          explanation: 'Using greedy relaxation with a priority queue, Dijkstra\'s algorithm finds minimum-weight paths from a start vertex when edge weights are ≥ 0.'
        },
        {
          id: 'dsa-14',
          difficulty: 'Intermediate',
          question: 'Why use a balanced binary search tree?',
          choices: [
            'To guarantee every node holds an identical numeric key.',
            'To keep height around O(log n), supporting efficient search, insertion, and deletion.',
            'To eliminate pointers so nodes sit in unsorted heaps.',
            'To make depth-first traversal run in O(1) time.'
          ],
          correctIndex: 1,
          explanation: 'An unbalanced BST can degenerate into a chain of height O(n); self-balancing trees (like AVL or red-black trees) maintain O(log n) height.'
        },
        {
          id: 'dsa-15',
          difficulty: 'Beginner',
          question: 'What does Big-O notation describe?',
          choices: [
            'The exact millisecond runtime measured on a specific laptop.',
            'How an algorithm\'s time or space requirements grow with input size.',
            'How many lines of code a programmer wrote in a file.',
            'The maximum integer value supported by 64-bit hardware.'
          ],
          correctIndex: 1,
          explanation: 'Big-O captures asymptotic upper-bound growth as input size `n` increases, independent of constant factors or hardware speed.'
        }
      ]
    },
    {
      id: 'philosophy-ethics',
      number: 11,
      name: 'Philosophy & Ethics',
      description: 'Reason, duty, knowledge, virtue, and classic thought experiments.',
      accent: 'amber',
      icon: 'scale',
      questions: [
        {
          id: 'phi-01',
          difficulty: 'Beginner',
          question: 'Who said “I think, therefore I am”?',
          choices: [
            'Aristotle',
            'René Descartes',
            'John Locke',
            'David Hume'
          ],
          correctIndex: 1,
          explanation: 'René Descartes wrote "Cogito, ergo sum" in 1637, reasoning that the very act of doubting proves the existence of a thinking subject.'
        },
        {
          id: 'phi-02',
          difficulty: 'Beginner',
          question: 'What does utilitarianism generally aim to maximize?',
          choices: [
            'Strict obedience to inherited traditions regardless of outcome.',
            'Overall well-being or happiness.',
            'Individual wealth accumulated over a lifetime.',
            'Complete withdrawal from social relationships.'
          ],
          correctIndex: 1,
          explanation: 'Developed by thinkers like Jeremy Bentham and John Stuart Mill, utilitarianism judges actions by how much net happiness or well-being they produce.'
        },
        {
          id: 'phi-03',
          difficulty: 'Intermediate',
          question: 'Which philosopher is associated with the Categorical Imperative?',
          choices: [
            'Friedrich Nietzsche',
            'Immanuel Kant',
            'Thomas Hobbes',
            'Jean-Paul Sartre'
          ],
          correctIndex: 1,
          explanation: 'Immanuel Kant formulated the Categorical Imperative as an unconditional moral duty—acting only on maxims you could will as universal laws.'
        },
        {
          id: 'phi-04',
          difficulty: 'Beginner',
          question: 'What does epistemology study?',
          choices: [
            'The structure of ancient political constitutions.',
            'The nature, origin, and limits of knowledge.',
            'Rules for writing persuasive poetry.',
            'How fossils form across geological strata.'
          ],
          correctIndex: 1,
          explanation: 'Epistemology investigates what knowledge is, how beliefs are justified, and what distinguishes certainty from opinion.'
        },
        {
          id: 'phi-05',
          difficulty: 'Beginner',
          question: 'What does Stoicism emphasize?',
          choices: [
            'Chasing sensory luxury while avoiding all civic responsibilities.',
            'Virtue, reason, and self-control over what lies within one\'s power.',
            'Rejecting all moral rules as pointless illusions.',
            'Assuming every outer event can be controlled through wishful thinking.'
          ],
          correctIndex: 1,
          explanation: 'Stoic philosophers such as Epictetus, Seneca, and Marcus Aurelius taught focusing on virtue and your own judgments rather than events outside your control.'
        },
        {
          id: 'phi-06',
          difficulty: 'Intermediate',
          question: 'What is Plato\'s Allegory of the Cave about?',
          choices: [
            'Designing sturdy underground aqueducts for Athens.',
            'The difference between appearances and deeper knowledge of reality.',
            'Why early humans painted wildlife inside limestone caves.',
            'Calculating eclipses using shadows on rock walls.'
          ],
          correctIndex: 1,
          explanation: 'In The Republic, Plato compares unenlightened perception to watching shadows on a cave wall, contrasting illusion with philosophical understanding.'
        },
        {
          id: 'phi-07',
          difficulty: 'Beginner',
          question: 'What is Occam\'s Razor?',
          choices: [
            'Always choose the most complicated theory because reality is intricate.',
            'Prefer the explanation that requires the fewest assumptions when explanations fit equally well.',
            'Never revise a scientific hypothesis once published.',
            'Reject every claim that cannot be tasted or touched directly.'
          ],
          correctIndex: 1,
          explanation: 'Attributed to William of Ockham, Occam\'s Razor advises against multiplying unnecessary entities or assumptions when a simpler explanation accounts for the evidence.'
        },
        {
          id: 'phi-08',
          difficulty: 'Intermediate',
          question: 'What does existentialism emphasize?',
          choices: [
            'That human destiny is rigidly fixed before birth.',
            'Individual freedom, choice, and creating meaning.',
            'That only mathematical proofs have any value in life.',
            'Unquestioning conformity to social customs.'
          ],
          correctIndex: 1,
          explanation: 'Existentialists highlight personal agency, authenticity, and the responsibility individuals carry to forge meaning through their choices.'
        },
        {
          id: 'phi-09',
          difficulty: 'Beginner',
          question: 'What does the Trolley Problem explore?',
          choices: [
            'How electric streetcar brakes convert kinetic energy into heat.',
            'Moral conflicts about outcomes, duties, and choices.',
            'Whether public transit should be funded by property taxes.',
            'Why passengers prefer front seats on trains.'
          ],
          correctIndex: 1,
          explanation: 'Introduced by Philippa Foot, the Trolley Problem probes ethical tensions between minimizing overall harm (consequentialism) and duties against directly harming someone.'
        },
        {
          id: 'phi-10',
          difficulty: 'Intermediate',
          question: 'What does metaphysics study?',
          choices: [
            'Only the chemical makeup of metallic alloys.',
            'Fundamental questions about reality, existence, and being.',
            'The grammar rules of classical Latin.',
            'Short-term fluctuations in currency exchange rates.'
          ],
          correctIndex: 1,
          explanation: 'Metaphysics asks foundational questions about what exists, identity, causation, time, space, and the nature of reality itself.'
        },
        {
          id: 'phi-11',
          difficulty: 'Beginner',
          question: 'Who taught Plato?',
          choices: [
            'Aristotle',
            'Socrates',
            'Epicurus',
            'Pythagoras'
          ],
          correctIndex: 1,
          explanation: 'Plato was a devoted student of Socrates, and Plato later founded the Academy in Athens where he taught Aristotle.'
        },
        {
          id: 'phi-12',
          difficulty: 'Intermediate',
          question: 'What is nihilism?',
          choices: [
            'The belief that every action earns supernatural rewards.',
            'The view that life lacks inherent meaning or value.',
            'A strict legal code requiring civic service.',
            'The idea that all sensory experiences are purely joyful.'
          ],
          correctIndex: 1,
          explanation: 'Existential or moral nihilism argues that objective, built-in meaning or intrinsic moral values do not independently exist.'
        },
        {
          id: 'phi-13',
          difficulty: 'Beginner',
          question: 'What is the Socratic Method?',
          choices: [
            'Memorizing long speeches word for word without asking questions.',
            'Dialogue using probing questions to encourage critical thinking.',
            'Settling debates strictly by majority applause.',
            'Recording observations silently in a private diary.'
          ],
          correctIndex: 1,
          explanation: 'Named after Socrates, this inquiry technique exposes contradictions and sharpens understanding through guided questioning.'
        },
        {
          id: 'phi-14',
          difficulty: 'Intermediate',
          question: 'What is determinism?',
          choices: [
            'The view that every choice happens completely at random.',
            'The view that events, including actions, are determined by prior causes.',
            'A method for designing fair democratic ballots.',
            'Believing only observable emotions count as facts.'
          ],
          correctIndex: 1,
          explanation: 'Causal determinism proposes that all events, given the past state of the universe and physical laws, follow necessarily from prior causes.'
        },
        {
          id: 'phi-15',
          difficulty: 'Intermediate',
          question: 'What does virtue ethics focus on?',
          choices: [
            'Counting exact monetary profits from every transaction.',
            'Developing good character traits.',
            'Enforcing rigid checklists without considering context.',
            'Avoiding all difficult moral decisions.'
          ],
          correctIndex: 1,
          explanation: 'Rooted in Aristotelian ethics, virtue ethics asks "What kind of person should I become?"—cultivating traits like courage, wisdom, and fairness.'
        }
      ]
    },
    {
      id: 'environmental-science',
      number: 12,
      name: 'Environmental Science',
      description: 'Climate systems, ecosystems, energy cycles, and sustainability.',
      accent: 'lime',
      icon: 'leaf',
      questions: [
        {
          id: 'env-01',
          difficulty: 'Beginner',
          question: 'Which greenhouse gas is a major contributor to recent human-caused warming?',
          choices: [
            'Argon',
            'Carbon dioxide',
            'Helium',
            'Nitrogen'
          ],
          correctIndex: 1,
          explanation: 'Burning fossil fuels and land-use changes release carbon dioxide (CO₂), trapping outgoing infrared heat and driving modern warming.'
        },
        {
          id: 'env-02',
          difficulty: 'Beginner',
          question: 'What is biodiversity?',
          choices: [
            'The total weight of rocks inside a mountain range.',
            'The variety of living organisms in a place or across Earth.',
            'The average annual rainfall of a desert.',
            'A technique for filtering plastics from tap water.'
          ],
          correctIndex: 1,
          explanation: 'Biodiversity encompasses genetic diversity, species variety, and ecosystem diversity across habitats.'
        },
        {
          id: 'env-03',
          difficulty: 'Beginner',
          question: 'Which atmospheric layer contains the ozone layer that absorbs much harmful UV radiation?',
          choices: [
            'The thermosphere',
            'The stratosphere',
            'The exosphere',
            'The mesosphere'
          ],
          correctIndex: 1,
          explanation: 'Ozone concentrated in the stratosphere shields surface life by absorbing high-energy ultraviolet (UV) sunlight.'
        },
        {
          id: 'env-04',
          difficulty: 'Beginner',
          question: 'What is photosynthesis?',
          choices: [
            'Animals breaking down food exclusively in the dark.',
            'A process where plants use light, water, and carbon dioxide to make sugars and release oxygen.',
            'Rocks wearing away into sand through wind erosion.',
            'Ocean water freezing into sea ice during winter.'
          ],
          correctIndex: 1,
          explanation: 'Plants, algae, and cyanobacteria capture light energy to convert CO₂ and H₂O into glucose while releasing O₂.'
        },
        {
          id: 'env-05',
          difficulty: 'Beginner',
          question: 'What is deforestation?',
          choices: [
            'Planting native trees along city sidewalks.',
            'Large-scale clearing or thinning of forests.',
            'Seasonal shedding of autumn leaves by oak trees.',
            'Naturally occurring morning fog above pine canopies.'
          ],
          correctIndex: 1,
          explanation: 'Deforestation removes forest cover at scale—often for timber, pasture, or crops—reducing habitat and stored carbon.'
        },
        {
          id: 'env-06',
          difficulty: 'Beginner',
          question: 'Which of the following represents a renewable energy source?',
          choices: [
            'Anthracite coal',
            'Solar, wind, or hydropower',
            'Crude petroleum',
            'Shale natural gas'
          ],
          correctIndex: 1,
          explanation: 'Solar, wind, and hydropower replenish naturally on human timescales, unlike finite fossil fuels such as coal, oil, and natural gas.'
        },
        {
          id: 'env-07',
          difficulty: 'Intermediate',
          question: 'What causes ocean acidification?',
          choices: [
            'Freshwater rivers dumping cold meltwater into tropical seas.',
            'The ocean absorbs carbon dioxide, lowering its pH.',
            'Underwater earthquakes releasing pure oxygen bubbles.',
            'Whale migrations stirring up deep ocean sand.'
          ],
          correctIndex: 1,
          explanation: 'Dissolved atmospheric CO₂ reacts with seawater to form carbonic acid, reducing ocean pH and making shell building harder for marine organisms.'
        },
        {
          id: 'env-08',
          difficulty: 'Beginner',
          question: 'What is an ecosystem?',
          choices: [
            'A laboratory jar containing only distilled water.',
            'Living organisms interacting with each other and their physical environment.',
            'A forecast predicting next week\'s barometric pressure.',
            'An isolated genetic mutation in one bacterium.'
          ],
          correctIndex: 1,
          explanation: 'An ecosystem links biotic communities (plants, animals, microbes) with abiotic factors (sunlight, water, soil, climate) through energy and nutrient flows.'
        },
        {
          id: 'env-09',
          difficulty: 'Beginner',
          question: 'What is condensation in the water cycle?',
          choices: [
            'Liquid water soaking deeply into bedrock aquifers.',
            'Water vapor cooling into liquid droplets.',
            'Ice sheets breaking off into floating icebergs.',
            'Ocean waves evaporating into dry desert air.'
          ],
          correctIndex: 1,
          explanation: 'When rising moist air cools, water vapor condenses around tiny airborne particles to form cloud droplets and fog.'
        },
        {
          id: 'env-10',
          difficulty: 'Intermediate',
          question: 'What is eutrophication?',
          choices: [
            'Protecting wetlands by banning all fertilizer runoff.',
            'Excess nutrients in water causing algal growth and reduced oxygen.',
            'Natural filtering of river silt by mangrove roots.',
            'Gradual warming of mountain glaciers due to sunlight.'
          ],
          correctIndex: 1,
          explanation: 'Runoff rich in nitrogen and phosphorus triggers dense algal blooms; when those algae decay, microbes consume dissolved oxygen, creating dead zones.'
        },
        {
          id: 'env-11',
          difficulty: 'Beginner',
          question: 'What is a carbon footprint?',
          choices: [
            'Fossilized animal tracks preserved inside coal seams.',
            'Greenhouse gas emissions caused directly and indirectly by an activity, person, or product.',
            'The amount of charcoal needed to filter drinking water.',
            'Dark ash settling around an active volcano.'
          ],
          correctIndex: 1,
          explanation: 'A carbon footprint totals the greenhouse gas impact (usually in CO₂-equivalent units) across energy use, manufacturing, food, and transport.'
        },
        {
          id: 'env-12',
          difficulty: 'Intermediate',
          question: 'What is a keystone species?',
          choices: [
            'Any invasive species introduced by cargo ships.',
            'A species with an unusually large effect on its ecosystem relative to its abundance.',
            'The single largest predator living only in deep ocean trenches.',
            'A plant that grows exclusively on limestone cliffs.'
          ],
          correctIndex: 1,
          explanation: 'Removing a keystone species—such as sea otters in kelp forests or beavers in wetlands—can dramatically reshape the entire ecological community.'
        },
        {
          id: 'env-13',
          difficulty: 'Intermediate',
          question: 'What causes acid rain?',
          choices: [
            'Evaporation of pure ocean saltwater during hurricanes.',
            'Sulfur dioxide and nitrogen oxides reacting in the atmosphere with water and other substances.',
            'Excess oxygen escaping from tropical rainforests.',
            'High-altitude dust storms blowing desert sand.'
          ],
          correctIndex: 1,
          explanation: 'SO₂ and NOₓ emissions react with atmospheric moisture and oxidants to form sulfuric and nitric acids that fall as acidic precipitation.'
        },
        {
          id: 'env-14',
          difficulty: 'Intermediate',
          question: 'What is permafrost?',
          choices: [
            'Fresh morning frost that melts by midday.',
            'Ground that remains frozen for at least two consecutive years.',
            'Artificial ice layers created for winter sports.',
            'High-altitude clouds made purely of frozen crystals.'
          ],
          correctIndex: 1,
          explanation: 'Found across polar and high-alpine regions, permafrost is soil, rock, or sediment staying at or below 0°C for two or more straight years.'
        },
        {
          id: 'env-15',
          difficulty: 'Beginner',
          question: 'What is sustainable development?',
          choices: [
            'Extracting every natural resource as quickly as possible.',
            'Meeting present needs without compromising future generations\' ability to meet theirs.',
            'Halting all technological progress and manufacturing worldwide.',
            'Replacing every natural forest with concrete parking areas.'
          ],
          correctIndex: 1,
          explanation: 'Defined famously by the Brundtland Commission, sustainable development balances social, economic, and ecological health over the long term.'
        }
      ]
    },
    {
      id: 'literature-linguistics',
      number: 13,
      name: 'Literature & Linguistics',
      description: 'Classic authors, poetic devices, grammar, and language roots.',
      accent: 'coral',
      icon: 'book',
      questions: [
        {
          id: 'lit-01',
          difficulty: 'Beginner',
          question: 'Who wrote Hamlet?',
          choices: [
            'Charles Dickens',
            'William Shakespeare',
            'Christopher Marlowe',
            'John Milton'
          ],
          correctIndex: 1,
          explanation: 'Written around 1600, The Tragedy of Hamlet, Prince of Denmark is one of William Shakespeare\'s most celebrated plays.'
        },
        {
          id: 'lit-02',
          difficulty: 'Beginner',
          question: 'What is a metaphor?',
          choices: [
            'A comparison that always relies on "like" or "as."',
            'A direct comparison that does not use “like” or “as.”',
            'A word that imitates a natural sound such as "buzz."',
            'Giving human emotions strictly to weather patterns.'
          ],
          correctIndex: 1,
          explanation: 'Unlike a simile ("brave as a lion"), a metaphor speaks of one thing as if it directly were another ("he is a lion in battle").'
        },
        {
          id: 'lit-03',
          difficulty: 'Beginner',
          question: 'Who wrote the novel 1984?',
          choices: [
            'Aldous Huxley',
            'George Orwell',
            'Ray Bradbury',
            'H. G. Wells'
          ],
          correctIndex: 1,
          explanation: 'Published in 1949, George Orwell\'s dystopian novel 1984 introduced concepts like Big Brother, Newspeak, and thoughtcrime.'
        },
        {
          id: 'lit-04',
          difficulty: 'Beginner',
          question: 'What is the study of word origins and histories called?',
          choices: [
            'Phonetics',
            'Etymology',
            'Prosody',
            'Calligraphy'
          ],
          correctIndex: 1,
          explanation: 'Etymology traces how words originated, entered a language, and shifted in form and meaning across centuries.'
        },
        {
          id: 'lit-05',
          difficulty: 'Beginner',
          question: 'What is the traditional syllable pattern of a haiku in English teaching?',
          choices: [
            '4-6-4',
            '5-7-5',
            '7-5-7',
            '8-8-4'
          ],
          correctIndex: 1,
          explanation: 'In English classrooms, traditional haikus are structured as three lines containing 5, 7, and 5 syllables respectively.'
        },
        {
          id: 'lit-06',
          difficulty: 'Beginner',
          question: 'Who wrote Pride and Prejudice?',
          choices: [
            'Charlotte Brontë',
            'Jane Austen',
            'Mary Shelley',
            'Emily Dickinson'
          ],
          correctIndex: 1,
          explanation: 'Published in 1813, Jane Austen\'s Pride and Prejudice follows Elizabeth Bennet and Mr. Darcy through wit, manners, and misjudgment.'
        },
        {
          id: 'lit-07',
          difficulty: 'Beginner',
          question: 'What is alliteration?',
          choices: [
            'Rhyming the final words of alternating lines.',
            'Repetition of initial consonant sounds in nearby words.',
            'Reversing the expected chronological order of a plot.',
            'Using two opposing adjectives side by side.'
          ],
          correctIndex: 1,
          explanation: 'Phrases like "Peter Piper picked" create musical rhythm through repeated beginning consonant sounds.'
        },
        {
          id: 'lit-08',
          difficulty: 'Intermediate',
          question: 'Which language family does English belong to?',
          choices: [
            'Uralic; its branch is Finnic.',
            'Indo-European; its branch is Germanic.',
            'Afro-Asiatic; its branch is Semitic.',
            'Sino-Tibetan; its branch is Sinitic.'
          ],
          correctIndex: 1,
          explanation: 'Although English borrowed vast vocabulary from French and Latin, its core grammar and ancestry belong to the Germanic branch of Indo-European.'
        },
        {
          id: 'lit-09',
          difficulty: 'Beginner',
          question: 'What is an oxymoron?',
          choices: [
            'A lengthy speech delivered alone on stage.',
            'A phrase combining apparently contradictory terms, such as “deafening silence.”',
            'An exaggerated statement not meant literally.',
            'A word formed from the initials of an organization.'
          ],
          correctIndex: 1,
          explanation: 'An oxymoron pairs two seemingly opposing words side by side ("bittersweet," "living dead") for poetic or ironic effect.'
        },
        {
          id: 'lit-10',
          difficulty: 'Beginner',
          question: 'Who is traditionally credited with the Iliad and the Odyssey?',
          choices: [
            'Virgil',
            'Homer',
            'Sophocles',
            'Herodotus'
          ],
          correctIndex: 1,
          explanation: 'The ancient Greek epic poems the Iliad and the Odyssey are traditionally attributed to the bard Homer.'
        },
        {
          id: 'lit-11',
          difficulty: 'Intermediate',
          question: 'What is syntax?',
          choices: [
            'The dictionary definition of an isolated slang term.',
            'Rules governing how words are arranged into sentences.',
            'The physical shape of printed alphabet letters.',
            'The study of regional accents in spoken dialects.'
          ],
          correctIndex: 1,
          explanation: 'Syntax studies phrase and sentence structure—how word order and grammatical relationships build well-formed sentences.'
        },
        {
          id: 'lit-12',
          difficulty: 'Beginner',
          question: 'What is a palindrome?',
          choices: [
            'A poem whose lines strictly rhyme in pairs.',
            'A sequence that reads the same forward and backward.',
            'A story told entirely through letters between characters.',
            'A word pronounced identically to another with different spelling.'
          ],
          correctIndex: 1,
          explanation: 'Words like "radar" or "level" and phrases like "Madam, I\'m Adam" (ignoring punctuation/spaces) read identically in reverse.'
        },
        {
          id: 'lit-13',
          difficulty: 'Beginner',
          question: 'Who wrote To Kill a Mockingbird?',
          choices: [
            'John Steinbeck',
            'Harper Lee',
            'F. Scott Fitzgerald',
            'Toni Morrison'
          ],
          correctIndex: 1,
          explanation: 'Harper Lee won the Pulitzer Prize for her 1960 novel To Kill a Mockingbird, narrated by Scout Finch.'
        },
        {
          id: 'lit-14',
          difficulty: 'Intermediate',
          question: 'What is irony?',
          choices: [
            'Writing every stanza with an identical meter.',
            'A contrast between expectation and reality, or between literal words and intended meaning.',
            'Listing historical events in strict calendar order.',
            'Naming a fictional character after a real city.'
          ],
          correctIndex: 1,
          explanation: 'Whether verbal, situational, or dramatic, irony hinges on an insightful mismatch between what appears or is expected and what actually occurs.'
        },
        {
          id: 'lit-15',
          difficulty: 'Beginner',
          question: 'What is a protagonist?',
          choices: [
            'The historical author\'s editor.',
            'The main character in a story.',
            'The final chapter explaining the moral.',
            'A secret clue hidden only in the title.'
          ],
          correctIndex: 1,
          explanation: 'The protagonist is the central figure whose goals, choices, and journey drive the narrative forward.'
        }
      ]
    },
    {
      id: 'general-knowledge-logic',
      number: 14,
      name: 'General Knowledge & Logic',
      description: 'Brain teasers, patterns, deductive reasoning, and fun facts.',
      accent: 'orange',
      icon: 'sparkles',
      questions: [
        {
          id: 'gkl-01',
          difficulty: 'Beginner',
          question: 'If all Bloops are Razzies and all Razzies are Lazzies, are all Bloops Lazzies?',
          choices: [
            'Yes',
            'No',
            'Only if some Lazzies are Bloops first',
            'Cannot be determined from the clues'
          ],
          correctIndex: 0,
          explanation: 'By transitive logic (A ⊂ B and B ⊂ C implies A ⊂ C), every Bloop is a Razzie and every Razzie is a Lazzie, so all Bloops must be Lazzies.'
        },
        {
          id: 'gkl-02',
          difficulty: 'Beginner',
          question: 'What is the only even prime number?',
          choices: [
            '0',
            '2',
            '4',
            '6'
          ],
          correctIndex: 1,
          explanation: '2 is divisible only by 1 and itself; every larger even number is divisible by 2 and therefore composite.'
        },
        {
          id: 'gkl-03',
          difficulty: 'Beginner',
          question: 'How many individual squares are on a standard chessboard?',
          choices: [
            '32',
            '64',
            '72',
            '100'
          ],
          correctIndex: 1,
          explanation: 'A standard chessboard has an 8 × 8 grid, totaling 64 alternating light and dark squares.'
        },
        {
          id: 'gkl-04',
          difficulty: 'Beginner',
          question: 'If you overtake the person in second place in a race, what place are you now in?',
          choices: [
            'First',
            'Second',
            'Third',
            'Fourth'
          ],
          correctIndex: 1,
          explanation: 'Passing the runner who was in second place puts you into their spot—second place—while the first-place runner remains ahead!'
        },
        {
          id: 'gkl-05',
          difficulty: 'Beginner',
          question: 'What is the next number: 1, 1, 2, 3, 5, 8, 13, ...?',
          choices: [
            '18',
            '21',
            '20',
            '24'
          ],
          correctIndex: 1,
          explanation: 'In the Fibonacci sequence, each number is the sum of the previous two: 8 + 13 = 21.'
        },
        {
          id: 'gkl-06',
          difficulty: 'Beginner',
          question: 'Which months have at least 28 days?',
          choices: [
            'Only February',
            'All 12 months',
            'Only months with 30 or 31 days',
            '11 months (every month except February)'
          ],
          correctIndex: 1,
          explanation: 'Every month has 28, 29, 30, or 31 days—so all 12 months have at least 28 days!'
        },
        {
          id: 'gkl-07',
          difficulty: 'Beginner',
          question: 'What is the sum of the interior angles of a triangle?',
          choices: [
            '90 degrees',
            '180 degrees',
            '270 degrees',
            '360 degrees'
          ],
          correctIndex: 1,
          explanation: 'In Euclidean flat geometry, the three interior angles of any triangle always add up to 180 degrees.'
        },
        {
          id: 'gkl-08',
          difficulty: 'Intermediate',
          question: 'What is the sum of the integers from 1 to 10?',
          choices: [
            '45',
            '55',
            '50',
            '65'
          ],
          correctIndex: 1,
          explanation: 'Using the formula n(n + 1)/2 = 10 × 11 / 2 = 55 (or pairing 1+10, 2+9, ..., 5+6 = 5 × 11).'
        },
        {
          id: 'gkl-09',
          difficulty: 'Intermediate',
          question: 'If 5 machines make 5 widgets in 5 minutes, how long do 100 identical machines take to make 100 widgets?',
          choices: [
            '1 minute',
            '5 minutes',
            '20 minutes',
            '100 minutes'
          ],
          correctIndex: 1,
          explanation: 'Each single machine takes 5 minutes to produce 1 widget; working simultaneously, 100 machines still take just 5 minutes for 100 widgets.'
        },
        {
          id: 'gkl-10',
          difficulty: 'Beginner',
          question: 'What is the international distress signal in Morse code?',
          choices: [
            'MAYDAY',
            'SOS',
            'CQD',
            'HELP'
          ],
          correctIndex: 1,
          explanation: 'SOS (`... --- ...`) was chosen as a distinctive, continuous Morse sequence easy to transmit and recognize in emergencies.'
        },
        {
          id: 'gkl-11',
          difficulty: 'Intermediate',
          question: 'How many sides does a dodecagon have?',
          choices: [
            '10',
            '12',
            '14',
            '20'
          ],
          correctIndex: 1,
          explanation: 'From Greek "dodeka" (twelve) and "gonia" (angle), a dodecagon is a 12-sided polygon.'
        },
        {
          id: 'gkl-12',
          difficulty: 'Beginner',
          question: 'What is the hardest substance in the human body?',
          choices: [
            'The femur bone',
            'Tooth enamel',
            'Kneecap cartilage',
            'Fingernail keratin'
          ],
          correctIndex: 1,
          explanation: 'Tooth enamel is around 96% mineral hydroxyapatite, making it harder and more mineralized than any bone.'
        },
        {
          id: 'gkl-13',
          difficulty: 'Intermediate',
          question: 'At 3:15, what is the smaller angle between the clock hands?',
          choices: [
            '0 degrees',
            '7.5 degrees',
            '15 degrees',
            '22.5 degrees'
          ],
          correctIndex: 1,
          explanation: 'At 3:15, the minute hand points to 3 (90°), while the hour hand has moved one-quarter of the 30° span toward 4 (97.5°), leaving 7.5°.'
        },
        {
          id: 'gkl-14',
          difficulty: 'Beginner',
          question: 'What is the currency of Japan?',
          choices: [
            'The South Korean won',
            'The Japanese yen',
            'The Chinese yuan',
            'The Thai baht'
          ],
          correctIndex: 1,
          explanation: 'Japan\'s official currency is the yen (¥ / JPY).'
        },
        {
          id: 'gkl-15',
          difficulty: 'Beginner',
          question: 'What letter appears once in “minute,” twice in “moment,” and never in “a thousand years”?',
          choices: [
            'The letter E',
            'The letter M',
            'The letter N',
            'The letter T'
          ],
          correctIndex: 1,
          explanation: 'Count the M\'s: "minute" has one M, "moment" has two M\'s, and "a thousand years" contains zero M\'s!'
        }
      ]
    },
    {
      id: 'cs-fundamentals',
      number: 15,
      name: 'Computer Science Fundamentals',
      description: 'Binary logic, hardware, OS, networks, databases, and software basics.',
      accent: 'cyan',
      icon: 'chip',
      questions: [
        {
          id: 'csf-01',
          difficulty: 'Beginner',
          question: 'What are the two digits used in the binary number system?',
          choices: [
            '0 and 1',
            '1 and 2',
            '0 through 7',
            '0 through 9'
          ],
          correctIndex: 0,
          explanation: 'Binary is a base-2 system in which every value is encoded using combinations of two digits (bits): 0 and 1.'
        },
        {
          id: 'csf-02',
          difficulty: 'Beginner',
          question: 'How many bits make up one byte?',
          choices: [
            '4 bits',
            '8 bits',
            '16 bits',
            '32 bits'
          ],
          correctIndex: 1,
          explanation: 'One byte equals 8 bits, allowing it to represent 2⁸ = 256 distinct binary patterns.'
        },
        {
          id: 'csf-03',
          difficulty: 'Beginner',
          question: 'Which component inside a CPU carries out arithmetic and logical operations?',
          choices: [
            'The Arithmetic Logic Unit (ALU)',
            'The Solid-State Drive (SSD)',
            'The Network Interface Card (NIC)',
            'The Power Supply Unit (PSU)'
          ],
          correctIndex: 0,
          explanation: 'The ALU executes addition, subtraction, bitwise operations, and comparisons while the control unit coordinates instruction flow.'
        },
        {
          id: 'csf-04',
          difficulty: 'Beginner',
          question: 'What is the main difference between RAM and long-term storage like an SSD?',
          choices: [
            'RAM is fast, volatile working memory that clears when powered off; an SSD is non-volatile storage.',
            'RAM preserves files permanently while an SSD forgets everything after a reboot.',
            'An SSD is strictly faster than RAM but holds far less data.',
            'RAM is used only for graphics monitors while SSDs execute CPU math.'
          ],
          correctIndex: 0,
          explanation: 'RAM holds active instructions and working data temporarily while powered on, whereas non-volatile SSD storage retains files without power.'
        },
        {
          id: 'csf-05',
          difficulty: 'Beginner',
          question: 'What does an operating system (OS) primarily manage?',
          choices: [
            'Hardware resources, running processes, memory, and file systems',
            'Only translating HTML files into CSS colors',
            'Manufacturing silicon microchips inside factories',
            'Generating random passwords for every website automatically'
          ],
          correctIndex: 0,
          explanation: 'The operating system coordinates CPU scheduling, memory allocation, storage files, and device I/O between hardware and software.'
        },
        {
          id: 'csf-06',
          difficulty: 'Intermediate',
          question: 'What is the key difference between a compiler and an interpreter?',
          choices: [
            'A compiler translates the whole program before execution; an interpreter reads and executes instructions step by step.',
            'A compiler automatically repairs logical bugs while an interpreter ignores them.',
            'An interpreter only works on mobile phones while a compiler only works on servers.',
            'A compiler requires Wi-Fi access while an interpreter works offline.'
          ],
          correctIndex: 0,
          explanation: 'Compilers transform source code into target machine or bytecode ahead of running, whereas interpreters evaluate source code directly at runtime.'
        },
        {
          id: 'csf-07',
          difficulty: 'Beginner',
          question: 'In Boolean logic, when does an AND gate output true (1)?',
          choices: [
            'Only when all of its inputs are true (1)',
            'Whenever at least one input is true (1)',
            'Only when all inputs are false (0)',
            'Whenever the two inputs differ from each other'
          ],
          correctIndex: 0,
          explanation: 'An AND gate outputs 1 solely when every input is 1; if any input is 0, the result is 0.'
        },
        {
          id: 'csf-08',
          difficulty: 'Beginner',
          question: 'What is the decimal (base-10) value of the binary number `1010`?',
          choices: [
            '8',
            '10',
            '12',
            '14'
          ],
          correctIndex: 1,
          explanation: 'Evaluating place values from left to right: (1 × 8) + (0 × 4) + (1 × 2) + (0 × 1) = 8 + 2 = 10.'
        },
        {
          id: 'csf-09',
          difficulty: 'Beginner',
          question: 'What does DNS stand for in computer networking?',
          choices: [
            'Domain Name System',
            'Digital Network Storage',
            'Direct Node Security',
            'Dynamic Number Server'
          ],
          correctIndex: 0,
          explanation: 'The Domain Name System acts like the internet\'s phonebook, mapping human-readable domain names to numeric IP addresses.'
        },
        {
          id: 'csf-10',
          difficulty: 'Intermediate',
          question: 'Which transport protocol guarantees reliable, ordered delivery of packets using acknowledgments?',
          choices: [
            'TCP (Transmission Control Protocol)',
            'UDP (User Datagram Protocol)',
            'ARP (Address Resolution Protocol)',
            'DHCP (Dynamic Host Configuration Protocol)'
          ],
          correctIndex: 0,
          explanation: 'TCP tracks sequence numbers, acknowledges receipt, and retransmits dropped packets, unlike connectionless UDP.'
        },
        {
          id: 'csf-11',
          difficulty: 'Intermediate',
          question: 'What is a race condition in concurrent programming?',
          choices: [
            'A flaw where program output depends unpredictably on the timing of multiple threads.',
            'A benchmark test comparing two computers running sorting algorithms.',
            'A missing closing parenthesis that stops a file from compiling.',
            'An automatic speedup gained by plugging in an external monitor.'
          ],
          correctIndex: 0,
          explanation: 'When concurrent threads read and modify shared state without synchronization, shifting execution order can produce subtle bugs.'
        },
        {
          id: 'csf-12',
          difficulty: 'Beginner',
          question: 'What does an API (Application Programming Interface) provide?',
          choices: [
            'A defined set of rules and contracts allowing software components to communicate',
            'A cooling fan placed directly on top of a processor',
            'A lossless image format designed for digital photography',
            'A physical cable linking a keyboard to a USB port'
          ],
          correctIndex: 0,
          explanation: 'An API exposes structured functions, endpoints, or data formats so separate modules or services can interact predictably.'
        },
        {
          id: 'csf-13',
          difficulty: 'Beginner',
          question: 'Why is version control software such as Git used in software projects?',
          choices: [
            'To track change history, branch safely, and collaborate without overwriting work',
            'To overclock a laptop processor beyond factory limits',
            'To convert plain text directly into printed books',
            'To bypass the need for an operating system'
          ],
          correctIndex: 0,
          explanation: 'Version control records snapshots over time, allowing developers to inspect changes, revert mistakes, and merge contributions cleanly.'
        },
        {
          id: 'csf-14',
          difficulty: 'Beginner',
          question: 'What is the main advantage of HTTPS over plain HTTP?',
          choices: [
            'HTTPS encrypts communication with TLS/SSL to protect privacy and data integrity.',
            'HTTPS works without requiring any web server or internet connection.',
            'HTTPS automatically compresses all videos to half file size.',
            'HTTPS disables browser caching on every page.'
          ],
          correctIndex: 0,
          explanation: 'HTTPS layers HTTP over TLS encryption so third parties on the network cannot easily eavesdrop on or alter transmitted data.'
        },
        {
          id: 'csf-15',
          difficulty: 'Intermediate',
          question: 'In a relational database table, what is a primary key?',
          choices: [
            'A column or combination of columns that uniquely identifies each row',
            'The administrator password required to start the server',
            'The largest floating-point number stored in the table',
            'A temporary copy saved inside browser cookies'
          ],
          correctIndex: 0,
          explanation: 'Every record in a relational table can be uniquely referenced by its primary key, which must be unique and non-NULL.'
        }
      ]
    }
  ];

  globalScope.QUIZQUAKE_DATA = {
    version: '1.0.0',
    categories: QUIZQUAKE_CATEGORIES
  };
})(window);
