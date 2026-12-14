import type { Class12Question } from '../types.js';

const t = String.raw;
const C = 'Matrices';
const T1 = 'Order, types and equality of matrices';
const T2 = 'Matrix operations';
const T3 = 'Transpose, symmetric and skew-symmetric matrices';
const T4 = 'Invertible matrices and matrix equations';

/** LaTeX bmatrix from rows (use inside $...$). */
const m = (...rows: (string | number)[][]): string =>
  '\\begin{bmatrix} ' + rows.map((r) => r.join(' & ')).join(' \\\\ ') + ' \\end{bmatrix}';

function mc(n: number, topic: string, text: string, options: string[], correct: number, why: string): Class12Question {
  const L = 'ABCD'[correct];
  return { id: `c12-mat-ee${String(n).padStart(2, '0')}`, chapter: C, topic, type: 'mcq', complexity: 'easy', marks: 1, text, options, answer: `Correct option: ${L}) ${options[correct]}. ${why}` };
}
function sh(n: number, topic: string, text: string, answer: string, steps: [string, number][]): Class12Question {
  return { id: `c12-mat-ee${String(n).padStart(2, '0')}`, chapter: C, topic, type: 'short', complexity: 'easy', marks: 2, text, answer, steps: steps.map(([step, marks]) => ({ step, marks })) };
}

export const EASY_CH03: Class12Question[] = [
  mc(1, T1, t`For the $2 \times 2$ matrix $A = [a_{ij}]$ with $a_{ij} = 2i - j$, the sum of all the entries of $A$ is`,
    ['$4$', '$8$', '$3$', '$6$'], 3,
    t`$a_{11} = 1$, $a_{12} = 0$, $a_{21} = 3$, $a_{22} = 2$, and $1 + 0 + 3 + 2 = 6$.`),
  mc(2, T1, t`If $${m(['x + 2', 3], [4, 'y - 1'])} = ${m([5, 3], [4, 6])}$, then $x + y$ equals`,
    ['$8$', '$9$', '$10$', '$12$'], 2,
    t`Equal matrices have equal corresponding entries, so $x + 2 = 5$ gives $x = 3$ and $y - 1 = 6$ gives $y = 7$. Hence $x + y = 10$.`),
  mc(3, T2, t`If $A = ${m([1, 2], [3, 4])}$ and $B = ${m([0, 1], [1, 0])}$, then $AB$ equals`,
    [`$${m([2, 1], [4, 3])}$`, `$${m([3, 4], [1, 2])}$`, `$${m([0, 2], [3, 0])}$`, `$${m([1, 3], [3, 4])}$`], 0,
    t`Row by column: $AB = ${m(['1(0) + 2(1)', '1(1) + 2(0)'], ['3(0) + 4(1)', '3(1) + 4(0)'])} = ${m([2, 1], [4, 3])}$. (The second option is $BA$, the third multiplies entry by entry.)`),
  mc(4, T2, t`If $A = ${m([1, 0], [2, -1])}$ and $B = ${m([2, 1], [0, 3])}$, then $2A - 3B$ equals`,
    [`$${m([8, 3], [4, 7])}$`, `$${m([-4, -3], [4, -11])}$`, `$${m([-1, -2], [6, -9])}$`, `$${m([-4, 3], [4, -11])}$`], 1,
    t`$2A = ${m([2, 0], [4, -2])}$ and $3B = ${m([6, 3], [0, 9])}$, so $2A - 3B = ${m([-4, -3], [4, -11])}$.`),
  mc(5, T2, t`If $A$ is a matrix of order $4 \times 3$ and $B$ is a matrix of order $3 \times 5$, then the order of $(AB)'$ is`,
    [t`$4 \times 5$`, t`$3 \times 3$`, 'not defined', t`$5 \times 4$`], 3,
    t`$AB$ is defined and has order $4 \times 5$, so its transpose $(AB)'$ has order $5 \times 4$.`),
  mc(6, T2, t`If $A = ${m([1, 1], [0, 1])}$, then $A^{2}$ equals`,
    [`$${m([1, 2], [0, 1])}$`, `$${m([1, 1], [0, 1])}$`, `$${m([1, 0], [0, 1])}$`, `$${m([2, 2], [0, 2])}$`], 0,
    t`$A^{2} = A \cdot A = ${m(['1 + 0', '1 + 1'], ['0 + 0', '0 + 1'])} = ${m([1, 2], [0, 1])}$.`),
  mc(7, T3, t`If $${m([0, 4, 'a'], [-4, 0, -7], [3, 7, 0])}$ is a skew-symmetric matrix, then $a$ equals`,
    ['$3$', '$0$', '$-3$', '$7$'], 2,
    t`In a skew-symmetric matrix $a_{ij} = -a_{ji}$, so $a_{13} = -a_{31} = -3$.`),
  mc(8, T3, t`If $A = ${m([3, 1], [4, 2])}$, then the entry in the first row and second column of $A - A'$ is`,
    ['$3$', '$-3$', '$5$', '$0$'], 1,
    t`$A' = ${m([3, 4], [1, 2])}$, so $A - A' = ${m([0, -3], [3, 0])}$ and the required entry is $1 - 4 = -3$.`),
  mc(9, T4, t`The inverse of the matrix $A = ${m([5, 2], [7, 3])}$ is`,
    [`$${m([3, -2], [-7, 5])}$`, `$${m([3, 2], [7, 5])}$`, `$${m([-3, 2], [7, -5])}$`, `$${m([5, -2], [-7, 3])}$`], 0,
    t`$|A| = 15 - 14 = 1$. Swap the diagonal entries and change the signs of the others: $A^{-1} = ${m([3, -2], [-7, 5])}$.`),
  mc(10, T4, t`The matrix $A = ${m(['k', 2], [3, 6])}$ is not invertible when $k$ equals`,
    ['$0$', '$2$', '$1$', '$-1$'], 2,
    t`$A$ has no inverse when $|A| = 0$. Here $|A| = 6k - 6$, which is $0$ for $k = 1$.`),

  sh(11, T1, t`Construct the $2 \times 2$ matrix $A = [a_{ij}]$ whose elements are given by $a_{ij} = 3i - j$.`,
    t`$a_{11} = 2$, $a_{12} = 1$, $a_{21} = 5$, $a_{22} = 4$, so $A = ${m([2, 1], [5, 4])}$.`,
    [['Substitutes into a_ij = 3i - j for the four entries', 1], ['Writes the matrix correctly', 1]]),
  sh(12, T2, t`Find the matrix $X$ if $X + ${m([1, 2], [3, 4])} = ${m([5, 0], [2, 7])}$.`,
    t`$X = ${m([5, 0], [2, 7])} - ${m([1, 2], [3, 4])} = ${m([4, -2], [-1, 3])}$.`,
    [['Writes X as the difference of the two matrices', 1], ['Subtracts entry by entry correctly', 1]]),
  sh(13, T3, t`Express $A = ${m([3, 5], [1, -1])}$ as the sum of a symmetric matrix and a skew-symmetric matrix.`,
    t`$A' = ${m([3, 1], [5, -1])}$. Symmetric part $P = \dfrac{1}{2}(A + A') = ${m([3, 3], [3, -1])}$ and skew-symmetric part $Q = \dfrac{1}{2}(A - A') = ${m([0, 2], [-2, 0])}$, and $A = P + Q$.`,
    [["Finds the symmetric part (A + A')/2", 1], ["Finds the skew-symmetric part (A - A')/2 and writes A = P + Q", 1]]),
  sh(14, T4, t`Find the inverse of the matrix $A = ${m([2, 3], [1, 4])}$.`,
    t`$|A| = 8 - 3 = 5 \neq 0$, so $A^{-1}$ exists and $A^{-1} = \dfrac{1}{5}${m([4, -3], [-1, 2])}$.`,
    [['Finds |A| = 5, non-zero', 1], ['Writes A^-1 = (1/5)[[4, -3], [-1, 2]]', 1]]),
];
