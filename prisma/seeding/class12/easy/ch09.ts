import type { Class12Question } from '../types.js';

const t = String.raw;

// Easy draft questions for Class 12 Mathematics, Chapter 09: Differential Equations.
const C = 'Differential Equations';

export const EASY_CH09: Class12Question[] = [
  {
    id: 'c12-de-e11', chapter: C, topic: 'Order and degree', type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The order of the differential equation $\frac{d^{3}y}{dx^{3}} + 2\left(\frac{d^{2}y}{dx^{2}}\right)^{4} - y = 0$ is`,
    options: [
      t`$4$`,
      t`$3$`,
      t`$2$`,
      t`$1$`,
    ],
    answer: t`Correct option: B) $3$. The order is that of the highest derivative present, $\frac{d^{3}y}{dx^{3}}$, so it is $3$. $4$ is the power of the second derivative, which affects the degree and not the order.`,
  },
  {
    id: 'c12-de-e12', chapter: C, topic: 'Order and degree', type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The degree of the differential equation $\left(\frac{dy}{dx}\right)^{3} + 2\left(\frac{d^{2}y}{dx^{2}}\right)^{2} + y = 0$ is`,
    options: [
      t`$3$`,
      t`$5$`,
      t`$1$`,
      t`$2$`,
    ],
    answer: t`Correct option: D) $2$. The degree is the power of the highest order derivative, here $\frac{d^{2}y}{dx^{2}}$, raised to $2$. $3$ is the power of the first derivative and $5$ wrongly adds the powers.`,
  },
  {
    id: 'c12-de-e13', chapter: C, topic: 'General and particular solutions', type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The order of the differential equation obtained by eliminating the arbitrary constants $c_{1}$ and $c_{2}$ from $y = c_{1}e^{x} + c_{2}e^{-x}$ is`,
    options: [
      t`$2$`,
      t`$1$`,
      t`$3$`,
      t`$4$`,
    ],
    answer: t`Correct option: A) $2$. The order equals the number of independent arbitrary constants, which is $2$ here ($c_{1}$ and $c_{2}$), so the equation is $\frac{d^{2}y}{dx^{2}} = y$. $1$ counts only one constant.`,
  },
  {
    id: 'c12-de-e14', chapter: C, topic: 'General and particular solutions', type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The differential equation of the family of straight lines $y = Ax$, where $A$ is an arbitrary constant, is`,
    options: [
      t`$\frac{dy}{dx} = x$`,
      t`$y\frac{dy}{dx} = x$`,
      t`$x\frac{dy}{dx} = y$`,
      t`$x\frac{dy}{dx} + y = 0$`,
    ],
    answer: t`Correct option: C) $x\frac{dy}{dx} = y$. Differentiating gives $\frac{dy}{dx} = A$, and substituting $A = \frac{y}{x}$ gives $x\frac{dy}{dx} = y$. The option $x\frac{dy}{dx} + y = 0$ has the wrong sign and describes $xy = C$.`,
  },
  {
    id: 'c12-de-e15', chapter: C, topic: 'General and particular solutions', type: 'mcq', complexity: 'easy', marks: 1,
    text: t`Which of the following is a solution of the differential equation $\frac{dy}{dx} = 2y$?`,
    options: [
      t`$y = 2e^{x}$`,
      t`$y = e^{2x}$`,
      t`$y = x^{2}$`,
      t`$y = e^{x/2}$`,
    ],
    answer: t`Correct option: B) $y = e^{2x}$. For $y = e^{2x}$, $\frac{dy}{dx} = 2e^{2x} = 2y$. For $y = 2e^{x}$ the derivative is $2e^{x} = y$, not $2y$.`,
  },
  {
    id: 'c12-de-e16', chapter: C, topic: 'Variable separable equations', type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The general solution of the differential equation $\frac{dy}{dx} = \frac{y}{x}$, $x > 0$, $y > 0$, is`,
    options: [
      t`$y = Cx$`,
      t`$y = x + C$`,
      t`$y = C + \ln x$`,
      t`$y = Cx^{2}$`,
    ],
    answer: t`Correct option: A) $y = Cx$. Separating gives $\frac{dy}{y} = \frac{dx}{x}$, so $\ln y = \ln x + \ln C$, that is $y = Cx$. $y = C + \ln x$ forgets to take the logarithm on the left side.`,
  },
  {
    id: 'c12-de-e17', chapter: C, topic: 'Variable separable equations', type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The general solution of the differential equation $\frac{dy}{dx} = y^{2}$ is`,
    options: [
      t`$\ln y = x + C$`,
      t`$\frac{1}{y} = x + C$`,
      t`$y = \frac{x^{3}}{3} + C$`,
      t`$-\frac{1}{y} = x + C$`,
    ],
    answer: t`Correct option: D) $-\frac{1}{y} = x + C$. Separating gives $\frac{dy}{y^{2}} = dx$, so $-\frac{1}{y} = x + C$. $\frac{1}{y} = x + C$ loses the negative sign from $\int y^{-2} \, dy$.`,
  },
  {
    id: 'c12-de-e18', chapter: C, topic: 'Variable separable equations', type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The general solution of the differential equation $x\,dy + y\,dx = 0$ is`,
    options: [
      t`$x + y = C$`,
      t`$\frac{y}{x} = C$`,
      t`$xy = C$`,
      t`$x^{2} + y^{2} = C$`,
    ],
    answer: t`Correct option: C) $xy = C$. Since $x\,dy + y\,dx = d(xy)$, the solution is $xy = C$. Equivalently $\frac{dy}{y} = -\frac{dx}{x}$ gives $\ln y = -\ln x + \ln C$. $\frac{y}{x} = C$ solves $x\,dy - y\,dx = 0$.`,
  },
  {
    id: 'c12-de-e19', chapter: C, topic: 'Variable separable equations', type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The general solution of the differential equation $\frac{dy}{dx} = 1 + y^{2}$ is`,
    options: [
      t`$\tan^{-1} y = x + C$`,
      t`$y = \tan x + C$`,
      t`$\tan y = x + C$`,
      t`$\ln(1 + y^{2}) = x + C$`,
    ],
    answer: t`Correct option: A) $\tan^{-1} y = x + C$. Separating gives $\frac{dy}{1 + y^{2}} = dx$, and integrating gives $\tan^{-1} y = x + C$. $y = \tan x + C$ puts the constant in the wrong place.`,
  },
  {
    id: 'c12-de-e20', chapter: C, topic: 'Homogeneous differential equations', type: 'mcq', complexity: 'easy', marks: 1,
    text: t`On putting $y = vx$, the differential equation $\frac{dy}{dx} = \frac{y^{2}}{x^{2}} + \frac{y}{x}$ reduces to $x\frac{dv}{dx}$ equal to`,
    options: [
      t`$v^{2} + v$`,
      t`$v^{2}$`,
      t`$v^{2} - v$`,
      t`$\frac{v^{2}}{x}$`,
    ],
    answer: t`Correct option: B) $v^{2}$. With $\frac{dy}{dx} = v + x\frac{dv}{dx}$, we get $v + x\frac{dv}{dx} = v^{2} + v$, so $x\frac{dv}{dx} = v^{2}$. $v^{2} + v$ forgets to subtract $v$.`,
  },
  {
    id: 'c12-de-e21', chapter: C, topic: 'Homogeneous differential equations', type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The function $F(x, y) = \frac{x^{2} - y^{2}}{xy}$ is homogeneous of degree`,
    options: [
      t`$1$`,
      t`$2$`,
      t`$-1$`,
      t`$0$`,
    ],
    answer: t`Correct option: D) $0$. Replacing $x, y$ by $\lambda x, \lambda y$ gives $\frac{\lambda^{2}(x^{2} - y^{2})}{\lambda^{2}xy} = F(x, y)$, so the degree is $0$. $2$ is the degree of the numerator alone.`,
  },
  {
    id: 'c12-de-e22', chapter: C, topic: 'Linear differential equations', type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The integrating factor of the differential equation $\frac{dy}{dx} + 2y = \sin x$ is`,
    options: [
      t`$e^{-2x}$`,
      t`$2x$`,
      t`$e^{2x}$`,
      t`$\sin x$`,
    ],
    answer: t`Correct option: C) $e^{2x}$. Here $P = 2$, so the integrating factor is $e^{\int 2 \, dx} = e^{2x}$. $e^{-2x}$ has the wrong sign in the exponent.`,
  },
  {
    id: 'c12-de-e23', chapter: C, topic: 'Linear differential equations', type: 'mcq', complexity: 'easy', marks: 1,
    text: t`The integrating factor of the differential equation $\frac{dy}{dx} - y\tan x = x$ is`,
    options: [
      t`$\cos x$`,
      t`$\sec x$`,
      t`$\tan x$`,
      t`$e^{-\tan x}$`,
    ],
    answer: t`Correct option: A) $\cos x$. Here $P = -\tan x$, so the integrating factor is $e^{-\int \tan x \, dx} = e^{\ln \cos x} = \cos x$. $\sec x$ takes $\int \tan x \, dx = \ln \sec x$ without the negative sign.`,
  },
  {
    id: 'c12-de-e24', chapter: C, topic: 'Order and degree', type: 'short', complexity: 'easy', marks: 2,
    text: t`Write the order and the degree of the differential equation $\left(\dfrac{d^{3}y}{dx^{3}}\right)^{2} + 5\dfrac{dy}{dx} = x^{3}$.`,
    answer: t`The highest order derivative is $\frac{d^{3}y}{dx^{3}}$, so the order is $3$. It is raised to the power $2$ and the equation is a polynomial in the derivatives, so the degree is $2$.`,
    steps: [
      { step: t`States the order as $3$`, marks: 1 },
      { step: t`States the degree as $2$`, marks: 1 },
    ],
  },
  {
    id: 'c12-de-e25', chapter: C, topic: 'Variable separable equations', type: 'short', complexity: 'easy', marks: 2,
    text: t`Find the general solution of the differential equation $\dfrac{dy}{dx} = x e^{-y}$.`,
    answer: t`Separating, $e^{y} \, dy = x \, dx$. Integrating, $e^{y} = \frac{x^{2}}{2} + C$.`,
    steps: [
      { step: t`Separates the variables as $e^{y} \, dy = x \, dx$`, marks: 1 },
      { step: t`Integrates both sides to get $e^{y} = \frac{x^{2}}{2} + C$`, marks: 1 },
    ],
  },
  {
    id: 'c12-de-e26', chapter: C, topic: 'General and particular solutions', type: 'short', complexity: 'easy', marks: 2,
    text: t`Find the particular solution of the differential equation $\dfrac{dy}{dx} = 6x^{2}$, given that $y = 5$ when $x = 1$.`,
    answer: t`Integrating, $y = 2x^{3} + C$. Putting $x = 1$, $y = 5$ gives $5 = 2 + C$, so $C = 3$. The particular solution is $y = 2x^{3} + 3$.`,
    steps: [
      { step: t`Integrates to get the general solution $y = 2x^{3} + C$`, marks: 1 },
      { step: t`Uses the condition to find $C = 3$ and writes $y = 2x^{3} + 3$`, marks: 1 },
    ],
  },
  {
    id: 'c12-de-e27', chapter: C, topic: 'Linear differential equations', type: 'short', complexity: 'easy', marks: 2,
    text: t`Find the integrating factor of the differential equation $x\dfrac{dy}{dx} + 3y = x^{2}$, $x > 0$.`,
    answer: t`In standard form, $\frac{dy}{dx} + \frac{3}{x}y = x$, so $P = \frac{3}{x}$. The integrating factor is $e^{\int \frac{3}{x} dx} = e^{3\ln x} = x^{3}$.`,
    steps: [
      { step: t`Writes the equation in the form $\frac{dy}{dx} + Py = Q$ with $P = \frac{3}{x}$`, marks: 1 },
      { step: t`Finds the integrating factor $x^{3}$`, marks: 1 },
    ],
  },
  {
    id: 'c12-de-e28', chapter: C, topic: 'Homogeneous differential equations', type: 'short', complexity: 'easy', marks: 2,
    text: t`Show that the differential equation $(x^{2} + y^{2})\,dx - 2xy\,dy = 0$ is homogeneous and, by putting $y = vx$, reduce it to a form in which the variables can be separated.`,
    answer: t`$\frac{dy}{dx} = \frac{x^{2} + y^{2}}{2xy} = F(x, y)$ and $F(\lambda x, \lambda y) = F(x, y)$, so it is homogeneous. Putting $y = vx$ gives $v + x\frac{dv}{dx} = \frac{1 + v^{2}}{2v}$, so $x\frac{dv}{dx} = \frac{1 - v^{2}}{2v}$, i.e. $\frac{2v \, dv}{1 - v^{2}} = \frac{dx}{x}$.`,
    steps: [
      { step: t`Shows $F(\lambda x, \lambda y) = F(x, y)$, so the equation is homogeneous`, marks: 1 },
      { step: t`Puts $y = vx$ and reaches $\frac{2v \, dv}{1 - v^{2}} = \frac{dx}{x}$`, marks: 1 },
    ],
  },
];
