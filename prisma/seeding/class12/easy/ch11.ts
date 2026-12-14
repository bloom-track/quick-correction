import type { Class12Question } from '../types.js';

const C = "Three Dimensional Geometry";
const DC = "Direction cosines and direction ratios of a line";
const EQ = "Equation of a line";
const ANG = "Angle between two lines";
const SD = "Shortest distance between two lines";
const FT = "Foot of perpendicular and image of a point";

export const EASY_CH11: Class12Question[] = [
  {
    id: 'c12-3d-ex01', chapter: C, topic: DC, type: 'mcq', complexity: 'easy', marks: 1,
    text: "A line has direction ratios $4, -12, 3$. Its direction cosines are",
    options: ["$4, -12, 3$", "$\\frac{4}{13}, - \\frac{12}{13}, \\frac{3}{13}$", "$\\frac{4}{13}, \\frac{12}{13}, \\frac{3}{13}$", "$\\frac{4}{169}, - \\frac{12}{169}, \\frac{3}{169}$"],
    answer: "Correct option: B) $\\frac{4}{13}, - \\frac{12}{13}, \\frac{3}{13}$. Divide each ratio by $\\sqrt{4^{2} + (-12)^{2} + 3^{2}} = 13$. Using the ratios themselves, or dividing by $169$ instead of $13$, does not give numbers whose squares add up to $1$.",
  },
  {
    id: 'c12-3d-ex02', chapter: C, topic: DC, type: 'mcq', complexity: 'easy', marks: 1,
    text: "The direction cosines of the line joining the origin to the point $(6, 2, -3)$ are",
    options: ["$\\frac{6}{7}, \\frac{2}{7}, \\frac{3}{7}$", "$\\frac{6}{11}, \\frac{2}{11}, - \\frac{3}{11}$", "$6, 2, -3$", "$\\frac{6}{7}, \\frac{2}{7}, - \\frac{3}{7}$"],
    answer: "Correct option: D) $\\frac{6}{7}, \\frac{2}{7}, - \\frac{3}{7}$. The length of the segment is $\\sqrt{36 + 4 + 9} = 7$, so the direction cosines are the coordinates divided by $7$, keeping the sign of $-3$.",
  },
  {
    id: 'c12-3d-ex03', chapter: C, topic: DC, type: 'mcq', complexity: 'easy', marks: 1,
    text: "A line makes equal acute angles with the three coordinate axes. Its direction cosines are",
    options: ["$\\frac{1}{\\sqrt{3}}, \\frac{1}{\\sqrt{3}}, \\frac{1}{\\sqrt{3}}$", "$\\frac{1}{3}, \\frac{1}{3}, \\frac{1}{3}$", "$\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}$", "$1, 1, 1$"],
    answer: "Correct option: A) $\\frac{1}{\\sqrt{3}}, \\frac{1}{\\sqrt{3}}, \\frac{1}{\\sqrt{3}}$. Equal angles give $l = m = n$, and $l^{2} + m^{2} + n^{2} = 1$ gives $3l^{2} = 1$, so $l = \\frac{1}{\\sqrt{3}}$ for an acute angle. The choice $\\frac{1}{3}$ forgets the square root.",
  },
  {
    id: 'c12-3d-ex04', chapter: C, topic: DC, type: 'short', complexity: 'easy', marks: 2,
    text: "Find the direction ratios and the direction cosines of the line joining $P(1, 4, -2)$ and $Q(5, 0, 0)$.",
    answer: "Direction ratios of $PQ$: $5 - 1, 0 - 4, 0 - (-2)$, that is $4, -4, 2$. Since $\\sqrt{16 + 16 + 4} = 6$, the direction cosines are $\\frac{2}{3}, -\\frac{2}{3}, \\frac{1}{3}$.",
    steps: [{ step: "Finds the direction ratios $4, -4, 2$", marks: 1 }, { step: "Divides by $\\sqrt{4^{2} + 4^{2} + 2^{2}} = 6$ to get $\\frac{2}{3}, -\\frac{2}{3}, \\frac{1}{3}$", marks: 1 }],
  },
  {
    id: 'c12-3d-ex05', chapter: C, topic: EQ, type: 'mcq', complexity: 'easy', marks: 1,
    text: "The Cartesian equation of the line through the points $A(1, 2, -1)$ and $B(3, 5, 1)$ is",
    options: ["$\\frac{x-1}{3} = \\frac{y-2}{5} = \\frac{z+1}{1}$", "$\\frac{x-1}{2} = \\frac{y-2}{3} = \\frac{z+1}{-2}$", "$\\frac{x-1}{2} = \\frac{y-2}{3} = \\frac{z+1}{2}$", "$\\frac{x+1}{2} = \\frac{y+2}{3} = \\frac{z-1}{2}$"],
    answer: "Correct option: C) $\\frac{x-1}{2} = \\frac{y-2}{3} = \\frac{z+1}{2}$. The direction ratios are $3 - 1, 5 - 2, 1 - (-1) = 2, 3, 2$, and the line passes through $A(1, 2, -1)$. Using the coordinates of $B$ as the direction ratios is a common slip.",
  },
  {
    id: 'c12-3d-ex06', chapter: C, topic: EQ, type: 'mcq', complexity: 'easy', marks: 1,
    text: "The direction ratios of the line $\\frac{x - 1}{2} = \\frac{2y + 3}{6} = \\frac{z - 4}{-5}$ are",
    options: ["$2, 6, -5$", "$2, 3, 5$", "$1, - \\frac{3}{2}, 4$", "$2, 3, -5$"],
    answer: "Correct option: D) $2, 3, -5$. Write $\\frac{2y + 3}{6}$ as $\\frac{y + 3/2}{3}$, so the denominators become $2, 3, -5$. The coefficient of $y$ must be $1$ before the denominator is read off.",
  },
  {
    id: 'c12-3d-ex07', chapter: C, topic: EQ, type: 'mcq', complexity: 'easy', marks: 1,
    text: "The vector equation of the line $\\frac{x - 3}{2} = \\frac{y + 1}{-3} = \\frac{z}{4}$ is",
    options: ["$\\vec{r} = (3\\hat{i} - \\hat{j}) + \\lambda(2\\hat{i} - 3\\hat{j} + 4\\hat{k})$", "$\\vec{r} = (3\\hat{i} + \\hat{j}) + \\lambda(2\\hat{i} - 3\\hat{j} + 4\\hat{k})$", "$\\vec{r} = (3\\hat{i} - \\hat{j}) + \\lambda(2\\hat{i} + 3\\hat{j} + 4\\hat{k})$", "$\\vec{r} = (2\\hat{i} - 3\\hat{j} + 4\\hat{k}) + \\lambda(3\\hat{i} - \\hat{j})$"],
    answer: "Correct option: A) $\\vec{r} = (3\\hat{i} - \\hat{j}) + \\lambda(2\\hat{i} - 3\\hat{j} + 4\\hat{k})$. The line passes through $(3, -1, 0)$ (note $y + 1 = 0$ gives $y = -1$) and has direction ratios $2, -3, 4$.",
  },
  {
    id: 'c12-3d-ex08', chapter: C, topic: EQ, type: 'short', complexity: 'easy', marks: 2,
    text: "Find the Cartesian equation of the line passing through the points $(1, -2, 3)$ and $(2, 0, 1)$.",
    answer: "Direction ratios: $2 - 1, 0 + 2, 1 - 3 = 1, 2, -2$. The line through $(1, -2, 3)$ is $\\frac{x - 1}{1} = \\frac{y + 2}{2} = \\frac{z - 3}{-2}$.",
    steps: [{ step: "Finds the direction ratios $1, 2, -2$", marks: 1 }, { step: "Writes $\\frac{x - 1}{1} = \\frac{y + 2}{2} = \\frac{z - 3}{-2}$", marks: 1 }],
  },
  {
    id: 'c12-3d-ex09', chapter: C, topic: ANG, type: 'mcq', complexity: 'easy', marks: 1,
    text: "Two lines have direction ratios $2, -3, 4$ and $1, 2, 1$. The lines are",
    options: ["$parallel$", "$inclined at $60^\\circ$$", "$perpendicular$", "$inclined at $45^\\circ$$"],
    answer: "Correct option: C) $perpendicular$. $a_{1}a_{2} + b_{1}b_{2} + c_{1}c_{2} = 2 - 6 + 4 = 0$, so the lines are perpendicular. They are not parallel because the ratios $2 : 1$, $-3 : 2$ and $4 : 1$ are unequal.",
  },
  {
    id: 'c12-3d-ex10', chapter: C, topic: ANG, type: 'mcq', complexity: 'easy', marks: 1,
    text: "The cosine of the acute angle between the lines $\\vec{r} = \\lambda(\\hat{i} + \\hat{j} + \\hat{k})$ and $\\vec{r} = \\mu(\\hat{i} - \\hat{j} + \\hat{k})$ is",
    options: ["$\\frac{1}{\\sqrt{3}}$", "$\\frac{1}{3}$", "$1$", "$\\frac{1}{9}$"],
    answer: "Correct option: B) $\\frac{1}{3}$. $\\cos\\theta = \\frac{|1 - 1 + 1|}{\\sqrt{3}\\sqrt{3}} = \\frac{1}{3}$. The numerator alone ($1$) forgets to divide by the product of the lengths.",
  },
  {
    id: 'c12-3d-ex11', chapter: C, topic: ANG, type: 'mcq', complexity: 'easy', marks: 1,
    text: "The lines with direction ratios $2, k, 5$ and $3, -4, 2$ are perpendicular. The value of $k$ is",
    options: ["$4$", "$-4$", "$-1$", "$1$"],
    answer: "Correct option: A) $4$. Perpendicular lines satisfy $6 - 4k + 10 = 0$, so $4k = 16$ and $k = 4$.",
  },
  {
    id: 'c12-3d-ex12', chapter: C, topic: ANG, type: 'short', complexity: 'easy', marks: 2,
    text: "Find the angle between the line $\\frac{x + 1}{1} = \\frac{y - 3}{1} = \\frac{z}{0}$ and the $x$-axis.",
    answer: "The line has direction ratios $1, 1, 0$ and the $x$-axis has direction ratios $1, 0, 0$. So $\\cos\\theta = \\frac{|1|}{\\sqrt{2} \\cdot 1} = \\frac{1}{\\sqrt{2}}$, giving $\\theta = \\frac{\\pi}{4}$.",
    steps: [{ step: "Writes the direction ratios of both lines and applies $\\cos\\theta = \\frac{|a_{1}a_{2} + b_{1}b_{2} + c_{1}c_{2}|}{\\sqrt{a_{1}^{2} + b_{1}^{2} + c_{1}^{2}}\\sqrt{a_{2}^{2} + b_{2}^{2} + c_{2}^{2}}}$", marks: 1 }, { step: "Gets $\\cos\\theta = \\frac{1}{\\sqrt{2}}$, so $\\theta = \\frac{\\pi}{4}$", marks: 1 }],
  },
  {
    id: 'c12-3d-ex13', chapter: C, topic: SD, type: 'mcq', complexity: 'easy', marks: 1,
    text: "The shortest distance between the $x$-axis and the line $\\vec{r} = (4\\hat{i} + 7\\hat{k}) + \\mu\\hat{j}$ is",
    options: ["$4$", "$11$", "$7$", "$\\sqrt{65}$"],
    answer: "Correct option: C) $7$. The $x$-axis is $\\vec{r} = \\lambda\\hat{i}$, and $\\hat{i} \\times \\hat{j} = \\hat{k}$. The distance is the length of the projection of $4\\hat{i} + 7\\hat{k}$ on $\\hat{k}$, which is $7$. ($\\sqrt{65}$ is just the distance between two particular points.)",
  },
  {
    id: 'c12-3d-ex14', chapter: C, topic: SD, type: 'mcq', complexity: 'easy', marks: 1,
    text: "The distance between the parallel lines $\\vec{r} = \\lambda(2\\hat{i} - 2\\hat{j} + \\hat{k})$ and $\\vec{r} = 3\\hat{i} + \\mu(2\\hat{i} - 2\\hat{j} + \\hat{k})$ is",
    options: ["$3$", "$\\sqrt{5}$", "$3\\sqrt{5}$", "$\\frac{\\sqrt{5}}{3}$"],
    answer: "Correct option: B) $\\sqrt{5}$. $d = \\frac{|(\\vec{a}_{2} - \\vec{a}_{1}) \\times \\vec{b}|}{|\\vec{b}|}$ with $(3, 0, 0) \\times (2, -2, 1) = (0, -3, -6)$, of length $3\\sqrt{5}$, and $|\\vec{b}| = 3$. So $d = \\sqrt{5}$. The value $3\\sqrt{5}$ is the numerator alone.",
  },
  {
    id: 'c12-3d-ex15', chapter: C, topic: SD, type: 'short', complexity: 'easy', marks: 2,
    text: "Find the shortest distance between the lines $\\vec{r} = (3\\hat{i} - \\hat{j} + 2\\hat{k}) + \\lambda\\hat{i}$ and $\\vec{r} = (\\hat{i} + 4\\hat{j} + 7\\hat{k}) + \\mu\\hat{j}$.",
    answer: "Here $\\vec{b}_{1} \\times \\vec{b}_{2} = \\hat{i} \\times \\hat{j} = \\hat{k}$ and $\\vec{a}_{2} - \\vec{a}_{1} = -2\\hat{i} + 5\\hat{j} + 5\\hat{k}$. So $d = \\frac{|(\\vec{a}_{2} - \\vec{a}_{1}) \\cdot (\\vec{b}_{1} \\times \\vec{b}_{2})|}{|\\vec{b}_{1} \\times \\vec{b}_{2}|} = \\frac{|5|}{1} = 5$.",
    steps: [{ step: "Finds $\\vec{b}_{1} \\times \\vec{b}_{2} = \\hat{k}$ and $\\vec{a}_{2} - \\vec{a}_{1} = -2\\hat{i} + 5\\hat{j} + 5\\hat{k}$", marks: 1 }, { step: "Substitutes in the distance formula to get $5$", marks: 1 }],
  },
  {
    id: 'c12-3d-ex16', chapter: C, topic: FT, type: 'mcq', complexity: 'easy', marks: 1,
    text: "The image of the point $P(3, -2, 4)$ in the $x$-axis is",
    options: ["$3, 0, 0$", "$-3, 2, -4$", "$3, -2, -4$", "$3, 2, -4$"],
    answer: "Correct option: D) $3, 2, -4$. The foot of the perpendicular on the $x$-axis is $(3, 0, 0)$, and the image is as far beyond it as $P$ is before it, so the $y$ and $z$ coordinates change sign and $x$ stays $3$.",
  },
  {
    id: 'c12-3d-ex17', chapter: C, topic: FT, type: 'mcq', complexity: 'easy', marks: 1,
    text: "The length of the perpendicular from the point $(3, 5, -4)$ to the $y$-axis is",
    options: ["$5\\sqrt{2}$", "$3$", "$5$", "$7$"],
    answer: "Correct option: C) $5$. The foot of the perpendicular on the $y$-axis is $(0, 5, 0)$, so the length is $\\sqrt{3^{2} + 0 + (-4)^{2}} = 5$. Including the $y$-coordinate gives $5\\sqrt{2}$, which is the distance from the origin.",
  },
  {
    id: 'c12-3d-ex18', chapter: C, topic: FT, type: 'short', complexity: 'easy', marks: 2,
    text: "The foot of the perpendicular from a point $P$ to a line $L$ is $F(2, -1, 3)$ and the image of $P$ in $L$ is $Q(5, 1, -3)$. Find the coordinates of $P$.",
    answer: "$F$ is the midpoint of $PQ$. If $P = (a, b, c)$, then $\\frac{a + 5}{2} = 2$, $\\frac{b + 1}{2} = -1$ and $\\frac{c - 3}{2} = 3$, so $a = -1$, $b = -3$, $c = 9$. Hence $P = (-1, -3, 9)$.",
    steps: [{ step: "Uses that $F$ is the midpoint of $PQ$", marks: 1 }, { step: "Solves to get $P(-1, -3, 9)$", marks: 1 }],
  },
];
