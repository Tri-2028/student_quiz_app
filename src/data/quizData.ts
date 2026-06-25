export type QuizSubjectKey =
  | "physics"
  | "chemistry"
  | "mathematics"
  | "computer-science";

export type QuizOption = {
  id: string;
  text: string;
};

export type QuizQuestion = {
  id: string;
  question: string;
  options: QuizOption[];
  correctAnswer: string; // optionId
};

export type QuizSubjectData = {
  subject: QuizSubjectKey;
  questions: QuizQuestion[];
};

export const quizData: Record<QuizSubjectKey, QuizQuestion[]> = {
  physics: [
    {
      id: "p1",
      question: "Which of the following units is used to measure force?",
      options: [
        { id: "a", text: "Joule (J)" },
        { id: "b", text: "Newton (N)" },
        { id: "c", text: "Watt (W)" },
        { id: "d", text: "Pascal (Pa)" },
      ],
      correctAnswer: "b",
    },
    {
      id: "p2",
      question:
        "A body moving with constant velocity has its acceleration equal to...",
      options: [
        { id: "a", text: "Zero" },
        { id: "b", text: "Constant non-zero" },
        { id: "c", text: "Increasing" },
        { id: "d", text: "Decreasing" },
      ],
      correctAnswer: "a",
    },
    {
      id: "p3",
      question: "What is the SI unit of electric current?",
      options: [
        { id: "a", text: "Voltage (V)" },
        { id: "b", text: "Current (A)" },
        { id: "c", text: "Resistance (Ω)" },
        { id: "d", text: "Charge (C)" },
      ],
      correctAnswer: "b",
    },
    {
      id: "p4",
      question: "If velocity is constant, which quantity remains constant?",
      options: [
        { id: "a", text: "Acceleration" },
        { id: "b", text: "Displacement" },
        { id: "c", text: "Momentum" },
        { id: "d", text: "Energy" },
      ],
      correctAnswer: "c",
    },
    {
      id: "p5",
      question:
        "What is the relationship between force and acceleration (Newton's 2nd law)?",
      options: [
        { id: "a", text: "F = ma" },
        { id: "b", text: "F = mv" },
        { id: "c", text: "F = m/a" },
        { id: "d", text: "F = a/m" },
      ],
      correctAnswer: "a",
    },
    {
      id: "p6",
      question: "Which of the following is an example of projectile motion?",
      options: [
        { id: "a", text: "A book at rest" },
        { id: "b", text: "A car moving on a straight road" },
        { id: "c", text: "A ball thrown into the air" },
        { id: "d", text: "A pendulum clock stopped" },
      ],
      correctAnswer: "c",
    },
    {
      id: "p7",
      question: "What is the SI unit of work?",
      options: [
        { id: "a", text: "Newton (N)" },
        { id: "b", text: "Joule (J)" },
        { id: "c", text: "Watt (W)" },
        { id: "d", text: "Ohm (Ω)" },
      ],
      correctAnswer: "b",
    },
    {
      id: "p8",
      question:
        "An object of mass m is dropped from rest. Neglect air resistance. Its speed increases due to...",
      options: [
        { id: "a", text: "Constant speed" },
        { id: "b", text: "Zero acceleration" },
        { id: "c", text: "Gravity causing acceleration" },
        { id: "d", text: "Magnetic force" },
      ],
      correctAnswer: "c",
    },
    {
      id: "p9",
      question: "What is the formula for kinetic energy?",
      options: [
        { id: "a", text: "KE = mv" },
        { id: "b", text: "KE = 1/2 m v^2" },
        { id: "c", text: "KE = mgh" },
        { id: "d", text: "KE = mv^2" },
      ],
      correctAnswer: "b",
    },
    {
      id: "p10",
      question: "Which statement about waves is correct?",
      options: [
        { id: "a", text: "Waves transfer matter only" },
        {
          id: "b",
          text: "Waves transfer energy without net transfer of matter",
        },
        { id: "c", text: "Waves require no medium to propagate" },
        { id: "d", text: "All waves are longitudinal" },
      ],
      correctAnswer: "b",
    },
  ],

  chemistry: [
    {
      id: "c1",
      question: "What is the chemical formula of water?",
      options: [
        { id: "a", text: "H2O2" },
        { id: "b", text: "H2O" },
        { id: "c", text: "CO2" },
        { id: "d", text: "O2" },
      ],
      correctAnswer: "b",
    },
    {
      id: "c2",
      question: "Which of the following is an example of a chemical change?",
      options: [
        { id: "a", text: "Melting ice" },
        { id: "b", text: "Boiling water" },
        { id: "c", text: "Rusting of iron" },
        { id: "d", text: "Dissolving sugar" },
      ],
      correctAnswer: "c",
    },
    {
      id: "c3",
      question: "The pH of a neutral solution is approximately...",
      options: [
        { id: "a", text: "0" },
        { id: "b", text: "7" },
        { id: "c", text: "14" },
        { id: "d", text: "1" },
      ],
      correctAnswer: "b",
    },
    {
      id: "c4",
      question: "Which particle carries a negative charge?",
      options: [
        { id: "a", text: "Proton" },
        { id: "b", text: "Electron" },
        { id: "c", text: "Neutron" },
        { id: "d", text: "Nucleus" },
      ],
      correctAnswer: "b",
    },
    {
      id: "c5",
      question: "What is the chemical symbol for sodium?",
      options: [
        { id: "a", text: "So" },
        { id: "b", text: "Na" },
        { id: "c", text: "Sd" },
        { id: "d", text: "S" },
      ],
      correctAnswer: "b",
    },
    {
      id: "c6",
      question: "Which of the following is an acid?",
      options: [
        { id: "a", text: "NaOH" },
        { id: "b", text: "HCl" },
        { id: "c", text: "KOH" },
        { id: "d", text: "NH4OH" },
      ],
      correctAnswer: "b",
    },
    {
      id: "c7",
      question:
        "What is the name of the process in which a solid changes directly into a gas?",
      options: [
        { id: "a", text: "Condensation" },
        { id: "b", text: "Sublimation" },
        { id: "c", text: "Melting" },
        { id: "d", text: "Freezing" },
      ],
      correctAnswer: "b",
    },
    {
      id: "c8",
      question: "Which of the following is a neutralization reaction?",
      options: [
        { id: "a", text: "Acid + base → salt + water" },
        { id: "b", text: "Acid + acid → salt" },
        { id: "c", text: "Base + base → gas" },
        { id: "d", text: "Salt + water → acid" },
      ],
      correctAnswer: "a",
    },
    {
      id: "c9",
      question:
        "How many covalent bonds can oxygen form typically?",
      options: [
        { id: "a", text: "1" },
        { id: "b", text: "2" },
        { id: "c", text: "3" },
        { id: "d", text: "4" },
      ],
      correctAnswer: "b",
    },
    {
      id: "c10",
      question:
        "Which of the following is a mixture rather than a compound?",
      options: [
        { id: "a", text: "Water (H2O)" },
        { id: "b", text: "Salt (NaCl)" },
        { id: "c", text: "Air" },
        { id: "d", text: "Carbon dioxide (CO2)" },
      ],
      correctAnswer: "c",
    },
  ],

  mathematics: [
    {
      id: "m1",
      question: "What is the value of 2^5?",
      options: [
        { id: "a", text: "25" },
        { id: "b", text: "32" },
        { id: "c", text: "16" },
        { id: "d", text: "64" },
      ],
      correctAnswer: "b",
    },
    {
      id: "m2",
      question: "Which of the following is a quadratic equation?",
      options: [
        { id: "a", text: "3x + 5 = 0" },
        { id: "b", text: "x^2 - 4 = 0" },
        { id: "c", text: "1/x = 2" },
        { id: "d", text: "sin(x) = 0" },
      ],
      correctAnswer: "b",
    },
    {
      id: "m3",
      question: "If f(x) = 3x, then f(4) = ...",
      options: [
        { id: "a", text: "7" },
        { id: "b", text: "10" },
        { id: "c", text: "12" },
        { id: "d", text: "16" },
      ],
      correctAnswer: "c",
    },
    {
      id: "m4",
      question: "What is the sum of the first 10 positive integers?",
      options: [
        { id: "a", text: "45" },
        { id: "b", text: "55" },
        { id: "c", text: "50" },
        { id: "d", text: "60" },
      ],
      correctAnswer: "b",
    },
    {
      id: "m5",
      question: "Which angle is exactly 90 degrees?",
      options: [
        { id: "a", text: "Acute angle" },
        { id: "b", text: "Right angle" },
        { id: "c", text: "Obtuse angle" },
        { id: "d", text: "Straight angle" },
      ],
      correctAnswer: "b",
    },
    {
      id: "m6",
      question: "Solve for x: 5x = 20",
      options: [
        { id: "a", text: "2" },
        { id: "b", text: "3" },
        { id: "c", text: "4" },
        { id: "d", text: "5" },
      ],
      correctAnswer: "c",
    },
    {
      id: "m7",
      question: "What is the value of √49?",
      options: [
        { id: "a", text: "6" },
        { id: "b", text: "7" },
        { id: "c", text: "8" },
        { id: "d", text: "9" },
      ],
      correctAnswer: "b",
    },
    {
      id: "m8",
      question:
        "The perimeter of a rectangle is 2(ℓ + w). If ℓ = 8 and w = 3, perimeter =",
      options: [
        { id: "a", text: "18" },
        { id: "b", text: "22" },
        { id: "c", text: "26" },
        { id: "d", text: "28" },
      ],
      correctAnswer: "d",
    },
    {
      id: "m9",
      question: "Which of the following is a prime number?",
      options: [
        { id: "a", text: "15" },
        { id: "b", text: "21" },
        { id: "c", text: "29" },
        { id: "d", text: "33" },
      ],
      correctAnswer: "c",
    },
    {
      id: "m10",
      question:
        "If A and B are disjoint sets, then |A ∪ B| =",
      options: [
        { id: "a", text: "|A| + |B|" },
        { id: "b", text: "|A| - |B|" },
        { id: "c", text: "|A| · |B|" },
        { id: "d", text: "|A| / |B|" },
      ],
      correctAnswer: "a",
    },
  ],

  "computer-science": [
    {
      id: "cs1",
      question:
        "Which data structure uses FIFO (First In, First Out)?",
      options: [
        { id: "a", text: "Stack" },
        { id: "b", text: "Queue" },
        { id: "c", text: "Tree" },
        { id: "d", text: "Graph" },
      ],
      correctAnswer: "b",
    },
    {
      id: "cs2",
      question:
        "What does the time complexity O(log n) typically indicate?",
      options: [
        { id: "a", text: "Linear growth" },
        { id: "b", text: "Logarithmic growth" },
        { id: "c", text: "Quadratic growth" },
        { id: "d", text: "Constant time always" },
      ],
      correctAnswer: "b",
    },
    {
      id: "cs3",
      question:
        "Which of the following is a strongly typed language characteristic?",
      options: [
        {
          id: "a",
          text: "Type errors are caught at compile-time",
        },
        { id: "b", text: "Types can change during execution" },
        { id: "c", text: "No type checking is done" },
        { id: "d", text: "Variables are untyped" },
      ],
      correctAnswer: "a",
    },
    {
      id: "cs4",
      question:
        "Which sorting algorithm has an average time complexity of O(n log n)?",
      options: [
        { id: "a", text: "Bubble sort" },
        { id: "b", text: "Insertion sort" },
        { id: "c", text: "Merge sort" },
        { id: "d", text: "Selection sort" },
      ],
      correctAnswer: "c",
    },
    {
      id: "cs5",
      question:
        "In Big-O notation, what does O(1) mean?",
      options: [
        { id: "a", text: "Constant time" },
        { id: "b", text: "Logarithmic time" },
        { id: "c", text: "Linear time" },
        { id: "d", text: "Quadratic time" },
      ],
      correctAnswer: "a",
    },
    {
      id: "cs6",
      question:
        "Which of the following best describes an algorithm?",
      options: [
        { id: "a", text: "A programming language" },
        { id: "b", text: "A step-by-step procedure to solve a problem" },
        { id: "c", text: "A database" },
        { id: "d", text: "A hardware component" },
      ],
      correctAnswer: "b",
    },
    {
      id: "cs7",
      question:
        "What does a compiler primarily do?",
      options: [
        { id: "a", text: "Runs code immediately" },
        { id: "b", text: "Translates source code to machine code" },
        { id: "c", text: "Stores data" },
        { id: "d", text: "Only formats code" },
      ],
      correctAnswer: "b",
    },
    {
      id: "cs8",
      question:
        "Which memory region is used for storing local variables in a typical program?",
      options: [
        { id: "a", text: "Register" },
        { id: "b", text: "Heap" },
        { id: "c", text: "Stack" },
        { id: "d", text: "ROM" },
      ],
      correctAnswer: "c",
    },
    {
      id: "cs9",
      question:
        "What is the worst-case time complexity of binary search?",
      options: [
        { id: "a", text: "O(1)" },
        { id: "b", text: "O(log n)" },
        { id: "c", text: "O(n)" },
        { id: "d", text: "O(n log n)" },
      ],
      correctAnswer: "b",
    },
    {
      id: "cs10",
      question:
        "Which statement about graphs is correct?",
      options: [
        { id: "a", text: "Graphs are always directed" },
        { id: "b", text: "Graphs consist of vertices and edges" },
        { id: "c", text: "Graphs have exactly one path between nodes" },
        { id: "d", text: "Graphs cannot have cycles" },
      ],
      correctAnswer: "b",
    },
  ],
};

