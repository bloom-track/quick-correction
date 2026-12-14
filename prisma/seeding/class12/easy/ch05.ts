import type { Class12Question } from '../types.js';

const t = String.raw;

const C = 'Continuity and Differentiability';
const CONT = 'Continuity and finding unknown constants';
const DIFF = 'Differentiability';
const CHAIN = 'Chain rule and implicit differentiation';
const INV = 'Derivatives of inverse trigonometric functions';
const LOG = 'Logarithmic differentiation';
const PARAM = 'Parametric differentiation';
const SECOND = 'Second-order derivatives';

function mc(n: number, topic: string, text: string, options: string[], idx: number, why: string): Class12Question {
  return {
    id: `c12-cd-e${n}`, chapter: C, topic, type: 'mcq', complexity: 'easy', marks: 1, text, options,
    answer: `Correct option: ${'ABCD'[idx]}) ${options[idx]}. ${why}`,
  };
}

function sh(n: number, topic: string, text: string, answer: string, steps: [string, number][]): Class12Question {
  return {
    id: `c12-cd-e${n}`, chapter: C, topic, type: 'short', complexity: 'easy', marks: 2, text, answer,
    steps: steps.map(([step, marks]) => ({ step, marks })),
  };
}

export const EASY_CH05: Class12Question[] = [
  mc(51, CONT, t`The function $f(x) = \dfrac{\sin 5x}{x}$ for $x \neq 0$ and $f(0) = k$ is continuous at $x = 0$. Then $k$ equals`,
    [t`$\frac{1}{5}$`, t`$1$`, t`$5$`, t`$0$`], 2,
    t`For continuity $k = \lim_{x \to 0} \dfrac{\sin 5x}{x} = 5\lim_{x \to 0}\dfrac{\sin 5x}{5x} = 5$.`),
  mc(52, CONT, t`The function $f(x) = 2x + k$ for $x < 1$ and $f(x) = 7$ for $x \ge 1$ is continuous at $x = 1$. The value of $k$ is`,
    [t`$2$`, t`$5$`, t`$7$`, t`$9$`], 1,
    t`The left-hand limit is $2(1) + k = 2 + k$ and $f(1) = 7$. Continuity needs $2 + k = 7$, so $k = 5$.`),
  mc(53, CONT, t`The function $f(x) = \dfrac{1}{x^{2} - 5x + 6}$ is discontinuous at`,
    [t`$x = 2$ only`, t`$x = 3$ only`, t`$x = -2$ and $x = -3$`, t`$x = 2$ and $x = 3$`], 3,
    t`A rational function is discontinuous where the denominator is zero. $x^{2} - 5x + 6 = (x - 2)(x - 3) = 0$ gives $x = 2$ and $x = 3$.`),
  mc(54, DIFF, t`The number of points at which $f(x) = |x| + |x - 1|$ is not differentiable is`,
    [t`$2$`, t`$1$`, t`$0$`, t`$3$`], 0,
    t`Each modulus term has a corner where its inside is zero, that is at $x = 0$ and $x = 1$. At every other point $f$ is a straight line piece, so it is differentiable there. Hence $2$ points.`),
  mc(55, DIFF, t`If a function $f$ is differentiable at $x = a$, then which of the following must be true?`,
    [t`$f'(a) = 0$`, t`$f$ is continuous at $x = a$`, t`$f$ has a local maximum at $x = a$`, t`$f(a) = 0$`], 1,
    t`Differentiability at a point implies continuity at that point. The converse is false, and nothing forces $f'(a)$ or $f(a)$ to be $0$.`),
  mc(56, CHAIN, t`The derivative of $\sin(x^{2})$ with respect to $x$ is`,
    [t`$\cos x^{2}$`, t`$2\sin x \cos x$`, t`$2x \sin x^{2}$`, t`$2x \cos x^{2}$`], 3,
    t`By the chain rule, $\dfrac{d}{dx}\sin(x^{2}) = \cos(x^{2}) \cdot 2x$.`),
  mc(57, CHAIN, t`The derivative of $e^{\tan x}$ with respect to $x$ is`,
    [t`$e^{\tan x}\sec^{2}x$`, t`$e^{\tan x}$`, t`$\sec^{2}x$`, t`$e^{\sec^{2}x}$`], 0,
    t`$\dfrac{d}{dx}e^{u} = e^{u}\dfrac{du}{dx}$ with $u = \tan x$ and $\dfrac{du}{dx} = \sec^{2}x$.`),
  mc(58, CHAIN, t`If $x^{2} + y^{2} = 25$, then $\dfrac{dy}{dx}$ at the point $(3, 4)$ is`,
    [t`$\frac{3}{4}$`, t`$-\frac{4}{3}$`, t`$-\frac{3}{4}$`, t`$\frac{4}{3}$`], 2,
    t`Differentiating, $2x + 2y\dfrac{dy}{dx} = 0$, so $\dfrac{dy}{dx} = -\dfrac{x}{y} = -\dfrac{3}{4}$ at $(3, 4)$.`),
  mc(59, INV, t`The derivative of $\sin^{-1}(3x)$ with respect to $x$ is`,
    [t`$\frac{1}{\sqrt{1 - 9x^{2}}}$`, t`$\frac{3}{\sqrt{1 - 9x^{2}}}$`, t`$\frac{3}{\sqrt{1 - 3x^{2}}}$`, t`$\frac{3}{1 + 9x^{2}}$`], 1,
    t`$\dfrac{d}{dx}\sin^{-1}u = \dfrac{1}{\sqrt{1 - u^{2}}}\dfrac{du}{dx}$ with $u = 3x$, giving $\dfrac{3}{\sqrt{1 - 9x^{2}}}$. Forgetting the factor $3$ gives the first option.`),
  mc(60, INV, t`The derivative of $\tan^{-1}x + \cot^{-1}x$ with respect to $x$ is`,
    [t`$\frac{2}{1 + x^{2}}$`, t`$1$`, t`$\frac{\pi}{2}$`, t`$0$`], 3,
    t`$\tan^{-1}x + \cot^{-1}x = \dfrac{\pi}{2}$ is a constant, so its derivative is $0$. (The two derivatives $\dfrac{1}{1+x^{2}}$ and $-\dfrac{1}{1+x^{2}}$ cancel.)`),
  mc(61, LOG, t`If $y = 5^{x}$, then $\dfrac{dy}{dx}$ is`,
    [t`$x\,5^{x-1}$`, t`$5^{x}$`, t`$5^{x}\log 5$`, t`$\frac{5^{x}}{\log 5}$`], 2,
    t`Taking logs, $\log y = x\log 5$. Differentiating, $\dfrac{1}{y}\dfrac{dy}{dx} = \log 5$, so $\dfrac{dy}{dx} = 5^{x}\log 5$.`),
  mc(62, PARAM, t`If $x = a\cos t$ and $y = a\sin t$, then $\dfrac{dy}{dx}$ is`,
    [t`$-\cot t$`, t`$\cot t$`, t`$\tan t$`, t`$-\tan t$`], 0,
    t`$\dfrac{dy}{dt} = a\cos t$ and $\dfrac{dx}{dt} = -a\sin t$, so $\dfrac{dy}{dx} = -\dfrac{\cos t}{\sin t} = -\cot t$.`),
  mc(63, SECOND, t`If $y = \sin 2x$, then $\dfrac{d^{2}y}{dx^{2}}$ is equal to`,
    [t`$-\sin 2x$`, t`$-4\sin 2x$`, t`$4\sin 2x$`, t`$-2\cos 2x$`], 1,
    t`$\dfrac{dy}{dx} = 2\cos 2x$, and differentiating again, $\dfrac{d^{2}y}{dx^{2}} = -4\sin 2x$.`),

  sh(64, CONT, t`Find the value of $k$ for which $f(x) = x^{2} + k$ for $x < 2$ and $f(x) = 3x$ for $x \ge 2$ is continuous at $x = 2$.`,
    t`LHL $= \lim_{x \to 2^{-}}(x^{2} + k) = 4 + k$ and $f(2) = \text{RHL} = 6$. For continuity $4 + k = 6$, so $k = 2$.`,
    [[t`Finds LHL $= 4 + k$ and RHL $= f(2) = 6$`, 1], [t`Equates them to get $k = 2$`, 1]]),
  sh(65, CHAIN, t`Differentiate $y = \log(\sin 4x)$ with respect to $x$.`,
    t`$\dfrac{dy}{dx} = \dfrac{1}{\sin 4x}\cdot\cos 4x \cdot 4 = 4\cot 4x$.`,
    [[t`Uses $\dfrac{d}{dx}\log u = \dfrac{1}{u}\dfrac{du}{dx}$`, 1], [t`Differentiates $\sin 4x$ and simplifies to $4\cot 4x$`, 1]]),
  sh(66, INV, t`Find $\dfrac{dy}{dx}$ if $y = \cot^{-1}(x^{3})$.`,
    t`$\dfrac{dy}{dx} = -\dfrac{1}{1 + (x^{3})^{2}}\cdot 3x^{2} = -\dfrac{3x^{2}}{1 + x^{6}}$.`,
    [[t`Uses $\dfrac{d}{dx}\cot^{-1}u = -\dfrac{1}{1 + u^{2}}\dfrac{du}{dx}$`, 1], [t`Substitutes $u = x^{3}$ and simplifies`, 1]]),
  sh(67, PARAM, t`If $x = e^{t}$ and $y = e^{-t}$, find $\dfrac{dy}{dx}$.`,
    t`$\dfrac{dx}{dt} = e^{t}$ and $\dfrac{dy}{dt} = -e^{-t}$. Hence $\dfrac{dy}{dx} = \dfrac{-e^{-t}}{e^{t}} = -e^{-2t}$.`,
    [[t`Finds $\dfrac{dx}{dt}$ and $\dfrac{dy}{dt}$`, 1], [t`Divides to get $-e^{-2t}$`, 1]]),
  sh(68, SECOND, t`Find $\dfrac{d^{2}y}{dx^{2}}$ if $y = \cos 3x + x^{3}$.`,
    t`$\dfrac{dy}{dx} = -3\sin 3x + 3x^{2}$, so $\dfrac{d^{2}y}{dx^{2}} = -9\cos 3x + 6x$.`,
    [[t`Finds the first derivative $-3\sin 3x + 3x^{2}$`, 1], [t`Differentiates again to get $-9\cos 3x + 6x$`, 1]]),
];
