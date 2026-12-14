import type { Class12Question } from '../types.js';

const t = String.raw;
const C = 'Determinants';
const EVD = 'Evaluating determinants';
const MCA = 'Minors, cofactors and adjoint';
const INV = 'Inverse of a matrix and its properties';
const SOL = 'Solving linear equations by the matrix method';
const ARE = 'Area of a triangle using determinants';

/** LaTeX bmatrix from rows (use inside $...$). */
const m = (...rows: (string | number)[][]): string =>
  '\\begin{bmatrix} ' + rows.map((r) => r.join(' & ')).join(' \\\\ ') + ' \\end{bmatrix}';
/** LaTeX vmatrix (a determinant) from rows. */
const v = (...rows: (string | number)[][]): string =>
  '\\begin{vmatrix} ' + rows.map((r) => r.join(' & ')).join(' \\\\ ') + ' \\end{vmatrix}';

function mc(n: number, topic: string, text: string, options: string[], correct: number, why: string): Class12Question {
  const L = 'ABCD'[correct];
  return { id: `c12-det-ee${String(n).padStart(2, '0')}`, chapter: C, topic, type: 'mcq', complexity: 'easy', marks: 1, text, options, answer: `Correct option: ${L}) ${options[correct]}. ${why}` };
}
function sh(n: number, topic: string, text: string, answer: string, steps: [string, number][]): Class12Question {
  return { id: `c12-det-ee${String(n).padStart(2, '0')}`, chapter: C, topic, type: 'short', complexity: 'easy', marks: 2, text, answer, steps: steps.map(([step, marks]) => ({ step, marks })) };
}

export const EASY_CH04: Class12Question[] = [
  mc(1, EVD, t`The value of the determinant $${v([3, -2], [5, 4])}$ is`,
    ['$2$', '$22$', '$-22$', '$12$'], 1,
    t`$3 \times 4 - (-2) \times 5 = 12 + 10 = 22$. (Forgetting the sign of $-2$ gives $2$.)`),
  mc(2, EVD, t`The value of $${v([1, 2, 3], [0, 4, 5], [0, 0, 6])}$ is`,
    ['$11$', '$0$', '$24$', '$30$'], 2,
    t`The determinant is upper triangular, so it equals the product of the diagonal entries: $1 \times 4 \times 6 = 24$.`),
  mc(3, EVD, t`If $A$ is a square matrix of order $3$ and $|A| = 5$, then $|3A|$ equals`,
    ['$135$', '$15$', '$45$', '$405$'], 0,
    t`$|kA| = k^{n}|A|$ for a matrix of order $n$, so $|3A| = 3^{3} \times 5 = 135$.`),
  mc(4, MCA, t`For $A = ${m([2, -1, 3], [4, 5, 0], [1, 2, -2])}$, the cofactor of the element $a_{21}$ is`,
    ['$-4$', '$-2$', '$6$', '$4$'], 3,
    t`The minor $M_{21} = ${v([-1, 3], [2, -2])} = 2 - 6 = -4$, so the cofactor is $C_{21} = (-1)^{2+1}M_{21} = 4$.`),
  mc(5, MCA, t`The adjoint of the matrix $${m([3, 4], [2, 5])}$ is`,
    [`$${m([5, 4], [2, 3])}$`, `$${m([5, -4], [-2, 3])}$`, `$${m([3, -4], [-2, 5])}$`, `$${m([-5, 4], [2, -3])}$`], 1,
    t`For a $2 \times 2$ matrix, interchange the diagonal entries and change the signs of the other two: $${m([5, -4], [-2, 3])}$.`),
  mc(6, MCA, t`If $A$ is a square matrix of order $3$ with $|A| = 5$, then $|\operatorname{adj} A|$ equals`,
    ['$5$', '$10$', '$25$', '$125$'], 2,
    t`$|\operatorname{adj} A| = |A|^{n-1} = 5^{2} = 25$. ($125$ would be $|A|^{3}$.)`),
  mc(7, INV, t`If $A$ is an invertible matrix with $|A| = -5$, then $|A^{-1}|$ equals`,
    ['$5$', '$-5$', t`$\dfrac{1}{5}$`, t`$-\dfrac{1}{5}$`], 3,
    t`$|A^{-1}| = \dfrac{1}{|A|} = -\dfrac{1}{5}$.`),
  mc(8, SOL, t`The system $2x + 3y = 7$, $x - y = 1$ is written as $AX = B$. Then $|A|$ equals`,
    ['$-5$', '$5$', '$-1$', '$1$'], 0,
    t`$A = ${m([2, 3], [1, -1])}$, so $|A| = 2(-1) - 3(1) = -5$.`),
  mc(9, ARE, t`The area of the triangle with vertices $(0, 0)$, $(4, 0)$ and $(0, 6)$ is`,
    ['$24$ sq. units', '$10$ sq. units', '$12$ sq. units', '$6$ sq. units'], 2,
    t`Area $= \dfrac{1}{2}\left|${v([0, 0, 1], [4, 0, 1], [0, 6, 1])}\right| = \dfrac{1}{2}|24| = 12$ sq. units.`),
  mc(10, ARE, t`The points $(1, 2)$, $(3, 4)$ and $(5, k)$ are collinear when $k$ equals`,
    ['$6$', '$5$', '$7$', '$8$'], 0,
    t`Collinear points give area $0$: $1(4 - k) + 3(k - 2) + 5(2 - 4) = 2k - 12 = 0$, so $k = 6$.`),

  sh(11, EVD, t`Evaluate $${v([1, 0, 2], [3, 4, 0], [5, 6, 7])}$.`,
    t`Expanding along the first row: $1(28 - 0) - 0 + 2(18 - 20) = 28 - 4 = 24$.`,
    [['Expands along a row with the correct signs', 1], ['Gets 24', 1]]),
  sh(12, MCA, t`For $A = ${m([3, 2, 1], [4, 0, 5], [6, 7, 8])}$, find the minor $M_{12}$ and the cofactor $C_{12}$.`,
    t`$M_{12} = ${v([4, 5], [6, 8])} = 32 - 30 = 2$ and $C_{12} = (-1)^{1+2}M_{12} = -2$.`,
    [['Deletes row 1 and column 2 and finds M12 = 2', 1], ['Applies the sign to get C12 = -2', 1]]),
  sh(13, ARE, t`Using determinants, find the area of the triangle with vertices $(-1, 2)$, $(3, 2)$ and $(1, 6)$.`,
    t`Area $= \dfrac{1}{2}\left|${v([-1, 2, 1], [3, 2, 1], [1, 6, 1])}\right| = \dfrac{1}{2}|16| = 8$ sq. units.`,
    [['Writes the area determinant with the correct entries', 1], ['Evaluates it to get 8 sq. units', 1]]),
  sh(14, SOL, t`Solve $x + 2y = 8$ and $3x - y = 3$ by the matrix method.`,
    t`$A = ${m([1, 2], [3, -1])}$, $|A| = -7 \neq 0$, $A^{-1} = -\dfrac{1}{7}${m([-1, -2], [-3, 1])}$. Then $X = A^{-1}B = -\dfrac{1}{7}${m([-14], [-21])}$ gives $x = 2$, $y = 3$.`,
    [['Writes AX = B and finds A^-1', 1], ['Computes X = A^-1 B to get x = 2, y = 3', 1]]),
];
