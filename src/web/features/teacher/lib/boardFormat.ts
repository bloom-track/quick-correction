/**
 * The wording and numbering of a CBSE board paper, worked out from the questions
 * actually on the paper. Shared by the PDF (ExamPaper) and the Word file so the
 * two cannot drift apart. `**text**` marks bold.
 */
import type { LayoutSection, Question } from './types';

export type PaperInfo = { title: string; eyebrow?: string; pattern?: string; questions: Question[]; layout?: LayoutSection[] | null };
export type Item = { q: Question; n: number; caseNo?: number };
export type BoardSection = {
  title: string; letter: string; type: string;
  /** "Section A", or the title as it is for the questions added to reach a custom total. */
  heading: string; items: Item[]; marks: number;
  /** The marks of every question here, or null when they differ and each must show its own. */
  each: number | null;
  note: string;
};

export const AR_CODES = [
  'Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).',
  'Both Assertion (A) and Reason (R) are true, but Reason (R) is **not** the correct explanation of Assertion (A).',
  'Assertion (A) is true, but Reason (R) is false.',
  'Assertion (A) is false, but Reason (R) is true.',
];

/** The assertion and the reason, when the question can use the common codes printed above it. */
export function assertionReason(q: Pick<Question, 'type' | 'text' | 'options'>): { assertion: string; reason: string } | null {
  if (q.type !== 'assertion_reason' || q.options?.length !== 4) return null;
  const [a, b, c, d] = q.options.map((o) => String(o).toLowerCase());
  // A question whose options are worded or ordered differently keeps its own.
  const standard = /both/.test(a) && !/\bnot\b/.test(a) && /both/.test(b) && /\bnot\b/.test(b)
    && /true.*false/.test(c) && /false.*true/.test(d);
  const m = q.text.match(/^\s*Assertion\s*(?:\(A\))?\s*:\s*([\s\S]*?)\s*Reason\s*(?:\(R\))?\s*:\s*([\s\S]*?)\s*$/i);
  return standard && m ? { assertion: m[1], reason: m[2] } : null;
}

const list = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];
const marksText = (n: number) => `**${n}** mark${n === 1 ? '' : 's'}`;

/** The name of a kind of question, singular when there is only one. */
function kind(type: string, each: number | null, count: number) {
  const name = kindName(type, each);
  return count === 1 ? name.replace('Questions (MCQs)', 'Question (MCQ)').replace(/questions$/, 'question') : name;
}

function kindName(type: string, each: number | null) {
  if (type === 'mcq') return 'Multiple Choice Questions (MCQs)';
  if (type === 'case') return 'case study based questions';
  if (type === 'long') return 'Long Answer (LA) type questions';
  return each === 2 ? 'Very Short Answer (VSA) type questions' : 'Short Answer (SA) type questions';
}

/** "Questions no. 1 to 18" / "Question no. 5". */
const span = (items: Item[]) => (items.length === 1 ? `Question no. **${items[0].n}** is` : `Questions no. **${items[0].n}** to **${items[items.length - 1].n}** are`);

export function boardPaper({ title, eyebrow, pattern, questions, layout }: PaperInfo) {
  const total = questions.reduce((n, q) => n + q.marks, 0);
  const order: string[] = [];
  for (const q of questions) if (!order.includes(q.section)) order.push(q.section);

  let n = 0, caseNo = 0;
  const sections: BoardSection[] = order.map((name) => {
    const qs = questions.filter((q) => q.section === name);
    const type = layout?.find((l) => l.title === name)?.type ?? (qs[0].parts ? 'case' : qs[0].options ? 'mcq' : 'short');
    const items = qs.map((q) => ({ q, n: ++n, caseNo: type === 'case' ? ++caseNo : undefined }));
    const same = new Set(qs.map((q) => q.marks)).size === 1;
    const marks = qs.reduce((x, q) => x + q.marks, 0);
    const each = same ? qs[0].marks : null;
    const count = qs.length;
    const note = `This section has **${count}** ${kind(type, each, count)}${each ? ` carrying ${marksText(each)}${count > 1 ? ' each' : ''}` : ''}.`;
    const letter = name.replace(/^Section\s+/i, '');
    return { title: name, letter, heading: letter === name ? name : `Section ${letter}`, type, items, marks, each, note };
  });

  // "Class 10 · Mathematics (Standard)": a Basic paper is set from the Standard syllabus, so the pattern says which it is.
  const [cls = '', subjectName = 'Mathematics'] = (eyebrow ?? '').split('·').map((s) => s.trim());
  const classNo = cls.match(/\d+/)?.[0] ?? '';
  const basic = /\(basic\)/i.test(pattern || title);
  const level = classNo === '10' && /math/i.test(subjectName) ? (basic ? ' (Basic)' : ' (Standard)') : '';
  const subject = `${subjectName.replace(/\s*\((standard|basic)\)/i, '')}${level}`;
  // Our own code in the board's style: /P/ marks it as a practice paper, not a CBSE one.
  const code = `${classNo === '12' ? '65' : classNo === '10' ? (basic ? '430' : '30') : classNo || '00'}/P/1`;

  const lettered = sections.filter((s) => s.heading !== s.title || /^Section\s/i.test(s.title));
  const others = sections.filter((s) => !lettered.includes(s));
  const instructions = [
    `This question paper contains **${questions.length}** questions. **All** questions are **compulsory**.`,
    `${lettered.length === 1
      ? `This question paper has one section, **${lettered[0].heading}**`
      : `This question paper is divided into **${WORDS[lettered.length] ?? lettered.length}** Sections – ${list(lettered.map((s) => `**${s.letter}**`))}`}${others.length ? `, followed by ${list(others.map((s) => `**${s.title}**`))}` : ''}.`,
    ...sections.map((s) => {
      const ar = s.items.filter((i) => i.q.type === 'assertion_reason');
      const rest = s.items.filter((i) => i.q.type !== 'assertion_reason');
      const carrying = s.each ? `carrying ${marksText(s.each)}${s.items.length > 1 ? ' each' : ''}` : `of ${marksText(s.marks)} in all`;
      // Assertion-reason named separately only when it closes the section, as it does on a board paper.
      if (s.type === 'mcq' && ar.length && rest.length && ar[0].n > rest[rest.length - 1].n) {
        const arText = ar.length === 1 ? `question number **${ar[0].n}** is an Assertion-Reason based question` : `questions number ${list(ar.map((i) => `**${i.n}**`))} are Assertion-Reason based questions`;
        return `In **${s.heading},** ${span(rest)} ${rest.length === 1 ? 'a ' : ''}${kind('mcq', s.each, rest.length)} and ${arText} of ${s.each ? `${marksText(s.each)} each` : marksText(s.marks)}.`;
      }
      return `In **${s.heading},** ${span(s.items)} ${s.items.length === 1 ? 'a ' : ''}${kind(s.type, s.each, s.items.length)} ${carrying}.`;
    }),
  ];
  const choices = sections.map((s) => ({ s, k: s.items.filter((i) => i.q.alternate).length })).filter((c) => c.k);
  instructions.push(choices.length
    ? `There is no overall choice. However, an internal choice has been provided in ${list(choices.map(({ s, k }) => `${k} question${k === 1 ? '' : 's'} in ${s.heading}`))}.`
    : 'There is no overall choice.');
  if (classNo === '10' && /math/i.test(subject)) instructions.push('Draw neat diagrams wherever required. Take π = 22/7 wherever required, if not stated.');
  instructions.push('Use of calculator is **not** allowed.');

  return { total, sections, instructions, code, subject, className: cls, board: total >= 70 };
}

export const roman = (i: number) => ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x', 'xi', 'xii', 'xiii', 'xiv', 'xv'][i] ?? String(i + 1);

/** The common instruction, printed once before the first assertion-reason question of a section. */
export function arIntroFor(items: Item[]): { at: number; text: string } | null {
  const ar = items.filter((i) => assertionReason(i.q));
  if (!ar.length) return null;
  const which = ar.length === 1
    ? `Question number **${ar[0].n}** is an Assertion and Reason based question.`
    : `Questions number ${list(ar.map((i) => `**${i.n}**`))} are Assertion and Reason based questions.`;
  return { at: ar[0].n, text: `${which} Two statements are given, one labelled Assertion (A) and the other labelled Reason (R). Select the correct answer from the codes (A), (B), (C) and (D) as given below.` };
}
