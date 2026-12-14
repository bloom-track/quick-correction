import type { Class12Question } from '../types.js';

const t = String.raw;

// Easy draft questions for Class 12 Mathematics, Chapter 08: Application of Integrals.
const C = 'Application of Integrals';
const U = 'Area under simple curves';
const B = 'Area bounded by a curve and lines';

export const EASY_CH08: Class12Question[] = [
  {
    id: 'c12-aoi-e11', chapter: C, topic: U, type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The area of the region bounded by the curve $y = x^{3}$, the x-axis and the lines $x = 0$ and $x = 2$ is`,
    options: [
      t`$8$ sq units`,
      t`$4$ sq units`,
      t`$16$ sq units`,
      t`$2$ sq units`,
    ],
    answer: t`Correct option: B) $4$ sq units. Area $= \int_{0}^{2} x^{3} \, dx = \left[\frac{x^{4}}{4}\right]_{0}^{2} = 4$. $16$ forgets to divide by $4$, and $8$ is just the height of the curve at $x = 2$.`,
  },
  {
    id: 'c12-aoi-e12', chapter: C, topic: U, type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The area of the region bounded by the curve $y = e^{x}$, the x-axis and the lines $x = 0$ and $x = 2$ is`,
    options: [
      t`$e^{2}$ sq units`,
      t`$1 + e^{2}$ sq units`,
      t`$- \frac{1}{2} + \frac{e^{2}}{2}$ sq units`,
      t`$-1 + e^{2}$ sq units`,
    ],
    answer: t`Correct option: D) $-1 + e^{2}$ sq units. Area $= \int_{0}^{2} e^{x} \, dx = [e^{x}]_{0}^{2} = e^{2} - 1$. $e^{2}$ forgets the lower limit, and $\frac{e^{2}-1}{2}$ wrongly divides by the upper limit $2$.`,
  },
  {
    id: 'c12-aoi-e13', chapter: C, topic: U, type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The area of the region bounded by the curve $y = \cos x$, the x-axis and the lines $x = 0$ and $x = \frac{\pi}{2}$ is`,
    options: [
      t`$1$ sq units`,
      t`$2$ sq units`,
      t`$\frac{1}{2}$ sq units`,
      t`$\frac{\pi}{2}$ sq units`,
    ],
    answer: t`Correct option: A) $1$ sq units. Area $= \int_{0}^{\pi/2} \cos x \, dx = [\sin x]_{0}^{\pi/2} = 1$. $2$ doubles the area, and $\frac{\pi}{2}$ is the upper limit itself.`,
  },
  {
    id: 'c12-aoi-e14', chapter: C, topic: U, type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The area enclosed by the ellipse $\frac{x^{2}}{9} + \frac{y^{2}}{4} = 1$ is`,
    options: [
      t`$3 \pi$ sq units`,
      t`$12 \pi$ sq units`,
      t`$6 \pi$ sq units`,
      t`$36 \pi$ sq units`,
    ],
    answer: t`Correct option: C) $6 \pi$ sq units. For the ellipse $\frac{x^{2}}{a^{2}} + \frac{y^{2}}{b^{2}} = 1$ the area is $\pi a b$, with $a = 3$ and $b = 2$, so the area is $6\pi$. $36\pi$ uses $a^{2}b^{2}$, and $12\pi$ is twice the correct value.`,
  },
  {
    id: 'c12-aoi-e15', chapter: C, topic: U, type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The area of the region bounded by the curve $y = \frac{1}{x}$, the x-axis and the lines $x = 1$ and $x = e^{3}$ is`,
    options: [
      t`$e^{3}$ sq units`,
      t`$3$ sq units`,
      t`$-1 + e^{3}$ sq units`,
      t`$\frac{1}{3}$ sq units`,
    ],
    answer: t`Correct option: B) $3$ sq units. Area $= \int_{1}^{e^{3}} \frac{1}{x} \, dx = [\ln x]_{1}^{e^{3}} = 3$. $e^{3}$ is the upper limit itself, and $e^{3} - 1$ comes from treating $\frac{1}{x}$ as an exponential.`,
  },
  {
    id: 'c12-aoi-e16', chapter: C, topic: B, type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The area of the region bounded by the parabola $y^{2} = 16x$ and the line $x = 4$ is`,
    options: [
      t`$\frac{128}{3}$ sq units`,
      t`$\frac{64}{3}$ sq units`,
      t`$\frac{256}{3}$ sq units`,
      t`$64$ sq units`,
    ],
    answer: t`Correct option: A) $\frac{128}{3}$ sq units. The region is symmetric about the x-axis, so area $= 2\int_{0}^{4} 4\sqrt{x} \, dx = 2 \times 4 \times \frac{2}{3} \times 8 = \frac{128}{3}$. $\frac{64}{3}$ is only the part above the x-axis.`,
  },
  {
    id: 'c12-aoi-e17', chapter: C, topic: B, type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The area of the region enclosed between the curves $y = x$ and $y = x^{2}$ is`,
    options: [
      t`$\frac{1}{3}$ sq units`,
      t`$\frac{1}{2}$ sq units`,
      t`$\frac{5}{6}$ sq units`,
      t`$\frac{1}{6}$ sq units`,
    ],
    answer: t`Correct option: D) $\frac{1}{6}$ sq units. The curves meet at $x = 0$ and $x = 1$, with the line above the parabola, so area $= \int_{0}^{1} (x - x^{2}) \, dx = \frac{1}{2} - \frac{1}{3} = \frac{1}{6}$. $\frac{1}{2}$ is the area under the line only.`,
  },
  {
    id: 'c12-aoi-e18', chapter: C, topic: U, type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The area of the region bounded by the curve $y = |x|$, the x-axis and the lines $x = -2$ and $x = 2$ is`,
    options: [
      t`$2$ sq units`,
      t`$8$ sq units`,
      t`$4$ sq units`,
      t`$0$ sq units`,
    ],
    answer: t`Correct option: C) $4$ sq units. The region is symmetric about the y-axis, so area $= 2\int_{0}^{2} x \, dx = 2 \times 2 = 4$. $0$ comes from integrating $x$ over $[-2, 2]$ without taking the absolute value, and $2$ counts only one half.`,
  },
  {
    id: 'c12-aoi-e19', chapter: C, topic: U, type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The area of the region bounded by the curve $y = \sin x$, the x-axis and the lines $x = 0$ and $x = \pi$ is`,
    options: [
      t`$2$ sq units`,
      t`$0$ sq units`,
      t`$1$ sq units`,
      t`$\pi$ sq units`,
    ],
    answer: t`Correct option: A) $2$ sq units. Area $= \int_{0}^{\pi} \sin x \, dx = [-\cos x]_{0}^{\pi} = 1 + 1 = 2$. $0$ is a sign slip in $-\cos \pi + \cos 0$, and $1$ is the area over $[0, \frac{\pi}{2}]$ only.`,
  },
  {
    id: 'c12-aoi-e20', chapter: C, topic: U, type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The area of the region bounded by the curve $y = x^{2} + 1$, the x-axis and the lines $x = 0$ and $x = 3$ is`,
    options: [
      t`$9$ sq units`,
      t`$12$ sq units`,
      t`$10$ sq units`,
      t`$30$ sq units`,
    ],
    answer: t`Correct option: B) $12$ sq units. Area $= \int_{0}^{3} (x^{2} + 1) \, dx = \left[\frac{x^{3}}{3} + x\right]_{0}^{3} = 9 + 3 = 12$. $9$ leaves out the $+1$ term, and $10$ is the height of the curve at $x = 3$.`,
  },
  {
    id: 'c12-aoi-e21', chapter: C, topic: B, type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The area of the region enclosed between the line $y = 2x$ and the parabola $y = x^{2}$ is`,
    options: [
      t`$\frac{8}{3}$ sq units`,
      t`$4$ sq units`,
      t`$\frac{2}{3}$ sq units`,
      t`$\frac{4}{3}$ sq units`,
    ],
    answer: t`Correct option: D) $\frac{4}{3}$ sq units. The curves meet at $x = 0$ and $x = 2$, with the line above the parabola, so area $= \int_{0}^{2} (2x - x^{2}) \, dx = 4 - \frac{8}{3} = \frac{4}{3}$. $4$ is the area under the line alone.`,
  },
  {
    id: 'c12-aoi-e22', chapter: C, topic: B, type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The area of the region in the first quadrant enclosed between the curves $y = x$ and $y = x^{3}$ is`,
    options: [
      t`$\frac{1}{2}$ sq units`,
      t`$\frac{3}{4}$ sq units`,
      t`$\frac{1}{4}$ sq units`,
      t`$\frac{1}{12}$ sq units`,
    ],
    answer: t`Correct option: C) $\frac{1}{4}$ sq units. In the first quadrant the curves meet at $x = 0$ and $x = 1$, so area $= \int_{0}^{1} (x - x^{3}) \, dx = \frac{1}{2} - \frac{1}{4} = \frac{1}{4}$. $\frac{1}{2}$ is the area under the line alone.`,
  },
  {
    id: 'c12-aoi-e23', chapter: C, topic: U, type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The area of the region bounded by the curve $y = \sec^{2} x$, the x-axis and the lines $x = 0$ and $x = \frac{\pi}{3}$ is`,
    options: [
      t`$\sqrt{3}$ sq units`,
      t`$\frac{\sqrt{3}}{2}$ sq units`,
      t`$3$ sq units`,
      t`$\frac{\sqrt{3}}{3}$ sq units`,
    ],
    answer: t`Correct option: A) $\sqrt{3}$ sq units. Area $= \int_{0}^{\pi/3} \sec^{2} x \, dx = [\tan x]_{0}^{\pi/3} = \sqrt{3}$. $\frac{\sqrt{3}}{2}$ uses $\sin \frac{\pi}{3}$ and $\frac{\sqrt{3}}{3}$ uses $\tan \frac{\pi}{6}$ instead of $\tan \frac{\pi}{3}$.`,
  },
  {
    id: 'c12-aoi-e24', chapter: C, topic: U, type: 'short', complexity: 'easy', marks: 2,
    text: t`Using integration, find the area of the region bounded by the line $y = 5x$, the x-axis and the lines $x = 1$ and $x = 3$.`,
    answer: t`Area $= \int_{1}^{3} 5x \, dx = \frac{5}{2}[x^{2}]_{1}^{3} = \frac{5}{2}(9 - 1) = 20$ sq units.`,
    steps: [
      { step: t`Writes the area as $\int_{1}^{3} 5x \, dx$`, marks: 1 },
      { step: t`Integrates and applies the limits to get $20$ sq units`, marks: 1 },
    ],
  },
  {
    id: 'c12-aoi-e25', chapter: C, topic: B, type: 'short', complexity: 'easy', marks: 2,
    text: t`Using integration, find the area of the region bounded by the line $y = 6 - 2x$ and the coordinate axes.`,
    answer: t`The line meets the axes at $(3, 0)$ and $(0, 6)$. Area $= \int_{0}^{3} (6 - 2x) \, dx = [6x - x^{2}]_{0}^{3} = 18 - 9 = 9$ sq units.`,
    steps: [
      { step: t`Finds the limits $x = 0$ to $x = 3$ from the x-intercept and sets up the integral`, marks: 1 },
      { step: t`Evaluates it to get $9$ sq units`, marks: 1 },
    ],
  },
  {
    id: 'c12-aoi-e26', chapter: C, topic: U, type: 'short', complexity: 'easy', marks: 2,
    text: t`Find the area of the region bounded by the curve $y = \dfrac{1}{1 + x^{2}}$, the x-axis and the lines $x = 0$ and $x = 1$.`,
    answer: t`Area $= \int_{0}^{1} \frac{dx}{1 + x^{2}} = [\tan^{-1} x]_{0}^{1} = \frac{\pi}{4} - 0 = \frac{\pi}{4}$ sq units.`,
    steps: [
      { step: t`Writes the area as $\int_{0}^{1} \frac{dx}{1 + x^{2}}$ and integrates to $\tan^{-1} x$`, marks: 1 },
      { step: t`Applies the limits to get $\frac{\pi}{4}$ sq units`, marks: 1 },
    ],
  },
  {
    id: 'c12-aoi-e27', chapter: C, topic: U, type: 'short', complexity: 'easy', marks: 2,
    text: t`Using horizontal strips, find the area of the region bounded by the line $x = 2y$, the y-axis and the lines $y = 1$ and $y = 4$.`,
    answer: t`Area $= \int_{1}^{4} 2y \, dy = [y^{2}]_{1}^{4} = 16 - 1 = 15$ sq units.`,
    steps: [
      { step: t`Writes the area as $\int_{1}^{4} x \, dy = \int_{1}^{4} 2y \, dy$`, marks: 1 },
      { step: t`Integrates and applies the limits to get $15$ sq units`, marks: 1 },
    ],
  },
  {
    id: 'c12-aoi-e28', chapter: C, topic: U, type: 'short', complexity: 'easy', marks: 2,
    text: t`Find the area of the region in the first quadrant enclosed by the circle $x^{2} + y^{2} = 9$.`,
    answer: t`Area $= \int_{0}^{3} \sqrt{9 - x^{2}} \, dx = \left[\frac{x}{2}\sqrt{9 - x^{2}} + \frac{9}{2}\sin^{-1}\frac{x}{3}\right]_{0}^{3} = \frac{9}{2} \times \frac{\pi}{2} = \frac{9\pi}{4}$ sq units.`,
    steps: [
      { step: t`Writes the area as $\int_{0}^{3} \sqrt{9 - x^{2}} \, dx$ and uses the standard integral`, marks: 1 },
      { step: t`Applies the limits to get $\frac{9\pi}{4}$ sq units`, marks: 1 },
    ],
  },
];
