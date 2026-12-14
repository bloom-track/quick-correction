import type { Class12Question } from '../types.js';

const C = "Linear Programming";
const FORM = "Formulating a linear programming problem";
const GRAPH = "Graphical method and corner points";
const UNB = "Unbounded feasible regions";

export const EASY_CH12: Class12Question[] = [
  {
    id: 'c12-lpp-ex01', chapter: C, topic: FORM, type: 'mcq', complexity: 'easy', marks: 1,
    text: "A farmer grows wheat on $x$ acres and maize on $y$ acres. The profit is Rs $12000$ per acre of wheat and Rs $9000$ per acre of maize. The objective function for maximising the total profit is",
    options: ["$Z = 9000x + 12000y$", "$Z = 12000x + 9000y$", "$Z = 21000(x + y)$", "$Z = 12000x + 9000y \\le 21000$"],
    answer: "Correct option: B) $Z = 12000x + 9000y$. Each acre of wheat adds Rs $12000$ and each acre of maize adds Rs $9000$, so $Z = 12000x + 9000y$. The objective function is an expression to be maximised, not an inequality.",
  },
  {
    id: 'c12-lpp-ex02', chapter: C, topic: FORM, type: 'mcq', complexity: 'easy', marks: 1,
    text: "A diet must supply at least $40$ units of vitamin A. One kg of food $P$ gives $5$ units and one kg of food $Q$ gives $8$ units. If $x$ kg of $P$ and $y$ kg of $Q$ are used, the vitamin constraint is",
    options: ["$5x + 8y \\le 40$", "$8x + 5y \\ge 40$", "$5x + 8y = 40$", "$5x + 8y \\ge 40$"],
    answer: "Correct option: D) $5x + 8y \\ge 40$. The vitamin supplied is $5x + 8y$ and it must be at least $40$, so $5x + 8y \\ge 40$. Swapping the coefficients or reversing the sign changes the meaning.",
  },
  {
    id: 'c12-lpp-ex03', chapter: C, topic: FORM, type: 'mcq', complexity: 'easy', marks: 1,
    text: "A trader has Rs $5000$ to spend on pens at Rs $20$ each and notebooks at Rs $50$ each. If she buys $x$ pens and $y$ notebooks, the budget constraint is",
    options: ["$2x + 5y \\le 500$", "$2x + 5y \\ge 500$", "$5x + 2y \\le 500$", "$20x + 50y \\le 500$"],
    answer: "Correct option: A) $2x + 5y \\le 500$. The money spent is $20x + 50y$, which cannot exceed $5000$. Dividing by $10$ gives $2x + 5y \\le 500$.",
  },
  {
    id: 'c12-lpp-ex04', chapter: C, topic: FORM, type: 'short', complexity: 'easy', marks: 2,
    text: "A tailor makes $x$ shirts and $y$ trousers a day. The profit is Rs $100$ on a shirt and Rs $150$ on a trouser. A shirt needs $2$ hours of stitching and a trouser needs $3$ hours, and at most $48$ hours of stitching are available in a day. Write the objective function and all the constraints.",
    answer: "Maximise $Z = 100x + 150y$ subject to the stitching constraint $2x + 3y \\le 48$ and the non-negativity constraints $x \\ge 0$, $y \\ge 0$.",
    steps: [{ step: "Writes the objective function $Z = 100x + 150y$ to be maximised", marks: 1 }, { step: "Writes $2x + 3y \\le 48$ and $x, y \\ge 0$", marks: 1 }],
  },
  {
    id: 'c12-lpp-ex05', chapter: C, topic: GRAPH, type: 'mcq', complexity: 'easy', marks: 1,
    text: "The corner points of the bounded feasible region of an LPP are $(0, 0)$, $(5, 0)$, $(3, 4)$ and $(0, 5)$. The maximum value of $Z = 4x + 3y$ is",
    options: ["$20$", "$15$", "$24$", "$27$"],
    answer: "Correct option: C) $24$. The values of $Z$ at the corner points are $0, 20, 24, 15$, so the maximum is $24$, attained at $(3, 4)$.",
  },
  {
    id: 'c12-lpp-ex06', chapter: C, topic: GRAPH, type: 'mcq', complexity: 'easy', marks: 1,
    text: "The bounded feasible region of an LPP has corner points $(1, 1)$, $(4, 1)$, $(4, 3)$ and $(1, 2)$. The minimum value of $Z = 3x + 2y$ is",
    options: ["$7$", "$14$", "$18$", "$5$"],
    answer: "Correct option: D) $5$. The values of $Z$ at the corner points are $5, 14, 18, 7$, so the minimum is $5$ at $(1, 1)$. The value $18$ is the maximum.",
  },
  {
    id: 'c12-lpp-ex07', chapter: C, topic: GRAPH, type: 'mcq', complexity: 'easy', marks: 1,
    text: "The number of corner points of the feasible region determined by $x + y \\le 4$, $x + y \\ge 2$, $x \\ge 0$, $y \\ge 0$ is",
    options: ["$4$", "$2$", "$3$", "$5$"],
    answer: "Correct option: A) $4$. The corner points are $(2, 0)$, $(4, 0)$, $(0, 4)$ and $(0, 2)$, so there are $4$. The region is the strip between two parallel lines, cut off by the axes.",
  },
  {
    id: 'c12-lpp-ex08', chapter: C, topic: GRAPH, type: 'short', complexity: 'easy', marks: 2,
    text: "A bounded feasible region has corner points $(0, 1)$, $(2, 0)$, $(4, 2)$ and $(1, 5)$. Find the maximum and minimum values of $Z = x + 3y$ on it.",
    answer: "At $(0, 1)$, $Z = 3$; at $(2, 0)$, $Z = 2$; at $(4, 2)$, $Z = 10$; at $(1, 5)$, $Z = 16$. So the maximum value is $16$ at $(1, 5)$ and the minimum value is $2$ at $(2, 0)$.",
    steps: [{ step: "Evaluates $Z$ at all four corner points: $3, 2, 10, 16$", marks: 1 }, { step: "States the maximum $16$ and the minimum $2$", marks: 1 }],
  },
  {
    id: 'c12-lpp-ex09', chapter: C, topic: UNB, type: 'mcq', complexity: 'easy', marks: 1,
    text: "The feasible region determined by $x + y \\ge 4$, $x \\ge 0$, $y \\ge 0$ is unbounded. The number of its corner points is",
    options: ["$1$", "$3$", "$2$", "$4$"],
    answer: "Correct option: C) $2$. The corner points are where the line $x + y = 4$ meets the axes, namely $(4, 0)$ and $(0, 4)$, so there are $2$.",
  },
  {
    id: 'c12-lpp-ex10', chapter: C, topic: UNB, type: 'short', complexity: 'easy', marks: 2,
    text: "The feasible region determined by $x + y \\ge 4$, $x \\ge 0$, $y \\ge 0$ is unbounded, with corner points $(4, 0)$ and $(0, 4)$. Find the minimum value of $Z = 3x + 5y$ on it, and say whether $Z$ has a maximum.",
    answer: "At $(4, 0)$, $Z = 12$ and at $(0, 4)$, $Z = 20$. The open half-plane $3x + 5y < 12$ has no point in common with the region, because $3x + 5y \\ge 3(x + y) \\ge 12$ there. So the minimum value is $12$. $Z$ has no maximum, because the region is unbounded and $Z$ can be made as large as we like, for example at $(t, 0)$ with large $t$.",
    steps: [{ step: "Finds $Z = 12$ and $Z = 20$ at the corner points and checks that $3x + 5y < 12$ has no common point with the region, so the minimum is $12$", marks: 1 }, { step: "States that $Z$ has no maximum because the region is unbounded", marks: 1 }],
  },
];
