import type { Class12Question } from '../types.js';

const t = String.raw;
const C = 'Relations and Functions';
const RST = 'Reflexive, symmetric and transitive relations';
const EQ = 'Equivalence relations and classes';
const OO = 'One-one and onto functions';
const BC = 'Bijective functions and counting';

function mc(n: number, topic: string, text: string, options: string[], correct: number, why: string): Class12Question {
  const L = 'ABCD'[correct];
  return { id: `c12-rf-ee${String(n).padStart(2, '0')}`, chapter: C, topic, type: 'mcq', complexity: 'easy', marks: 1, text, options, answer: `Correct option: ${L}) ${options[correct]}. ${why}` };
}
function sh(n: number, topic: string, text: string, answer: string, steps: [string, number][]): Class12Question {
  return { id: `c12-rf-ee${String(n).padStart(2, '0')}`, chapter: C, topic, type: 'short', complexity: 'easy', marks: 2, text, answer, steps: steps.map(([step, marks]) => ({ step, marks })) };
}

export const EASY_CH01: Class12Question[] = [
  mc(1, RST, t`Let $A = \{1, 2, 3\}$ and $R = \{(1,2), (2,1)\}$ be a relation on $A$. Then $R$ is`,
    ['reflexive only', 'symmetric only', 'transitive only', 'an equivalence relation'], 1,
    t`$(1,2)$ and $(2,1)$ are both in $R$, so it is symmetric. It is not reflexive since $(1,1) \notin R$, and not transitive since $(1,2), (2,1) \in R$ but $(1,1) \notin R$.`),
  mc(2, RST, t`Let $R$ be the relation on $\mathbb{N}$ defined by $a \, R \, b$ if $a$ divides $b$. Then $R$ is`,
    ['an equivalence relation', 'symmetric and transitive but not reflexive', 'reflexive and transitive but not symmetric', 'reflexive and symmetric but not transitive'], 2,
    t`Every $a$ divides itself, so $R$ is reflexive. If $a \mid b$ and $b \mid c$ then $a \mid c$, so it is transitive. But $2 \mid 6$ while $6 \nmid 2$, so it is not symmetric.`),
  mc(3, EQ, t`For the relation $a \, R \, b \iff (a - b)$ is divisible by $5$ on $\mathbb{Z}$, which of the following belongs to the equivalence class $[2]$?`,
    ['$4$', '$8$', '$11$', '$12$'], 3,
    t`$x \in [2]$ means $5$ divides $x - 2$. Only $12 - 2 = 10$ is a multiple of $5$; the differences for the others are $2$, $6$ and $9$.`),
  mc(4, EQ, t`The relation "$a - b$ is divisible by $4$" is an equivalence relation on $\mathbb{Z}$. The number of distinct equivalence classes is`,
    ['$4$', '$2$', '$8$', 'infinitely many'], 0,
    t`Every integer leaves remainder $0, 1, 2$ or $3$ on division by $4$, and integers with the same remainder are related. So there are exactly $4$ classes.`),
  mc(5, OO, t`The function $f : \mathbb{R} \to \mathbb{R}$ defined by $f(x) = x^{2} + 1$ is`,
    ['one-one and onto', 'one-one but not onto', 'onto but not one-one', 'neither one-one nor onto'], 3,
    t`$f(2) = f(-2) = 5$, so $f$ is not one-one. Its range is $[1, \infty)$, which is not all of $\mathbb{R}$, so it is not onto.`),
  mc(6, OO, t`The function $f : \mathbb{R} \to \mathbb{R}$ given by $f(x) = x^{3} - 2$ is`,
    ['one-one but not onto', 'onto but not one-one', 'both one-one and onto', 'neither one-one nor onto'], 2,
    t`$x_1^{3} - 2 = x_2^{3} - 2$ gives $x_1 = x_2$, so $f$ is one-one. For any $y$, $x = \sqrt[3]{y + 2}$ is real and $f(x) = y$, so $f$ is onto.`),
  mc(7, BC, t`The number of functions from a set with $3$ elements to a set with $2$ elements is`,
    ['$8$', '$9$', '$6$', '$5$'], 0,
    t`Each of the $3$ elements can be sent to $2$ possible images, giving $2^{3} = 8$ functions. ($3^{2} = 9$ is the count in the opposite direction.)`),
  mc(8, BC, t`The number of bijective functions from a set $A$ with $4$ elements to itself is`,
    ['$16$', '$24$', '$12$', '$256$'], 1,
    t`A bijection on $4$ elements is a rearrangement of them, so the count is $4! = 24$.`),
  mc(9, BC, t`Let $A$ and $B$ be finite sets, each with $5$ elements, and let $f : A \to B$ be one-one. Then $f$ is`,
    ['constant', 'not onto', 'many-one', 'onto as well'], 3,
    t`A one-one function sends the $5$ elements of $A$ to $5$ distinct elements of $B$, and $B$ has only $5$ elements, so every element of $B$ is used. Hence $f$ is onto.`),
  mc(10, RST, t`The number of reflexive relations on a set with $4$ elements is`,
    ['$16$', '$12$', '$4096$', '$65536$'], 2,
    t`$A \times A$ has $16$ pairs. The $4$ diagonal pairs must be present, and each of the other $12$ pairs is free, so there are $2^{12} = 4096$ reflexive relations. ($2^{16} = 65536$ counts all relations.)`),

  sh(11, RST, t`Let $R = \{(1,1), (2,2), (1,3), (3,1)\}$ be a relation on $A = \{1, 2, 3\}$. Is $R$ reflexive? Is it symmetric? Give a reason for each.`,
    t`Not reflexive, because $(3,3) \notin R$. Symmetric, because $(1,3) \in R$ has its partner $(3,1) \in R$, and the pairs $(1,1), (2,2)$ are their own partners.`,
    [['Shows R is not reflexive, naming (3,3)', 1], ['Shows R is symmetric', 1]]),
  sh(12, OO, t`Check whether $f : \mathbb{Z} \to \mathbb{Z}$ defined by $f(x) = x^{2}$ is one-one and whether it is onto.`,
    t`Not one-one, because $f(1) = f(-1) = 1$ although $1 \neq -1$. Not onto, because $2$ is not the square of any integer.`,
    [['Shows f is not one-one with a counter-example', 1], ['Shows f is not onto with a counter-example', 1]]),
  sh(13, BC, t`Find the number of one-one functions from $A = \{1, 2, 3, 4\}$ to $B = \{a, b, c, d, e\}$.`,
    t`The images of $1, 2, 3, 4$ can be chosen in $5 \times 4 \times 3 \times 2$ ways, so there are $120$ one-one functions.`,
    [['Uses 5 x 4 x 3 x 2 (or the formula 5P4)', 1], ['Gets 120', 1]]),
  sh(14, EQ, t`For the equivalence relation $R = \{(a, b) : a - b \text{ is divisible by } 4\}$ on $\mathbb{Z}$, write the equivalence classes $[0]$ and $[3]$.`,
    t`$[0] = \{x : 4 \text{ divides } x\} = \{\ldots, -8, -4, 0, 4, 8, \ldots\}$ and $[3] = \{x : 4 \text{ divides } x - 3\} = \{\ldots, -5, -1, 3, 7, 11, \ldots\}$.`,
    [['Writes [0] as the multiples of 4', 1], ['Writes [3] as the numbers 4k + 3', 1]]),
];
