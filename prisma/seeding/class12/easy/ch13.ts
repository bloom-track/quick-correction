import type { Class12Question } from '../types.js';

const C = "Probability";
const COND = "Conditional probability";
const MULT = "Multiplication theorem and independent events";
const BAYES = "Total probability and Bayes' theorem";
const RV = "Random variables and their mean";

export const EASY_CH13: Class12Question[] = [
  {
    id: 'c12-prob-ex01', chapter: C, topic: COND, type: 'mcq', complexity: 'easy', marks: 1,
    text: "For two events $A$ and $B$, $P(A) = 0.5$ and $P(A \\cap B) = 0.2$. Then $P(B \\mid A)$ is",
    options: ["$0.1$", "$0.4$", "$0.2$", "$0.7$"],
    answer: "Correct option: B) $0.4$. $P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)} = \\frac{0.2}{0.5} = 0.4$. The value $0.2$ is $P(A \\cap B)$ itself, without dividing by $P(A)$.",
  },
  {
    id: 'c12-prob-ex02', chapter: C, topic: COND, type: 'mcq', complexity: 'easy', marks: 1,
    text: "Two fair coins are tossed together. Given that at least one of them shows a head, the probability that both show heads is",
    options: ["$\\frac{1}{2}$", "$\\frac{1}{4}$", "$\\frac{2}{3}$", "$\\frac{1}{3}$"],
    answer: "Correct option: D) $\\frac{1}{3}$. The reduced sample space is $\\{HH, HT, TH\\}$, which has $3$ outcomes, and only $HH$ has both heads, so the probability is $\\frac{1}{3}$. The answer $\\frac{1}{4}$ ignores the given condition.",
  },
  {
    id: 'c12-prob-ex03', chapter: C, topic: COND, type: 'mcq', complexity: 'easy', marks: 1,
    text: "A fair die is rolled once. Given that the number shown is odd, the probability that it is a prime number is",
    options: ["$\\frac{2}{3}$", "$\\frac{1}{2}$", "$\\frac{1}{3}$", "$\\frac{5}{6}$"],
    answer: "Correct option: A) $\\frac{2}{3}$. The odd numbers are $1, 3, 5$ and the primes among them are $3$ and $5$, so $P = \\frac{2}{3}$. The answer $\\frac{1}{3}$ divides by all six outcomes instead of the three odd ones.",
  },
  {
    id: 'c12-prob-ex04', chapter: C, topic: COND, type: 'short', complexity: 'easy', marks: 2,
    text: "A card is drawn at random from a well-shuffled pack of $52$ cards. Given that it is a diamond, find the probability that it is a face card (jack, queen or king).",
    answer: "Let $D$ be \"the card is a diamond\" and $F$ \"the card is a face card\". $P(D) = \\frac{13}{52}$ and $P(D \\cap F) = \\frac{3}{52}$. So $P(F \\mid D) = \\frac{P(D \\cap F)}{P(D)} = \\frac{3/52}{13/52} = \\frac{3}{13}$.",
    steps: [{ step: "Finds $P(D) = \\frac{13}{52}$ and $P(D \\cap F) = \\frac{3}{52}$", marks: 1 }, { step: "Uses $P(F \\mid D) = \\frac{P(D \\cap F)}{P(D)} = \\frac{3}{13}$", marks: 1 }],
  },
  {
    id: 'c12-prob-ex05', chapter: C, topic: MULT, type: 'mcq', complexity: 'easy', marks: 1,
    text: "If $A$ and $B$ are independent events with $P(A) = 0.7$ and $P(B) = 0.2$, then $P(A \\cap B)$ is",
    options: ["$0.9$", "$0.5$", "$0.14$", "$0.06$"],
    answer: "Correct option: C) $0.14$. For independent events $P(A \\cap B) = P(A)P(B) = 0.7 \\times 0.2 = 0.14$. Adding the probabilities ($0.9$) is the mistake to avoid.",
  },
  {
    id: 'c12-prob-ex06', chapter: C, topic: MULT, type: 'mcq', complexity: 'easy', marks: 1,
    text: "For events $A$ and $B$, $P(A) = 0.6$, $P(B) = 0.5$ and $P(A \\cap B) = 0.3$. Then $A$ and $B$ are",
    options: ["$mutually exclusive$", "$complementary events$", "$neither independent nor mutually exclusive$", "$independent$"],
    answer: "Correct option: D) $independent$. $P(A)P(B) = 0.6 \\times 0.5 = 0.3 = P(A \\cap B)$, so the events are independent. They are not mutually exclusive, because $P(A \\cap B) \\ne 0$.",
  },
  {
    id: 'c12-prob-ex07', chapter: C, topic: MULT, type: 'mcq', complexity: 'easy', marks: 1,
    text: "A fair coin is tossed and a fair die is thrown. The probability of getting a head and a number greater than $4$ is",
    options: ["$\\frac{1}{6}$", "$\\frac{1}{3}$", "$\\frac{1}{2}$", "$\\frac{1}{12}$"],
    answer: "Correct option: A) $\\frac{1}{6}$. The two experiments are independent: $P(\\text{head}) = \\frac{1}{2}$ and $P(\\text{number} > 4) = \\frac{2}{6} = \\frac{1}{3}$, so the probability is $\\frac{1}{2} \\times \\frac{1}{3} = \\frac{1}{6}$.",
  },
  {
    id: 'c12-prob-ex08', chapter: C, topic: MULT, type: 'mcq', complexity: 'easy', marks: 1,
    text: "Two cards are drawn one after the other from a well-shuffled pack of $52$ cards, the first card being replaced before the second is drawn. The probability that both cards are kings is",
    options: ["$\\frac{1}{221}$", "$\\frac{1}{13}$", "$\\frac{1}{169}$", "$\\frac{4}{169}$"],
    answer: "Correct option: C) $\\frac{1}{169}$. With replacement the draws are independent, so $P = \\frac{4}{52} \\times \\frac{4}{52} = \\frac{1}{169}$. The value $\\frac{1}{221}$ is the answer when the first card is not replaced.",
  },
  {
    id: 'c12-prob-ex09', chapter: C, topic: MULT, type: 'short', complexity: 'easy', marks: 2,
    text: "The probability of rain on Saturday is $0.3$ and on Sunday is $0.4$, and the two days are independent. Find the probability that it rains (i) on both days, (ii) on at least one of the two days.",
    answer: "(i) $P(\\text{both}) = 0.3 \\times 0.4 = 0.12$. (ii) $P(\\text{at least one}) = 1 - P(\\text{no rain on both days}) = 1 - 0.7 \\times 0.6 = 1 - 0.42 = 0.58$.",
    steps: [{ step: "Finds the probability of rain on both days, $0.12$", marks: 1 }, { step: "Finds the probability of rain on at least one day, $1 - 0.7 \\times 0.6 = 0.58$", marks: 1 }],
  },
  {
    id: 'c12-prob-ex10', chapter: C, topic: BAYES, type: 'mcq', complexity: 'easy', marks: 1,
    text: "Machine $A$ makes $60\\%$ of the items in a factory and machine $B$ makes the other $40\\%$. Of the items from $A$, $5\\%$ are defective and of those from $B$, $10\\%$ are defective. The probability that an item chosen at random is defective is",
    options: ["$0.15$", "$0.07$", "$0.075$", "$0.04$"],
    answer: "Correct option: B) $0.07$. $P(D) = 0.6 \\times 0.05 + 0.4 \\times 0.10 = 0.03 + 0.04 = 0.07$. Adding $0.05$ and $0.10$ ignores how much each machine contributes.",
  },
  {
    id: 'c12-prob-ex11', chapter: C, topic: BAYES, type: 'mcq', complexity: 'easy', marks: 1,
    text: "$E_{1}$, $E_{2}$ and $E_{3}$ are mutually exclusive and exhaustive events with $P(E_{1}) = 0.2$ and $P(E_{2}) = 0.5$. Then $P(E_{3})$ is",
    options: ["$0.3$", "$0.7$", "$0.1$", "$0.5$"],
    answer: "Correct option: A) $0.3$. The probabilities of a partition add up to $1$, so $P(E_{3}) = 1 - 0.2 - 0.5 = 0.3$.",
  },
  {
    id: 'c12-prob-ex12', chapter: C, topic: BAYES, type: 'mcq', complexity: 'easy', marks: 1,
    text: "Two bags $E_{1}$ and $E_{2}$ are equally likely to be chosen. The probability of drawing a red ball is $0.3$ from $E_{1}$ and $0.1$ from $E_{2}$. If a red ball is drawn, the probability that it came from $E_{1}$ is",
    options: ["$0.3$", "$0.25$", "$0.75$", "$0.5$"],
    answer: "Correct option: C) $0.75$. By Bayes' theorem, $P(E_{1} \\mid R) = \\frac{\\frac{1}{2}(0.3)}{\\frac{1}{2}(0.3) + \\frac{1}{2}(0.1)} = \\frac{0.15}{0.20} = 0.75$.",
  },
  {
    id: 'c12-prob-ex13', chapter: C, topic: BAYES, type: 'short', complexity: 'easy', marks: 2,
    text: "A student goes to school by bus with probability $0.7$ and by car with probability $0.3$. The probability of reaching late is $0.2$ when going by bus and $0.1$ when going by car. Find the probability that the student reaches late.",
    answer: "Let $L$ be \"late\". By the theorem of total probability, $P(L) = P(\\text{bus})P(L \\mid \\text{bus}) + P(\\text{car})P(L \\mid \\text{car}) = 0.7 \\times 0.2 + 0.3 \\times 0.1 = 0.14 + 0.03 = 0.17$.",
    steps: [{ step: "Writes $P(L) = P(\\text{bus})P(L \\mid \\text{bus}) + P(\\text{car})P(L \\mid \\text{car})$", marks: 1 }, { step: "Substitutes to get $0.17$", marks: 1 }],
  },
  {
    id: 'c12-prob-ex14', chapter: C, topic: RV, type: 'mcq', complexity: 'easy', marks: 1,
    text: "A random variable $X$ takes the values $0, 1, 2$ with probabilities $0.2$, $k$ and $0.5$ respectively. The value of $k$ is",
    options: ["$0.7$", "$0.3$", "$0.2$", "$0.1$"],
    answer: "Correct option: B) $0.3$. The probabilities add up to $1$, so $0.2 + k + 0.5 = 1$ and $k = 0.3$.",
  },
  {
    id: 'c12-prob-ex15', chapter: C, topic: RV, type: 'mcq', complexity: 'easy', marks: 1,
    text: "A random variable $X$ takes the values $1, 2, 3$ with probabilities $0.2$, $0.5$ and $0.3$ respectively. The mean of $X$ is",
    options: ["$2$", "$1.9$", "$1$", "$2.1$"],
    answer: "Correct option: D) $2.1$. $E(X) = 1(0.2) + 2(0.5) + 3(0.3) = 0.2 + 1 + 0.9 = 2.1$. The value $2$ is the plain average of $1, 2, 3$, which ignores the probabilities.",
  },
  {
    id: 'c12-prob-ex16', chapter: C, topic: RV, type: 'mcq', complexity: 'easy', marks: 1,
    text: "$X$ is the number of heads when a fair coin is tossed twice. Then $P(X \\ge 1)$ is",
    options: ["$\\frac{1}{2}$", "$\\frac{1}{4}$", "$\\frac{3}{4}$", "$1$"],
    answer: "Correct option: C) $\\frac{3}{4}$. $X$ takes the values $0, 1, 2$ with probabilities $\\frac{1}{4}, \\frac{1}{2}, \\frac{1}{4}$. So $P(X \\ge 1) = \\frac{1}{2} + \\frac{1}{4} = \\frac{3}{4}$.",
  },
  {
    id: 'c12-prob-ex17', chapter: C, topic: RV, type: 'short', complexity: 'easy', marks: 2,
    text: "A fair coin is tossed twice. If $X$ is the number of tails, find the probability distribution of $X$ and its mean.",
    answer: "$X$ takes the values $0, 1, 2$ with $P(X = 0) = \\frac{1}{4}$, $P(X = 1) = \\frac{1}{2}$ and $P(X = 2) = \\frac{1}{4}$. The mean is $E(X) = 0 \\cdot \\frac{1}{4} + 1 \\cdot \\frac{1}{2} + 2 \\cdot \\frac{1}{4} = 1$.",
    steps: [{ step: "Writes the distribution $\\frac{1}{4}, \\frac{1}{2}, \\frac{1}{4}$ for $X = 0, 1, 2$", marks: 1 }, { step: "Finds $E(X) = 1$", marks: 1 }],
  },
  {
    id: 'c12-prob-ex18', chapter: C, topic: RV, type: 'short', complexity: 'easy', marks: 2,
    text: "In a game, a fair die is rolled once. A player wins Rs $6$ if a six appears and loses Rs $1$ otherwise. If $X$ is the amount won (a loss counts as negative), find the probability distribution of $X$ and the expected value of $X$.",
    answer: "$X$ takes the value $6$ with probability $\\frac{1}{6}$ and the value $-1$ with probability $\\frac{5}{6}$. So $E(X) = 6 \\cdot \\frac{1}{6} + (-1) \\cdot \\frac{5}{6} = 1 - \\frac{5}{6} = \\frac{1}{6}$, that is, Rs $\\frac{1}{6}$.",
    steps: [{ step: "Writes the distribution: $P(X = 6) = \\frac{1}{6}$, $P(X = -1) = \\frac{5}{6}$", marks: 1 }, { step: "Finds $E(X) = \\frac{1}{6}$", marks: 1 }],
  },
];
