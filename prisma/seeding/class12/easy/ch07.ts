import type { Class12Question } from '../types.js';

const t = String.raw;

const C = 'Integrals';
const STD = 'Standard indefinite integrals';
const SUB = 'Integration by substitution';
const PARTS = 'Integration by parts';
const PF = 'Integration by partial fractions';
const SPEC = 'Special forms of integrals';
const DEF = 'Definite integrals';
const PROP = 'Properties of definite integrals';

function mc(n: number, topic: string, text: string, options: string[], idx: number, why: string): Class12Question {
  return {
    id: `c12-int-e${n}`, chapter: C, topic, type: 'mcq', complexity: 'easy', marks: 1, text, options,
    answer: `Correct option: ${'ABCD'[idx]}) ${options[idx]}. ${why}`,
  };
}

function sh(n: number, topic: string, text: string, answer: string, steps: [string, number][]): Class12Question {
  return {
    id: `c12-int-e${n}`, chapter: C, topic, type: 'short', complexity: 'easy', marks: 2, text, answer,
    steps: steps.map(([step, marks]) => ({ step, marks })),
  };
}

export const EASY_CH07: Class12Question[] = [
  mc(51, STD, t`$\int \sec x(\sec x + \tan x)\,dx$ is equal to`,
    [t`$\tan x - \sec x + C$`, t`$\tan x + \sec x + C$`, t`$\log|\sec x + \tan x| + C$`, t`$\sec x \tan x + C$`], 1,
    t`Expand: $\int (\sec^{2}x + \sec x\tan x)\,dx = \tan x + \sec x + C$.`),
  mc(52, STD, t`$\int e^{3x}\,dx$ is equal to`,
    [t`$3e^{3x} + C$`, t`$e^{3x} + C$`, t`$\frac{e^{3x}}{3} + C$`, t`$\frac{e^{4x}}{4} + C$`], 2,
    t`$\int e^{ax}\,dx = \dfrac{e^{ax}}{a} + C$ with $a = 3$.`),
  mc(53, SUB, t`$\int x e^{x^{2}}\,dx$ is equal to`,
    [t`$\frac{e^{x^{2}}}{2} + C$`, t`$e^{x^{2}} + C$`, t`$2e^{x^{2}} + C$`, t`$\frac{x^{2}e^{x^{2}}}{2} + C$`], 0,
    t`Put $x^{2} = u$, so $x\,dx = \dfrac{du}{2}$. Then $\dfrac{1}{2}\int e^{u}\,du = \dfrac{e^{x^{2}}}{2} + C$.`),
  mc(54, SUB, t`$\int \dfrac{2x + 3}{x^{2} + 3x + 5}\,dx$ is equal to`,
    [t`$\frac{1}{2}\log|x^{2} + 3x + 5| + C$`, t`$\log|2x + 3| + C$`, t`$\frac{1}{x^{2} + 3x + 5} + C$`, t`$\log|x^{2} + 3x + 5| + C$`], 3,
    t`The numerator is the derivative of the denominator, so $\int \dfrac{f'(x)}{f(x)}\,dx = \log|f(x)| + C$.`),
  mc(55, SUB, t`$\int \sin^{3}x \cos x\,dx$ is equal to`,
    [t`$\sin^{4}x + C$`, t`$\frac{\sin^{4}x}{4} + C$`, t`$\frac{\cos^{4}x}{4} + C$`, t`$3\sin^{2}x\cos^{2}x + C$`], 1,
    t`Put $\sin x = u$, so $\cos x\,dx = du$. Then $\int u^{3}\,du = \dfrac{u^{4}}{4} + C = \dfrac{\sin^{4}x}{4} + C$.`),
  mc(56, PARTS, t`$\int x e^{x}\,dx$ is equal to`,
    [t`$xe^{x} + C$`, t`$(x + 1)e^{x} + C$`, t`$(x - 1)e^{x} + C$`, t`$\frac{x^{2}}{2}e^{x} + C$`], 2,
    t`By parts with $u = x$: $xe^{x} - \int e^{x}\,dx = xe^{x} - e^{x} + C = (x - 1)e^{x} + C$.`),
  mc(57, PARTS, t`$\int x\sin x\,dx$ is equal to`,
    [t`$x\cos x - \sin x + C$`, t`$-x\cos x + \sin x + C$`, t`$-x\cos x - \sin x + C$`, t`$x\cos x + \sin x + C$`], 1,
    t`By parts with $u = x$: $-x\cos x + \int \cos x\,dx = -x\cos x + \sin x + C$.`),
  mc(58, PF, t`If $\dfrac{1}{(x + 1)(x + 3)} = \dfrac{A}{x + 1} + \dfrac{B}{x + 3}$, then the value of $A$ is`,
    [t`$1$`, t`$-\frac{1}{2}$`, t`$2$`, t`$\frac{1}{2}$`], 3,
    t`Multiply by $(x + 1)(x + 3)$: $1 = A(x + 3) + B(x + 1)$. Putting $x = -1$ gives $1 = 2A$, so $A = \dfrac{1}{2}$.`),
  mc(59, SPEC, t`$\int \dfrac{dx}{x^{2} - 4}$ is equal to`,
    [t`$\frac{1}{4}\log\left|\frac{x - 2}{x + 2}\right| + C$`, t`$\frac{1}{4}\log\left|\frac{x + 2}{x - 2}\right| + C$`, t`$\frac{1}{2}\log\left|\frac{x - 2}{x + 2}\right| + C$`, t`$\frac{1}{2}\tan^{-1}\frac{x}{2} + C$`], 0,
    t`Using $\int \dfrac{dx}{x^{2} - a^{2}} = \dfrac{1}{2a}\log\left|\dfrac{x - a}{x + a}\right| + C$ with $a = 2$.`),
  mc(60, SPEC, t`$\int e^{x}(\sin x + \cos x)\,dx$ is equal to`,
    [t`$e^{x}\sin x + C$`, t`$e^{x}\cos x + C$`, t`$e^{x}(\sin x - \cos x) + C$`, t`$2e^{x}\sin x + C$`], 0,
    t`This is $\int e^{x}\left(f(x) + f'(x)\right)dx = e^{x}f(x) + C$ with $f(x) = \sin x$.`),
  mc(61, DEF, t`The value of $\int_{0}^{1}(3x^{2} + 2x)\,dx$ is`,
    [t`$1$`, t`$3$`, t`$2$`, t`$5$`], 2,
    t`$\left[x^{3} + x^{2}\right]_{0}^{1} = (1 + 1) - 0 = 2$.`),
  mc(62, DEF, t`The value of $\int_{1}^{4}\sqrt{x}\,dx$ is`,
    [t`$\frac{2}{3}$`, t`$\frac{16}{3}$`, t`$\frac{7}{3}$`, t`$\frac{14}{3}$`], 3,
    t`$\left[\dfrac{2}{3}x^{3/2}\right]_{1}^{4} = \dfrac{2}{3}(8 - 1) = \dfrac{14}{3}$.`),
  mc(63, PROP, t`The value of $\int_{-2}^{2} x^{3}\,dx$ is`,
    [t`$0$`, t`$4$`, t`$8$`, t`$16$`], 0,
    t`$x^{3}$ is an odd function, so $\int_{-a}^{a} f(x)\,dx = 0$.`),

  sh(64, STD, t`Find $\int \left(3x^{2} + 2\sec^{2}x - \dfrac{5}{x}\right)dx$.`,
    t`$\int 3x^{2}\,dx = x^{3}$, $\int 2\sec^{2}x\,dx = 2\tan x$ and $\int \dfrac{5}{x}\,dx = 5\log|x|$. So the integral is $x^{3} + 2\tan x - 5\log|x| + C$.`,
    [[t`Splits the integral and integrates the first two terms`, 1], [t`Integrates $\dfrac{5}{x}$ and writes the full result with $C$`, 1]]),
  sh(65, SUB, t`Find $\int e^{\sin x}\cos x\,dx$.`,
    t`Put $\sin x = u$, so $\cos x\,dx = du$. Then $\int e^{u}\,du = e^{u} + C = e^{\sin x} + C$.`,
    [[t`Substitutes $\sin x = u$ and $\cos x\,dx = du$`, 1], [t`Integrates and returns to $x$: $e^{\sin x} + C$`, 1]]),
  sh(66, PARTS, t`Find $\int x\log x\,dx$.`,
    t`Taking $\log x$ as the first function: $\int x\log x\,dx = \dfrac{x^{2}}{2}\log x - \int \dfrac{x^{2}}{2}\cdot\dfrac{1}{x}\,dx = \dfrac{x^{2}}{2}\log x - \dfrac{x^{2}}{4} + C$.`,
    [[t`Applies the by-parts formula with $u = \log x$`, 1], [t`Integrates $\dfrac{x}{2}$ and simplifies`, 1]]),
  sh(67, PF, t`Find $\int \dfrac{dx}{(x + 1)(x + 2)}$.`,
    t`$\dfrac{1}{(x + 1)(x + 2)} = \dfrac{1}{x + 1} - \dfrac{1}{x + 2}$. So the integral is $\log|x + 1| - \log|x + 2| + C = \log\left|\dfrac{x + 1}{x + 2}\right| + C$.`,
    [[t`Resolves into partial fractions $\dfrac{1}{x + 1} - \dfrac{1}{x + 2}$`, 1], [t`Integrates each term and combines the logarithms`, 1]]),
  sh(68, PROP, t`Evaluate $\int_{-\pi/2}^{\pi/2}\sin^{3}x\,dx$.`,
    t`Let $f(x) = \sin^{3}x$. Then $f(-x) = -\sin^{3}x = -f(x)$, so $f$ is odd. Hence $\int_{-\pi/2}^{\pi/2}\sin^{3}x\,dx = 0$.`,
    [[t`Shows $f(-x) = -f(x)$, so $f$ is odd`, 1], [t`Applies the odd-function property to get $0$`, 1]]),
];
