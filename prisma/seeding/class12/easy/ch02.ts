import type { Class12Question } from '../types.js';

const t = String.raw;
const C = 'Inverse Trigonometric Functions';
const DR = 'Domain, range and principal values';
const GR = 'Graphs of inverse trigonometric functions';
const EV = 'Evaluating expressions with principal values';

function mc(n: number, topic: string, text: string, options: string[], correct: number, why: string): Class12Question {
  const L = 'ABCD'[correct];
  return { id: `c12-itf-ee${String(n).padStart(2, '0')}`, chapter: C, topic, type: 'mcq', complexity: 'easy', marks: 1, text, options, answer: `Correct option: ${L}) ${options[correct]}. ${why}` };
}
function sh(n: number, topic: string, text: string, answer: string, steps: [string, number][]): Class12Question {
  return { id: `c12-itf-ee${String(n).padStart(2, '0')}`, chapter: C, topic, type: 'short', complexity: 'easy', marks: 2, text, answer, steps: steps.map(([step, marks]) => ({ step, marks })) };
}

export const EASY_CH02: Class12Question[] = [
  mc(1, DR, t`The principal value of $\sin^{-1}\left(-\dfrac{\sqrt{2}}{2}\right)$ is`,
    [t`$-\dfrac{\pi}{4}$`, t`$\dfrac{\pi}{4}$`, t`$-\dfrac{3\pi}{4}$`, t`$\dfrac{3\pi}{4}$`], 0,
    t`The principal value lies in $\left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right]$ and $\sin\left(-\dfrac{\pi}{4}\right) = -\dfrac{\sqrt{2}}{2}$. ($-\dfrac{3\pi}{4}$ has the same sine but is outside the range.)`),
  mc(2, DR, t`The principal value of $\cos^{-1}\left(-\dfrac{\sqrt{3}}{2}\right)$ is`,
    [t`$\dfrac{\pi}{6}$`, t`$\dfrac{2\pi}{3}$`, t`$\dfrac{5\pi}{6}$`, t`$-\dfrac{5\pi}{6}$`], 2,
    t`The principal value lies in $[0, \pi]$. Since $\cos\dfrac{\pi}{6} = \dfrac{\sqrt{3}}{2}$, we get $\cos^{-1}(-x) = \pi - \cos^{-1}x = \pi - \dfrac{\pi}{6} = \dfrac{5\pi}{6}$.`),
  mc(3, DR, t`The domain of the function $f(x) = \cos^{-1}(3x)$ is`,
    ['$[-3, 3]$', '$[0, 3]$', t`$\left(-\dfrac{1}{3}, \dfrac{1}{3}\right)$`, t`$\left[-\dfrac{1}{3}, \dfrac{1}{3}\right]$`], 3,
    t`$\cos^{-1}$ needs its input in $[-1, 1]$, so $-1 \le 3x \le 1$, that is $-\dfrac{1}{3} \le x \le \dfrac{1}{3}$ with both end points included.`),
  mc(4, DR, t`The principal value of $\operatorname{cosec}^{-1}(2)$ is`,
    [t`$\dfrac{\pi}{3}$`, t`$\dfrac{\pi}{6}$`, t`$\dfrac{\pi}{2}$`, t`$-\dfrac{\pi}{6}$`], 1,
    t`$\operatorname{cosec}\theta = 2$ means $\sin\theta = \dfrac{1}{2}$, and in $\left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right] \setminus \{0\}$ this gives $\theta = \dfrac{\pi}{6}$.`),
  mc(5, EV, t`The value of $\sec^{-1}(-3) + \operatorname{cosec}^{-1}(-3)$ is`,
    [t`$\dfrac{\pi}{2}$`, t`$\pi$`, '$0$', t`$-\dfrac{\pi}{2}$`], 0,
    t`For $|x| \ge 1$, $\sec^{-1}x + \operatorname{cosec}^{-1}x = \dfrac{\pi}{2}$, and $-3$ satisfies $|x| \ge 1$.`),
  mc(6, EV, t`The value of $\sin^{-1}\left(\sin\dfrac{3\pi}{4}\right)$ is`,
    [t`$\dfrac{3\pi}{4}$`, t`$-\dfrac{\pi}{4}$`, t`$\dfrac{\pi}{4}$`, t`$\dfrac{\pi}{2}$`], 2,
    t`$\dfrac{3\pi}{4}$ is outside the principal range $\left[-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right]$. Since $\sin\dfrac{3\pi}{4} = \sin\dfrac{\pi}{4}$, the answer is $\dfrac{\pi}{4}$.`),
  mc(7, EV, t`The value of $\tan^{-1}\sqrt{3} - \cot^{-1}(-\sqrt{3})$ is`,
    ['$0$', t`$\dfrac{\pi}{2}$`, t`$\dfrac{\pi}{6}$`, t`$-\dfrac{\pi}{2}$`], 3,
    t`$\tan^{-1}\sqrt{3} = \dfrac{\pi}{3}$ and $\cot^{-1}(-\sqrt{3}) = \pi - \dfrac{\pi}{6} = \dfrac{5\pi}{6}$ (range $(0, \pi)$). So the value is $\dfrac{\pi}{3} - \dfrac{5\pi}{6} = -\dfrac{\pi}{2}$.`),
  mc(8, GR, t`The graph of $y = \sin^{-1}x$ lies in which quadrants?`,
    ['I and II', 'I and III', 'II and IV', 'III and IV'], 1,
    t`For $x > 0$, $\sin^{-1}x > 0$, giving points in quadrant I; for $x < 0$, $\sin^{-1}x < 0$, giving points in quadrant III.`),
  mc(9, GR, t`The graph of $y = \cos^{-1}x$ cuts the $y$-axis at the point`,
    ['$(0, 0)$', t`$(0, \pi)$`, t`$\left(0, \dfrac{\pi}{2}\right)$`, t`$\left(0, -\dfrac{\pi}{2}\right)$`], 2,
    t`On the $y$-axis $x = 0$, and $\cos^{-1}0 = \dfrac{\pi}{2}$.`),
  mc(10, GR, t`The graph of $y = \tan^{-1}x$ has the horizontal asymptotes`,
    [t`$y = \pm\dfrac{\pi}{2}$`, t`$x = \pm\dfrac{\pi}{2}$`, '$y = 0$ only', t`$y = \pm\pi$`], 0,
    t`As $x \to \infty$, $\tan^{-1}x \to \dfrac{\pi}{2}$ and as $x \to -\infty$, $\tan^{-1}x \to -\dfrac{\pi}{2}$, so the lines $y = \pm\dfrac{\pi}{2}$ are horizontal asymptotes.`),

  sh(11, DR, t`Find the domain of $f(x) = \cos^{-1}(2x + 1)$.`,
    t`We need $-1 \le 2x + 1 \le 1$, so $-2 \le 2x \le 0$, giving $-1 \le x \le 0$. Domain $= [-1, 0]$.`,
    [['Writes -1 <= 2x + 1 <= 1', 1], ['Solves to get [-1, 0]', 1]]),
  sh(12, EV, t`Find the value of $\cos^{-1}\left(\dfrac{\sqrt{3}}{2}\right) + \sin^{-1}(-1)$.`,
    t`$\cos^{-1}\left(\dfrac{\sqrt{3}}{2}\right) = \dfrac{\pi}{6}$ and $\sin^{-1}(-1) = -\dfrac{\pi}{2}$. The sum is $\dfrac{\pi}{6} - \dfrac{\pi}{2} = -\dfrac{\pi}{3}$.`,
    [['Finds both principal values', 1], ['Adds to get -pi/3', 1]]),
  sh(13, EV, t`Find the value of $\cos\left(\sin^{-1}\dfrac{3}{5}\right)$.`,
    t`Let $\theta = \sin^{-1}\dfrac{3}{5}$, so $\sin\theta = \dfrac{3}{5}$ and $\theta$ is in $\left[0, \dfrac{\pi}{2}\right]$. Then $\cos\theta = \sqrt{1 - \dfrac{9}{25}} = \dfrac{4}{5}$.`,
    [['Puts theta = sin^-1(3/5) and uses cos = sqrt(1 - sin^2)', 1], ['Gets 4/5 with the positive root', 1]]),
  sh(14, EV, t`Find the value of $\cot^{-1}\left(-\dfrac{1}{\sqrt{3}}\right) + \sec^{-1}(2)$.`,
    t`$\cot^{-1}\left(-\dfrac{1}{\sqrt{3}}\right) = \dfrac{2\pi}{3}$ (range $(0, \pi)$) and $\sec^{-1}2 = \dfrac{\pi}{3}$. The sum is $\pi$.`,
    [['Finds both principal values', 1], ['Adds to get pi', 1]]),
];
