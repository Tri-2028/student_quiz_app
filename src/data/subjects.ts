import type {
  QuizQuestion,
  Subject,
  SubjectKey,
  SubjectQuiz,
} from "../lib/quizTypes";

const physics: Subject = {
  key: "physics",
  title: "Physics",
  description: "Concepts, motion, and energy—test your fundamentals.",
  accent: { from: "from-sky-500", to: "to-indigo-500" },
};

const chemistry: Subject = {
  key: "chemistry",
  title: "Chemistry",
  description: "Atoms, bonds, and reactions—learn through practice.",
  accent: { from: "from-emerald-500", to: "to-teal-500" },
};

const mathematics: Subject = {
  key: "mathematics",
  title: "Mathematics",
  description: "Numbers, logic, and problem-solving mastery.",
  accent: { from: "from-amber-500", to: "to-orange-500" },
};

const computerScience: Subject = {
  key: "computer-science",
  title: "Computer Science",
  description: "Algorithms, data structures, and programming basics.",
  accent: { from: "from-fuchsia-500", to: "to-purple-500" },
};

function q(
  id: string,
  prompt: string,
  options: { id: string; text: string }[],
  correctOptionId: string,
  explanation?: string
): QuizQuestion {
  return { id, prompt, options, correctOptionId, explanation };
}

const dummy: Record<SubjectKey, QuizQuestion[]> = {
  physics: [
    q(
      "p1",
      "Which of the following units is used to measure force?",
      [
        { id: "a", text: "Joule (J)" },
        { id: "b", text: "Newton (N)" },
        { id: "c", text: "Watt (W)" },
        { id: "d", text: "Pascal (Pa)" },
      ],
      "b",
      "Force is measured in Newtons (N): 1 N = 1 kg·m/s²."
    ),
    q(
      "p2",
      "A body is moving with constant velocity. Its acceleration is...",
      [
        { id: "a", text: "Zero" },
        { id: "b", text: "Constant non-zero" },
        { id: "c", text: "Increasing" },
        { id: "d", text: "Decreasing" },
      ],
      "a",
      "Constant velocity means no change in velocity → acceleration = 0."
    ),
    q(
      "p3",
      "What is the SI unit of electric current?",
      [
        { id: "a", text: "Voltage (V)" },
        { id: "b", text: "Current (A)" },
        { id: "c", text: "Resistance (Ω)" },
        { id: "d", text: "Charge (C)" },
      ],
      "b",
      "Electric current is measured in amperes (A)."
    ),
  ],
  chemistry: [
    q(
      "c1",
      "What is the chemical formula of water?",
      [
        { id: "a", text: "H2O2" },
        { id: "b", text: "H2O" },
        { id: "c", text: "CO2" },
        { id: "d", text: "O2" },
      ],
      "b",
      "Water is H₂O."
    ),
    q(
      "c2",
      "Which of the following is an example of a chemical change?",
      [
        { id: "a", text: "Melting ice" },
        { id: "b", text: "Boiling water" },
        { id: "c", text: "Rusting of iron" },
        { id: "d", text: "Dissolving sugar" },
      ],
      "c",
      "Rusting forms new substances, so it’s a chemical change."
    ),
    q(
      "c3",
      "The pH of a neutral solution is approximately...",
      [
        { id: "a", text: "0" },
        { id: "b", text: "7" },
        { id: "c", text: "14" },
        { id: "d", text: "1" },
      ],
      "b",
      "Neutral pH is 7 at standard conditions."
    ),
  ],
  mathematics: [
    q(
      "m1",
      "What is the value of 2^5?",
      [
        { id: "a", text: "25" },
        { id: "b", text: "32" },
        { id: "c", text: "16" },
        { id: "d", text: "64" },
      ],
      "b",
      "2^5 = 2×2×2×2×2 = 32."
    ),
    q(
      "m2",
      "Which of the following is a quadratic equation?",
      [
        { id: "a", text: "3x + 5 = 0" },
        { id: "b", text: "x^2 - 4 = 0" },
        { id: "c", text: "1/x = 2" },
        { id: "d", text: "sin(x) = 0" },
      ],
      "b",
      "A quadratic equation has x² as its highest power."
    ),
    q(
      "m3",
      "If f(x) = 3x, then f(4) = ...",
      [
        { id: "a", text: "7" },
        { id: "b", text: "10" },
        { id: "c", text: "12" },
        { id: "d", text: "16" },
      ],
      "c",
      "f(4) = 3×4 = 12."
    ),
  ],
  "computer-science": [
    q(
      "cs1",
      "Which data structure uses FIFO (First In, First Out)?",
      [
        { id: "a", text: "Stack" },
        { id: "b", text: "Queue" },
        { id: "c", text: "Tree" },
        { id: "d", text: "Graph" },
      ],
      "b",
      "Queues follow FIFO."
    ),
    q(
      "cs2",
      "What does the time complexity O(log n) typically indicate?",
      [
        { id: "a", text: "Linear growth" },
        { id: "b", text: "Logarithmic growth" },
        { id: "c", text: "Quadratic growth" },
        { id: "d", text: "Constant time always" },
      ],
      "b",
      "O(log n) indicates logarithmic scaling."
    ),
    q(
      "cs3",
      "Which of the following is a strongly typed language characteristic?",
      [
        { id: "a", text: "Type errors are caught at compile-time" },
        { id: "b", text: "Types can change during execution" },
        { id: "c", text: "No type checking is done" },
        { id: "d", text: "Variables are untyped" },
      ],
      "a",
      "Strong static typing catches many type errors early."
    ),
  ],
};

const SUBJECTS: Subject[] = [physics, chemistry, mathematics, computerScience];

export function getAllSubjects(): Subject[] {
  return SUBJECTS;
}

export function getSubjectQuiz(subjectKey: SubjectKey): SubjectQuiz {
  const subject = SUBJECTS.find((s) => s.key === subjectKey);
  if (!subject) throw new Error(`Unknown subject: ${subjectKey}`);
  return {
    subject,
    questions: dummy[subjectKey],
  };
}

