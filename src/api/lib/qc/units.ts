/**
 * Marks per unit on the CBSE 80-mark Mathematics paper, from the board's
 * 2026-27 curriculum documents, and the planner that decides how many questions
 * of each section every unit gets so the paper adds up to exactly those marks.
 */
export type Unit = { name: string; marks: number; chapters: string[] };

/** Keyed by class and subject name, as they are in the curriculum tree. CBSE only. */
const UNITS: Record<string, Unit[]> = {
  'Class 10|Mathematics (Standard)': [
    { name: 'Number Systems', marks: 6, chapters: ['Real Numbers'] },
    { name: 'Algebra', marks: 20, chapters: ['Polynomials', 'Pair of Linear Equations', 'Quadratic Equations', 'Arithmetic Progressions'] },
    { name: 'Coordinate Geometry', marks: 6, chapters: ['Coordinate Geometry'] },
    { name: 'Geometry', marks: 15, chapters: ['Triangles', 'Circles'] },
    { name: 'Trigonometry', marks: 12, chapters: ['Trigonometry'] },
    { name: 'Mensuration', marks: 10, chapters: ['Areas Related to Circles', 'Surface Areas and Volumes'] },
    { name: 'Statistics and Probability', marks: 11, chapters: ['Statistics', 'Probability'] },
  ],
  'Class 12|Mathematics': [
    { name: 'Relations and Functions', marks: 8, chapters: ['Relations and Functions', 'Inverse Trigonometric Functions'] },
    { name: 'Algebra', marks: 10, chapters: ['Matrices', 'Determinants'] },
    { name: 'Calculus', marks: 35, chapters: ['Continuity and Differentiability', 'Application of Derivatives', 'Integrals', 'Application of Integrals', 'Differential Equations'] },
    { name: 'Vectors and Three-dimensional Geometry', marks: 14, chapters: ['Vector Algebra', 'Three Dimensional Geometry'] },
    { name: 'Linear Programming', marks: 5, chapters: ['Linear Programming'] },
    { name: 'Probability', marks: 8, chapters: ['Probability'] },
  ],
};

export function unitsFor(board: string, cls: string, subject: string): Unit[] | null {
  return board.startsWith('CBSE') ? UNITS[`${cls}|${subject}`] ?? null : null;
}

export type SectionNeed = {
  count: number;
  marksEach: number;
  /** Per unit: how many questions the bank can supply for this section. */
  available: number[];
  /** Per unit: how often past papers asked it in this section. */
  weight: number[];
};

/**
 * How many questions each unit gets in each section (`plan[section][unit]`), so
 * that every unit totals its marks exactly. Null when the bank cannot do it.
 */
export function planUnits(units: Unit[], sections: SectionNeed[], r: () => number): number[][] | null {
  // Big questions are the hardest to fit, so they are placed first.
  const order = sections.map((_, i) => i).sort((a, b) => sections[b].marksEach - sections[a].marksEach);
  for (let attempt = 0; attempt < 500; attempt++) {
    const owed = units.map((u) => u.marks);
    const plan = sections.map(() => units.map(() => 0));
    const done = order.every((i) => {
      const s = sections[i];
      for (let k = 0; k < s.count; k++) {
        const odds = units.map((_, u) => (owed[u] >= s.marksEach && plan[i][u] < s.available[u] ? s.weight[u] * owed[u] : 0));
        const total = odds.reduce((n, v) => n + v, 0);
        if (!total) return false;
        let at = r() * total;
        let u = odds.findIndex((v) => v > 0 && (at -= v) < 0);
        if (u < 0) u = odds.findIndex((v) => v > 0);
        plan[i][u]++;
        owed[u] -= s.marksEach;
      }
      return true;
    });
    if (done && owed.every((m) => m === 0)) return plan;
  }
  return null;
}
