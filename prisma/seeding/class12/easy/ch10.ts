import type { Class12Question } from '../types.js';

const t = String.raw;

// Easy draft questions for Class 12 Mathematics, Chapter 10: Vector Algebra.
const C = 'Vector Algebra';
const TB = 'Vector basics, direction cosines and unit vectors';
const TP = 'Position vectors and section formula';
const TS = 'Scalar product and projection';
const TV = 'Vector product and area';

export const EASY_CH10: Class12Question[] = [
  {
    id: 'c12-vec-e11', chapter: C, topic: TB, type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The magnitude of the vector $3\hat{i} - 4\hat{j} + 12\hat{k}$ is`,
    options: [
      t`$19$`,
      t`$13$`,
      t`$169$`,
      t`$11$`,
    ],
    answer: t`Correct option: B) $13$. $|\vec{a}| = \sqrt{3^{2} + (-4)^{2} + 12^{2}} = \sqrt{169} = 13$. $169$ forgets the square root and $19$ adds the absolute values of the components.`,
  },
  {
    id: 'c12-vec-e12', chapter: C, topic: TB, type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The unit vector in the direction of $6\hat{i} - 2\hat{j} + 3\hat{k}$ is`,
    options: [
      t`$\frac{1}{49}(6\hat{i} - 2\hat{j} + 3\hat{k})$`,
      t`$\frac{1}{11}(6\hat{i} - 2\hat{j} + 3\hat{k})$`,
      t`$\frac{1}{\sqrt{7}}(6\hat{i} - 2\hat{j} + 3\hat{k})$`,
      t`$\frac{1}{7}(6\hat{i} - 2\hat{j} + 3\hat{k})$`,
    ],
    answer: t`Correct option: D) $\frac{1}{7}(6\hat{i} - 2\hat{j} + 3\hat{k})$. The magnitude is $\sqrt{36 + 4 + 9} = 7$, so the unit vector is $\frac{1}{7}(6\hat{i} - 2\hat{j} + 3\hat{k})$. $\frac{1}{49}$ divides by $|\vec{a}|^{2}$, and $\frac{1}{11}$ divides by the sum of the absolute values of the components.`,
  },
  {
    id: 'c12-vec-e13', chapter: C, topic: TB, type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The direction cosines of the vector $2\hat{i} - \hat{j} + 2\hat{k}$ are`,
    options: [
      t`$\frac{2}{3}, -\frac{1}{3}, \frac{2}{3}$`,
      t`$\frac{2}{9}, -\frac{1}{9}, \frac{2}{9}$`,
      t`$2, -1, 2$`,
      t`$\frac{2}{3}, \frac{1}{3}, \frac{2}{3}$`,
    ],
    answer: t`Correct option: A) $\frac{2}{3}, -\frac{1}{3}, \frac{2}{3}$. The magnitude is $\sqrt{4 + 1 + 4} = 3$, and the direction cosines are the components divided by $3$. $\frac{2}{9}, -\frac{1}{9}, \frac{2}{9}$ divides by $|\vec{a}|^{2}$, and the last option loses the sign of the $\hat{j}$ component.`,
  },
  {
    id: 'c12-vec-e14', chapter: C, topic: TB, type: 'mcq', complexity: 'easy', marks: 1,
    text: t`A vector has direction cosines $l = \frac{1}{2}$, $m = \frac{1}{\sqrt{2}}$ and $n$. The value of $n^{2}$ is`,
    options: [
      t`$\frac{1}{2}$`,
      t`$\frac{3}{4}$`,
      t`$\frac{1}{4}$`,
      t`$\frac{5}{4}$`,
    ],
    answer: t`Correct option: C) $\frac{1}{4}$. Since $l^{2} + m^{2} + n^{2} = 1$, $n^{2} = 1 - \frac{1}{4} - \frac{1}{2} = \frac{1}{4}$. $\frac{3}{4}$ subtracts only $l^{2}$, and $\frac{5}{4}$ adds the squares instead of subtracting them.`,
  },
  {
    id: 'c12-vec-e15', chapter: C, topic: TB, type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The vector $\overrightarrow{AB}$, where $A(2, -1, 3)$ and $B(5, 3, 1)$, is`,
    options: [
      t`$-3\hat{i} - 4\hat{j} + 2\hat{k}$`,
      t`$3\hat{i} + 4\hat{j} - 2\hat{k}$`,
      t`$7\hat{i} + 2\hat{j} + 4\hat{k}$`,
      t`$3\hat{i} + 4\hat{j} + 2\hat{k}$`,
    ],
    answer: t`Correct option: B) $3\hat{i} + 4\hat{j} - 2\hat{k}$. $\overrightarrow{AB}$ is the position vector of $B$ minus that of $A$, which is $(5-2)\hat{i} + (3+1)\hat{j} + (1-3)\hat{k}$. The first option is $\overrightarrow{BA}$ and the second adds the position vectors.`,
  },
  {
    id: 'c12-vec-e16', chapter: C, topic: TP, type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The position vector of the mid-point of the line segment joining the points with position vectors $4\hat{i} + 2\hat{j} - 6\hat{k}$ and $2\hat{i} - 4\hat{j} + 2\hat{k}$ is`,
    options: [
      t`$3\hat{i} - \hat{j} - 2\hat{k}$`,
      t`$6\hat{i} - 2\hat{j} - 4\hat{k}$`,
      t`$\hat{i} + 3\hat{j} - 4\hat{k}$`,
      t`$3\hat{i} - \hat{j} + 2\hat{k}$`,
    ],
    answer: t`Correct option: A) $3\hat{i} - \hat{j} - 2\hat{k}$. The mid-point is $\frac{\vec{a} + \vec{b}}{2} = \frac{6\hat{i} - 2\hat{j} - 4\hat{k}}{2} = 3\hat{i} - \hat{j} - 2\hat{k}$. The first option forgets to halve and the second halves the difference.`,
  },
  {
    id: 'c12-vec-e17', chapter: C, topic: TP, type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The point $R$ divides the line segment joining $P(3, -3, 0)$ and $Q(6, 3, 9)$ internally in the ratio $2 : 1$. The position vector of $R$ is`,
    options: [
      t`$4\hat{i} - \hat{j} + 3\hat{k}$`,
      t`$9\hat{i} + 9\hat{j} + 18\hat{k}$`,
      t`$\frac{9}{2}\hat{i} + \frac{9}{2}\hat{k}$`,
      t`$5\hat{i} + \hat{j} + 6\hat{k}$`,
    ],
    answer: t`Correct option: D) $5\hat{i} + \hat{j} + 6\hat{k}$. By the section formula $\vec{r} = \frac{2\vec{q} + 1\vec{p}}{3} = \frac{(15, 3, 18)}{3} = (5, 1, 6)$. The first option swaps the ratio to $1 : 2$, the second is the external division and the third is the mid-point.`,
  },
  {
    id: 'c12-vec-e18', chapter: C, topic: TP, type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The centroid of the triangle whose vertices have position vectors $\hat{i} + 2\hat{j} + 3\hat{k}$, $4\hat{i} - 2\hat{j}$ and $7\hat{i} + 3\hat{j} + 3\hat{k}$ is the point with position vector`,
    options: [
      t`$12\hat{i} + 3\hat{j} + 6\hat{k}$`,
      t`$6\hat{i} + \frac{3}{2}\hat{j} + 3\hat{k}$`,
      t`$4\hat{i} + \hat{j} + 2\hat{k}$`,
      t`$4\hat{i} + \hat{j} - 2\hat{k}$`,
    ],
    answer: t`Correct option: C) $4\hat{i} + \hat{j} + 2\hat{k}$. The centroid is $\frac{\vec{a} + \vec{b} + \vec{c}}{3} = \frac{12\hat{i} + 3\hat{j} + 6\hat{k}}{3} = 4\hat{i} + \hat{j} + 2\hat{k}$. The first option forgets to divide, and the second divides by $2$.`,
  },
  {
    id: 'c12-vec-e19', chapter: C, topic: TS, type: 'mcq', complexity: 'easy', marks: 1,
    text: t`If $\vec{a} = 2\hat{i} - \hat{j} + 3\hat{k}$ and $\vec{b} = \hat{i} + 4\hat{j} + 2\hat{k}$, then $\vec{a} \cdot \vec{b}$ is`,
    options: [
      t`$4$`,
      t`$12$`,
      t`$2\hat{i} - 4\hat{j} + 6\hat{k}$`,
      t`$8$`,
    ],
    answer: t`Correct option: A) $4$. $\vec{a} \cdot \vec{b} = 2(1) + (-1)(4) + 3(2) = 2 - 4 + 6 = 4$. $12$ ignores the negative sign of the middle product, and the vector option multiplies the components without adding them.`,
  },
  {
    id: 'c12-vec-e20', chapter: C, topic: TS, type: 'mcq', complexity: 'easy', marks: 1,
    text: t`If $|\vec{a}| = 5$, $|\vec{b}| = 2$ and $\vec{a} \cdot \vec{b} = 5$, then the angle between $\vec{a}$ and $\vec{b}$ is`,
    options: [
      t`$\frac{\pi}{6}$`,
      t`$\frac{\pi}{3}$`,
      t`$\frac{\pi}{4}$`,
      t`$\frac{\pi}{2}$`,
    ],
    answer: t`Correct option: B) $\frac{\pi}{3}$. $\cos\theta = \frac{\vec{a} \cdot \vec{b}}{|\vec{a}||\vec{b}|} = \frac{5}{10} = \frac{1}{2}$, so $\theta = \frac{\pi}{3}$. $\frac{\pi}{6}$ would need $\cos\theta = \frac{\sqrt{3}}{2}$.`,
  },
  {
    id: 'c12-vec-e21', chapter: C, topic: TS, type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The scalar projection of $\vec{a} = 3\hat{i} + \hat{j} + 5\hat{k}$ on $\vec{b} = 2\hat{i} - 2\hat{j} + \hat{k}$ is`,
    options: [
      t`$9$`,
      t`$27$`,
      t`$\frac{1}{3}$`,
      t`$3$`,
    ],
    answer: t`Correct option: D) $3$. The projection is $\frac{\vec{a} \cdot \vec{b}}{|\vec{b}|} = \frac{6 - 2 + 5}{3} = 3$. $9$ forgets to divide by $|\vec{b}|$, and $27$ multiplies by $|\vec{b}|$ instead of dividing.`,
  },
  {
    id: 'c12-vec-e22', chapter: C, topic: TV, type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The value of $(\hat{i} \times \hat{j}) \cdot \hat{k}$ is`,
    options: [
      t`$0$`,
      t`$-1$`,
      t`$1$`,
      t`$\hat{k}$`,
    ],
    answer: t`Correct option: C) $1$. Since $\hat{i} \times \hat{j} = \hat{k}$, we get $\hat{k} \cdot \hat{k} = 1$. $\hat{k}$ is a vector, but the dot product of two vectors is a scalar; $-1$ would correspond to $\hat{j} \times \hat{i}$.`,
  },
  {
    id: 'c12-vec-e23', chapter: C, topic: TV, type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The area of the triangle having $3\hat{i}$ and $4\hat{j}$ as its adjacent sides is`,
    options: [
      t`$6$ sq units`,
      t`$12$ sq units`,
      t`$7$ sq units`,
      t`$5$ sq units`,
    ],
    answer: t`Correct option: A) $6$ sq units. Area $= \frac{1}{2}|\vec{a} \times \vec{b}| = \frac{1}{2}|12\hat{k}| = 6$. $12$ is the area of the parallelogram, which forgets the factor $\frac{1}{2}$.`,
  },
  {
    id: 'c12-vec-e24', chapter: C, topic: TB, type: 'short', complexity: 'easy', marks: 2,
    text: t`Find the vector $\overrightarrow{PQ}$ for $P(1, -2, 3)$ and $Q(4, 2, -9)$, and find its magnitude.`,
    answer: t`$\overrightarrow{PQ} = 3\hat{i} + 4\hat{j} - 12\hat{k}$ and $|\overrightarrow{PQ}| = \sqrt{9 + 16 + 144} = 13$.`,
    steps: [
      { step: t`Finds $\overrightarrow{PQ} = 3\hat{i} + 4\hat{j} - 12\hat{k}$`, marks: 1 },
      { step: t`Finds the magnitude $13$`, marks: 1 },
    ],
  },
  {
    id: 'c12-vec-e25', chapter: C, topic: TP, type: 'short', complexity: 'easy', marks: 2,
    text: t`The position vectors of $A$ and $B$ are $2\hat{i} - 3\hat{j} + 4\hat{k}$ and $5\hat{i} + 3\hat{j} - 2\hat{k}$. Find the position vector of the point $R$ that divides $AB$ internally in the ratio $1 : 2$.`,
    answer: t`$\vec{r} = \frac{1\cdot\vec{b} + 2\cdot\vec{a}}{1 + 2} = \frac{(5\hat{i} + 3\hat{j} - 2\hat{k}) + (4\hat{i} - 6\hat{j} + 8\hat{k})}{3} = 3\hat{i} - \hat{j} + 2\hat{k}$.`,
    steps: [
      { step: t`Uses the internal section formula with $m : n = 1 : 2$`, marks: 1 },
      { step: t`Simplifies to $3\hat{i} - \hat{j} + 2\hat{k}$`, marks: 1 },
    ],
  },
  {
    id: 'c12-vec-e26', chapter: C, topic: TS, type: 'short', complexity: 'easy', marks: 2,
    text: t`Find $\vec{a} \cdot \vec{b}$ for $\vec{a} = 2\hat{i} + 3\hat{j} - \hat{k}$ and $\vec{b} = \hat{i} - 2\hat{j} + 4\hat{k}$. Is the angle between them acute or obtuse?`,
    answer: t`$\vec{a} \cdot \vec{b} = 2(1) + 3(-2) + (-1)(4) = 2 - 6 - 4 = -8$. Since $\cos\theta = \frac{\vec{a} \cdot \vec{b}}{|\vec{a}||\vec{b}|} < 0$, the angle is obtuse.`,
    steps: [
      { step: t`Finds $\vec{a} \cdot \vec{b} = -8$`, marks: 1 },
      { step: t`Concludes the angle is obtuse because the product is negative`, marks: 1 },
    ],
  },
  {
    id: 'c12-vec-e27', chapter: C, topic: TV, type: 'short', complexity: 'easy', marks: 2,
    text: t`Find $\vec{a} \times \vec{b}$ for $\vec{a} = \hat{i} + \hat{j} + \hat{k}$ and $\vec{b} = \hat{i} - \hat{j} + \hat{k}$.`,
    answer: t`$\vec{a} \times \vec{b} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 1 & 1 & 1 \\ 1 & -1 & 1 \end{vmatrix} = (1 + 1)\hat{i} - (1 - 1)\hat{j} + (-1 - 1)\hat{k} = 2\hat{i} - 2\hat{k}$.`,
    steps: [
      { step: t`Sets up the determinant with the components of $\vec{a}$ and $\vec{b}$`, marks: 1 },
      { step: t`Expands to get $2\hat{i} - 2\hat{k}$`, marks: 1 },
    ],
  },
  {
    id: 'c12-vec-e28', chapter: C, topic: TB, type: 'short', complexity: 'easy', marks: 2,
    text: t`Find the sum of the vectors $\vec{a} = 2\hat{i} - \hat{j} + 3\hat{k}$ and $\vec{b} = -\hat{i} + 4\hat{j} - \hat{k}$, and a unit vector along the sum.`,
    answer: t`$\vec{a} + \vec{b} = \hat{i} + 3\hat{j} + 2\hat{k}$ with magnitude $\sqrt{1 + 9 + 4} = \sqrt{14}$, so the unit vector is $\frac{1}{\sqrt{14}}(\hat{i} + 3\hat{j} + 2\hat{k})$.`,
    steps: [
      { step: t`Adds the vectors to get $\hat{i} + 3\hat{j} + 2\hat{k}$`, marks: 1 },
      { step: t`Divides by the magnitude $\sqrt{14}$ to get the unit vector`, marks: 1 },
    ],
  },
];
