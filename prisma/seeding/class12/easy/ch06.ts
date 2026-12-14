import type { Class12Question } from '../types.js';

const t = String.raw;

const C = 'Application of Derivatives';
const RATE = 'Rate of change';
const INCDEC = 'Increasing and decreasing functions';
const MAXMIN = 'Maxima and minima';
const OPT = 'Optimisation word problems';

function mc(n: number, topic: string, text: string, options: string[], idx: number, why: string): Class12Question {
  return {
    id: `c12-aod-e${n}`, chapter: C, topic, type: 'mcq', complexity: 'easy', marks: 1, text, options,
    answer: `Correct option: ${'ABCD'[idx]}) ${options[idx]}. ${why}`,
  };
}

function sh(n: number, topic: string, text: string, answer: string, steps: [string, number][]): Class12Question {
  return {
    id: `c12-aod-e${n}`, chapter: C, topic, type: 'short', complexity: 'easy', marks: 2, text, answer,
    steps: steps.map(([step, marks]) => ({ step, marks })),
  };
}

export const EASY_CH06: Class12Question[] = [
  mc(51, RATE, t`The side of a square is increasing at $2$ cm/s. The rate at which its area is increasing when the side is $5$ cm is`,
    [t`$10$ cm$^{2}$/s`, t`$20$ cm$^{2}$/s`, t`$25$ cm$^{2}$/s`, t`$40$ cm$^{2}$/s`], 1,
    t`$A = x^{2}$, so $\dfrac{dA}{dt} = 2x\dfrac{dx}{dt} = 2(5)(2) = 20$ cm$^{2}$/s.`),
  mc(52, RATE, t`The rate of change of the volume of a sphere with respect to its radius $r$, when $r = 2$ cm, is`,
    [t`$16\pi$ cm$^{3}$/cm`, t`$\frac{32\pi}{3}$ cm$^{3}$/cm`, t`$8\pi$ cm$^{3}$/cm`, t`$4\pi$ cm$^{3}$/cm`], 0,
    t`$V = \dfrac{4}{3}\pi r^{3}$, so $\dfrac{dV}{dr} = 4\pi r^{2} = 4\pi(4) = 16\pi$. (Using $V$ itself, $\frac{32\pi}{3}$, is the common slip.)`),
  mc(53, RATE, t`The rate of change of $y = x^{3} - 2x$ with respect to $x$ at $x = 2$ is`,
    [t`$6$`, t`$8$`, t`$10$`, t`$12$`], 2,
    t`$\dfrac{dy}{dx} = 3x^{2} - 2$, which equals $3(4) - 2 = 10$ at $x = 2$.`),
  mc(54, RATE, t`The radius of a spherical soap bubble is increasing at $0.1$ cm/s. The rate at which its volume is increasing when the radius is $5$ cm is`,
    [t`$\pi$ cm$^{3}$/s`, t`$2.5\pi$ cm$^{3}$/s`, t`$100\pi$ cm$^{3}$/s`, t`$10\pi$ cm$^{3}$/s`], 3,
    t`$\dfrac{dV}{dt} = 4\pi r^{2}\dfrac{dr}{dt} = 4\pi(25)(0.1) = 10\pi$ cm$^{3}$/s.`),
  mc(55, INCDEC, t`The function $f(x) = e^{-x}$ is`,
    [t`strictly increasing on $\mathbb{R}$`, t`strictly decreasing on $\mathbb{R}$`, t`increasing only for $x > 0$`, t`neither increasing nor decreasing`], 1,
    t`$f'(x) = -e^{-x} < 0$ for every real $x$, so $f$ is strictly decreasing on $\mathbb{R}$.`),
  mc(56, INCDEC, t`The function $f(x) = \cos x$ is strictly decreasing on the interval`,
    [t`$(0, \pi)$`, t`$\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$`, t`$(\pi, 2\pi)$`, t`$\left(\frac{3\pi}{2}, 2\pi\right)$`], 0,
    t`$f'(x) = -\sin x < 0$ when $\sin x > 0$, that is on $(0, \pi)$. On $(\pi, 2\pi)$ the cosine is increasing.`),
  mc(57, INCDEC, t`The function $f(x) = x^{3} + x$ is`,
    [t`strictly decreasing on $\mathbb{R}$`, t`strictly increasing only for $x > 0$`, t`neither increasing nor decreasing`, t`strictly increasing on $\mathbb{R}$`], 3,
    t`$f'(x) = 3x^{2} + 1 > 0$ for every real $x$, so $f$ is strictly increasing on $\mathbb{R}$.`),
  mc(58, MAXMIN, t`The maximum value of $f(x) = -x^{2} + 6x + 1$ on $\mathbb{R}$ is`,
    [t`$10$`, t`$9$`, t`$7$`, t`$1$`], 0,
    t`$f'(x) = -2x + 6 = 0$ gives $x = 3$, and $f''(x) = -2 < 0$, so it is a maximum. $f(3) = -9 + 18 + 1 = 10$.`),
  mc(59, MAXMIN, t`The maximum value of $3\sin x + 4\cos x$ is`,
    [t`$7$`, t`$5$`, t`$12$`, t`$\sqrt{7}$`], 1,
    t`$a\sin x + b\cos x$ has maximum value $\sqrt{a^{2} + b^{2}} = \sqrt{9 + 16} = 5$. (Adding the coefficients, $7$, is the usual mistake.)`),
  mc(60, MAXMIN, t`The critical point of $f(x) = x^{2} - 8x + 3$ is`,
    [t`$x = -4$`, t`$x = 2$`, t`$x = 8$`, t`$x = 4$`], 3,
    t`$f'(x) = 2x - 8 = 0$ gives $x = 4$.`),
  mc(61, MAXMIN, t`At $x = 0$, the function $f(x) = x^{3}$ has`,
    [t`a local maximum`, t`a local minimum`, t`neither a local maximum nor a local minimum`, t`both a local maximum and a local minimum`], 2,
    t`$f'(0) = 0$, but $f'(x) = 3x^{2} \ge 0$ on both sides of $0$, so $f'$ does not change sign. It is a point of inflection, not an extremum.`),
  mc(62, OPT, t`Two positive numbers have sum $10$. The maximum possible value of their product is`,
    [t`$25$`, t`$24$`, t`$21$`, t`$20$`], 0,
    t`Let the numbers be $x$ and $10 - x$. $P = 10x - x^{2}$, $P' = 10 - 2x = 0$ gives $x = 5$ and $P'' = -2 < 0$. So $P_{\max} = 25$.`),
  mc(63, OPT, t`Among all rectangles of perimeter $40$ cm, the maximum possible area is`,
    [t`$80$ cm$^{2}$`, t`$100$ cm$^{2}$`, t`$200$ cm$^{2}$`, t`$400$ cm$^{2}$`], 1,
    t`With sides $x$ and $20 - x$, $A = 20x - x^{2}$, $A' = 20 - 2x = 0$ gives $x = 10$ and $A'' = -2 < 0$. The rectangle is a square and $A_{\max} = 100$ cm$^{2}$.`),

  sh(64, RATE, t`The edge of a cube is increasing at $2$ cm/s. How fast is its total surface area increasing when the edge is $3$ cm?`,
    t`$S = 6x^{2}$, so $\dfrac{dS}{dt} = 12x\dfrac{dx}{dt} = 12(3)(2) = 72$ cm$^{2}$/s.`,
    [[t`Writes $S = 6x^{2}$ and differentiates with respect to $t$`, 1], [t`Substitutes $x = 3$, $\dfrac{dx}{dt} = 2$ to get $72$ cm$^{2}$/s`, 1]]),
  sh(65, INCDEC, t`Show that $f(x) = x^{3} + 5x + 2$ is strictly increasing on $\mathbb{R}$.`,
    t`$f'(x) = 3x^{2} + 5$. Since $x^{2} \ge 0$, $f'(x) \ge 5 > 0$ for all real $x$. Hence $f$ is strictly increasing on $\mathbb{R}$.`,
    [[t`Finds $f'(x) = 3x^{2} + 5$`, 1], [t`Shows $f'(x) > 0$ for all $x$ and concludes`, 1]]),
  sh(66, INCDEC, t`Find the interval in which $f(x) = 12x - x^{2}$ is strictly decreasing.`,
    t`$f'(x) = 12 - 2x$. $f'(x) < 0$ when $x > 6$. So $f$ is strictly decreasing on $(6, \infty)$.`,
    [[t`Finds $f'(x) = 12 - 2x$`, 1], [t`Solves $f'(x) < 0$ to get $(6, \infty)$`, 1]]),
  sh(67, MAXMIN, t`Using the second derivative test, find the local maximum value of $f(x) = -2x^{2} + 8x - 3$.`,
    t`$f'(x) = -4x + 8 = 0$ gives $x = 2$. $f''(x) = -4 < 0$, so $x = 2$ is a point of local maximum, and the local maximum value is $f(2) = -8 + 16 - 3 = 5$.`,
    [[t`Solves $f'(x) = 0$ to get $x = 2$ and checks $f''(2) = -4 < 0$`, 1], [t`Finds the local maximum value $f(2) = 5$`, 1]]),
  sh(68, OPT, t`The sum of two positive numbers is $12$. Find the numbers if the sum of their squares is least.`,
    t`Let the numbers be $x$ and $12 - x$. $S = x^{2} + (12 - x)^{2}$, $S' = 4x - 24 = 0$ gives $x = 6$, and $S'' = 4 > 0$ so $S$ is least. The numbers are $6$ and $6$.`,
    [[t`Forms $S = x^{2} + (12 - x)^{2}$ and finds $x = 6$ from $S' = 0$`, 1], [t`Checks $S'' > 0$ and states the numbers $6$ and $6$`, 1]]),
];
