/**
 * Paper generator: fills a pattern's sections from the question bank.
 *
 * A pattern says "Section B: 5 short-answer questions of 2 marks". For each
 * section this picks that many active questions of that type and marks from
 * the chosen chapters, one at a time, always taking the question that best
 * closes the gaps so far: chapters in proportion to how the board weights them,
 * difficulty in the board's mix for that section, and as many topics as it can.
 * It avoids the teacher's recent questions, and topics still waiting on the
 * syllabus check, unless nothing else fits. `variant` gives a different paper
 * for the same request.
 *
 * A full 80-mark CBSE paper over all chapters also adds up to the board's marks
 * for each unit exactly (units.ts), choices and swaps included. A teacher can
 * give their own marks per chapter instead, which any pattern then follows.
 */
import { databaseClass } from '@bloomneo/appkit/database';
import { errorClass } from '@bloomneo/appkit/error';
import type { LayoutSection, QuestionType } from './questions.js';
import { areTwins, wordsOf } from './twins.js';
import { planUnits, unitsFor, type Unit } from './units.js';

const error = errorClass.get();

type Sec = { title: string; type: QuestionType; count: number; marksEach: number; note: string; choices?: number };
type Q = { id: string; type: string; marks: number; topicId: string; chapterId: string; complexity: string; hasAnswer: boolean; held: boolean; doubtful: boolean; words: Set<string> };

/** Easy, medium, hard shares per slot, from the board papers (docs/content/QUESTION_BANK_PLAN.md). */
const MIX: Record<string, Record<string, number>> = {
  A: { easy: 0.5, medium: 0.45, hard: 0.05 },
  B: { easy: 0.25, medium: 0.7, hard: 0.05 },
  C: { easy: 0.05, medium: 0.75, hard: 0.2 },
  D: { easy: 0, medium: 0.45, hard: 0.55 },
  E: { easy: 0, medium: 0.9, hard: 0.1 },
};
/** Class 10 Basic asks for more recall than Standard; until questions are tagged by thinking level, that means easier ones. */
const BASIC_MIX: Record<string, Record<string, number>> = {
  A: { easy: 0.75, medium: 0.25, hard: 0 },
  B: { easy: 0.65, medium: 0.35, hard: 0 },
  C: { easy: 0.4, medium: 0.55, hard: 0.05 },
  D: { easy: 0.2, medium: 0.65, hard: 0.15 },
  E: { easy: 0.3, medium: 0.7, hard: 0 },
};
const slotOf = (type: string, marks: number) => (type === 'case' ? 'E' : type === 'long' ? 'D' : type === 'short' ? (marks <= 2 ? 'B' : 'C') : 'A');
/** A multiple-choice section also takes assertion-reason questions: about 1 in 10, as on the board. */
const fitsType = (qType: string, sectionType: string) => qType === sectionType || (sectionType === 'mcq' && qType === 'assertion_reason');

/**
 * Moves assertion-reason questions to the end of a multiple-choice section, keeping
 * every other question, and the assertion-reason ones among themselves, in their order.
 */
export function assertionReasonLast(ids: string[], typeOf: Map<string, string>): string[] {
  const isAr = (id: string) => typeOf.get(id) === 'assertion_reason';
  return [...ids.filter((id) => !isAr(id)), ...ids.filter(isAr)];
}

/** Small seeded generator, so a given variant always builds the same paper. */
function rng(seed: number) {
  let a = (seed * 2654435761) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Picks `count` questions for a section. Each step scores every candidate on what the
 * section still lacks; a little seeded noise makes each variant a different paper.
 */
function pick(cands: Q[], count: number, slot: string, sectionType: string, weights: Map<string, number>, avoid: Set<string>, r: () => number, paperNeed: Map<string, number>, basic: boolean, quota?: { unitOf: Map<string, number>; left: number[] }, strict = false): Q[] {
  const table = basic ? BASIC_MIX : MIX;
  const mix = table[slot] ?? table.C;
  const chapters = [...new Set(cands.map((q) => q.chapterId))];
  const totalW = chapters.reduce((n, c) => n + (weights.get(c) ?? 1), 0) || 1;
  const arWanted = sectionType === 'mcq' ? Math.round(count / 10) : 0;
  // A single chapter has no balance to keep, so let variants differ more.
  const noise = chapters.length > 1 ? 1 : 3;
  const out: Q[] = [];
  const left = [...cands];
  const n = { chapter: new Map<string, number>(), topic: new Map<string, number>(), level: new Map<string, number>() };
  let ar = 0;
  while (out.length < count && left.length) {
    const done = out.length + 1;
    let best = -1, bestScore = -Infinity;
    // The section's assertion-reason places are filled first, so tagging or chapter balance can't crowd them out.
    const arOnly = ar < arWanted && left.some((q) => q.type === 'assertion_reason' && q.hasAnswer && !q.doubtful && (!quota || quota.left[quota.unitOf.get(q.chapterId)!] > 0));
    // Once those places are filled, no more of them: the board sets exactly that many.
    const open = (q: Q) => !quota || quota.left[quota.unitOf.get(q.chapterId)!] > 0;
    const noMoreAr = sectionType === 'mcq' && ar >= arWanted && (strict || left.some((q) => q.type !== 'assertion_reason' && open(q)));
    // A question without an answer can't be marked: only when nothing else is open.
    // While another unit plan can still be tried, leave the place empty instead.
    const answeredOnly = strict || left.some((q) => q.hasAnswer && open(q) && !(noMoreAr && q.type === 'assertion_reason'));
    left.forEach((q, i) => {
      if (noMoreAr && q.type === 'assertion_reason') return;
      if (answeredOnly && !q.hasAnswer) return;
      if (arOnly && !(q.type === 'assertion_reason' && q.hasAnswer && !q.doubtful)) return;
      if (quota && !(quota.left[quota.unitOf.get(q.chapterId)!] > 0)) return; // its unit has its share here
      const chapterGap = ((weights.get(q.chapterId) ?? 1) / totalW) * done - (n.chapter.get(q.chapterId) ?? 0);
      const levelGap = (mix[q.complexity] ?? 0) * done - (n.level.get(q.complexity) ?? 0);
      // Marks this chapter is still owed across the whole paper, in questions of this size.
      const owed = (paperNeed.get(q.chapterId) ?? 0) / q.marks;
      let score = 3 * chapterGap + 2 * owed + (basic ? 4 : 1.5) * levelGap - 1.2 * (n.topic.get(q.topicId) ?? 0) + r() * noise;
      if (arWanted) score += q.type === 'assertion_reason' ? (ar < arWanted ? 1.5 : -3) : 0;
      if (q.held) score -= 10; // waiting on the syllabus check
      if (q.doubtful) score -= 10; // may be outside the syllabus: reusing a good question comes first
      // This teacher used it recently. Worse than a held question, better than one that can't be marked.
      if (avoid.has(q.id)) score -= 12;
      if (score > bestScore) { bestScore = score; best = i; }
    });
    if (best < 0) break;
    const [q] = left.splice(best, 1);
    out.push(q);
    if (quota) quota.left[quota.unitOf.get(q.chapterId)!]--;
    // A twin of what is already chosen would read as the same question twice: drop them all.
    for (let k = left.length - 1; k >= 0; k--) if (areTwins(left[k].words, q.words)) left.splice(k, 1);
    n.chapter.set(q.chapterId, (n.chapter.get(q.chapterId) ?? 0) + 1);
    paperNeed.set(q.chapterId, (paperNeed.get(q.chapterId) ?? 0) - q.marks);
    n.topic.set(q.topicId, (n.topic.get(q.topicId) ?? 0) + 1);
    n.level.set(q.complexity, (n.level.get(q.complexity) ?? 0) + 1);
    if (q.type === 'assertion_reason') ar++;
  }
  return out;
}

export type Generated = {
  patternId: string;
  /** The subject the pattern belongs to (board › class › subject in the curriculum tree). */
  subjectId: string;
  patternName: string;
  chapterNames: string[];
  allChapters: boolean;
  questionIds: string[];
  layout: LayoutSection[];
  marks: number;
  durationMins: number;
  /** Questions the bank could not supply for the pattern. */
  missing: number;
  /** Assertion-reason places that had to take an ordinary multiple-choice question. */
  arShort: number;
  /** Whose marks per unit or chapter the paper follows exactly, if any. */
  weightage: 'cbse' | 'own' | null;
};

export async function generatePaper(input: { patternId: string; chapterIds?: string[]; variant?: number; targetMarks?: number; avoidIds?: string[]; includeDrafts?: boolean; swaps?: string[]; chapterMarks?: Record<string, number>; level?: string; attempt?: number }): Promise<Generated> {
  const db = await databaseClass.get();
  const pattern = await db.paperPattern.findUnique({ where: { id: input.patternId } });
  if (!pattern || !pattern.isActive) throw error.badRequest('Pick one of the available paper patterns');
  const sections = pattern.sections as Sec[];

  // Chapters of the pattern's subject that teachers can use.
  const all = await db.curriculumNode.findMany({ where: { parentId: pattern.subjectId, kind: 'chapter', isActive: true }, orderBy: { position: 'asc' } });
  const paperMarks = sections.reduce((n, s) => n + s.count * s.marksEach, 0);
  // The teacher's own marks per chapter, which also decide the chapters.
  const own = input.chapterMarks && typeof input.chapterMarks === 'object'
    ? new Map<string, number>(all.map((c: any) => [c.id, Math.max(0, Math.floor(Number(input.chapterMarks![c.id]) || 0))]))
    : null;
  if (own) {
    const sum = [...own.values()].reduce((n, v) => n + v, 0);
    if (sum !== paperMarks) throw error.badRequest(`Your chapter marks add up to ${sum}. This paper is ${paperMarks} marks.`);
  }
  const wanted = own ? all.filter((c: any) => own.get(c.id)) : input.chapterIds?.length ? all.filter((c: any) => input.chapterIds!.includes(c.id)) : all;
  if (!wanted.length) throw error.badRequest('Pick at least one chapter of this subject');
  const targetMarks = own ? undefined : input.targetMarks;
  const basic = input.level === 'basic';

  const topics = await db.curriculumNode.findMany({ where: { parentId: { in: wanted.map((c: any) => c.id) }, kind: 'topic', isActive: true } });
  const chapterOf = new Map<string, string>(topics.map((t: any) => [t.id, t.parentId]));
  // A subject whose questions carry question patterns (Class 10) holds back unpatterned ones;
  // a subject with no patterns at all (Class 12) uses every question normally.
  const patterned = (await db.question.count({ where: { topicId: { in: topics.map((t: any) => t.id) }, patternId: { not: null } } })) > 0;
  const pool: Q[] = (await db.question.findMany({
    where: {
      topicId: { in: topics.map((t: any) => t.id) },
      // Drafts are AI-written questions a teacher has not approved yet. Faculty can opt in to see them.
      ...(input.includeDrafts ? { OR: [{ isActive: true }, { reviewStatus: 'draft' }] } : { isActive: true }),
    },
    include: { pattern: { select: { scope: true, targetEasy: true, targetMedium: true, targetHard: true } } },
  })).map((q: any) => ({
    id: q.id, type: q.type, marks: q.marks, topicId: q.topicId, chapterId: chapterOf.get(q.topicId) ?? '', complexity: q.complexity, hasAnswer: !!q.answer,
    // No pattern, or a topic in doubt with no target: kept out unless nothing else fits.
    held: q.pattern ? (q.pattern.scope === 'verify' && q.pattern.targetEasy + q.pattern.targetMedium + q.pattern.targetHard === 0) : patterned,
    // Flagged as possibly outside the syllabus, as opposed to merely not tagged yet.
    doubtful: !!q.pattern && q.pattern.scope === 'verify' && q.pattern.targetEasy + q.pattern.targetMedium + q.pattern.targetHard === 0,
    words: wordsOf(q.text ?? '', q.options),
  }));

  // How often the board asks each chapter in each section, in today's paper format.
  const nameToId = new Map<string, string>(wanted.map((c: any) => [c.name, c.id]));
  // Only this subject's papers: chapter names repeat across classes (both have "Probability").
  const counts = await db.boardQuestion.groupBy({ by: ['chapter', 'section'], where: { year: { gte: 2023 }, subjectId: pattern.subjectId }, _count: { _all: true }, _sum: { marks: true } });
  const weightsFor = (slot: string) => {
    const m = new Map<string, number>(wanted.map((c: any) => [c.id, 0.5])); // every chosen chapter stays possible
    for (const c of counts as { chapter: string; section: string; _count: { _all: number } }[]) {
      const id = nameToId.get(c.chapter);
      if (id && c.section === slot) m.set(id, c._count._all + 0.5);
    }
    return m;
  };

  // Each chapter's share of the whole paper, in marks.
  const chapterMarks = new Map<string, number>(wanted.map((c: any) => [c.id, 1]));
  for (const c of counts as { chapter: string; _sum: { marks: number | null } }[]) {
    const id = nameToId.get(c.chapter);
    if (id) chapterMarks.set(id, (chapterMarks.get(id) ?? 0) + (c._sum.marks ?? 0));
  }
  const allMarks = [...chapterMarks.values()].reduce((n, v) => n + v, 0) || 1;
  const paperNeed = new Map<string, number>([...chapterMarks].map(([id, m]) => [id, (m / allMarks) * paperMarks]));

  const variant = input.variant ?? 0;
  const attempt = input.attempt ?? 0;
  const r = rng(variant + 1 + attempt * 1009);
  const avoid = new Set(input.avoidIds ?? []);

  // The board's unit marks apply to the full paper only: all chapters, 80 marks.
  const subject = await db.curriculumNode.findUnique({ where: { id: pattern.subjectId }, include: { parent: { include: { parent: true } } } });
  const units: Unit[] | null = own
    ? wanted.map((c: any) => ({ name: c.name as string, marks: own.get(c.id)!, chapters: [c.name as string] }))
    : !targetMarks && paperMarks === 80 && wanted.length === all.length
      ? unitsFor(subject?.parent?.parent?.name ?? '', subject?.parent?.name ?? '', subject?.name ?? '')
      : null;
  const unitOf = new Map<string, number>();
  units?.forEach((u, i) => u.chapters.forEach((name) => { const id = nameToId.get(name); if (id) unitOf.set(id, i); }));
  const planWith = (ok: (q: Q) => boolean) => units && planUnits(units, sections.map((s) => {
    const usable = pool.filter((q) => fitsType(q.type, s.type) && q.marks === s.marksEach && ok(q));
    const history = weightsFor(slotOf(s.type, s.marksEach));
    return {
      count: s.count,
      marksEach: s.marksEach,
      // Assertion-reason fills only its own few places, so a unit can't count on more than one of them.
      available: units.map((_, u) => {
        const mine = usable.filter((q) => unitOf.get(q.chapterId) === u);
        const ar = s.type === 'mcq' ? mine.filter((q) => q.type === 'assertion_reason').length : 0;
        return mine.length - ar + Math.min(ar, 1);
      }),
      weight: units.map((_, u) => [...unitOf].reduce((n, [c, at]) => n + (at === u ? history.get(c) ?? 0 : 0), 0)),
    };
  }), r);
  // Tagged questions with answers if they can fill every unit; else untagged ones too,
  // and only then ones without an answer. Doubtful ones never decide the plan.
  const plan = planWith((q) => q.hasAnswer && !q.held)
    ?? planWith((q) => q.hasAnswer && !q.doubtful)
    ?? planWith((q) => !q.doubtful);
  if (own && !plan) {
    // Name the section with the fewest chapters to draw on: that is nearly always what is in the way.
    const tight = sections.map((s) => ({ s, chapters: wanted.filter((c: any) => pool.some((q) => q.chapterId === c.id && fitsType(q.type, s.type) && q.marks === s.marksEach && !q.doubtful)).map((c: any) => c.name as string) }))
      .sort((a, b) => a.chapters.length / a.s.count - b.chapters.length / b.s.count)[0];
    const where = tight.chapters.length ? `only from ${tight.chapters.join(', ')}` : 'from none of the chapters you gave marks to';
    throw error.badRequest(`The question bank cannot make exactly these marks. ${tight.s.title} needs ${tight.s.count} question${tight.s.count === 1 ? '' : 's'} of ${tight.s.marksEach} marks, which can come ${where}.`);
  }
  // With a plan, each unit's marks are shared among its chapters as past papers did.
  if (plan) units!.forEach((u, i) => {
    const ids = [...unitOf].filter(([, at]) => at === i).map(([c]) => c);
    const total = ids.reduce((n, c) => n + (chapterMarks.get(c) ?? 1), 0) || 1;
    for (const c of ids) paperNeed.set(c, ((chapterMarks.get(c) ?? 1) / total) * u.marks);
  });
  /** Two questions can stand in for each other without changing any unit's total. */
  const sameUnit = (a: Q, b: Q) => !plan || unitOf.get(a.chapterId) === unitOf.get(b.chapterId);
  const used = new Set<string>();
  // Everything placed on the paper so far, so no later pick, alternative or top-up is a twin of it.
  const onPaperQs: Q[] = [];
  const twinOfPaper = (x: Q) => onPaperQs.some((p) => areTwins(p.words, x.words));
  let missing = 0;
  // Big-mark sections choose first, so the many 1-mark questions can even out the chapters.
  const byMarks = sections.map((s, i) => ({ s, i })).sort((a, b) => b.s.marksEach - a.s.marksEach);
  const built: LayoutSection[] = [];
  for (const { s, i } of byMarks) {
    const slot = slotOf(s.type, s.marksEach);
    const fits = (q: Q) => fitsType(q.type, s.type) && q.marks === s.marksEach && !used.has(q.id) && !twinOfPaper(q);
    const chosen = pick(pool.filter(fits), s.count, slot, s.type, weightsFor(slot), avoid, r, paperNeed, basic, plan ? { unitOf, left: [...plan[i]] } : undefined, !!plan && attempt < 8);
    chosen.forEach((q) => { used.add(q.id); onPaperQs.push(q); });
    missing += s.count - chosen.length;

    // Internal choice: an OR alternative of the same kind, from the same chapter where possible.
    const alternates: Record<string, string> = {};
    for (const q of [...chosen].sort(() => r() - 0.5)) {
      if (Object.keys(alternates).length >= (s.choices ?? 0)) break;
      const usable = pool.filter((x) => fits(x) && x.hasAnswer && !x.doubtful && x.type === q.type && sameUnit(x, q));
      // Tagged questions first; a bank that is not tagged yet still gets its choices.
      const options = usable.some((x) => !x.held) ? usable.filter((x) => !x.held) : usable;
      const alt = options.filter((x) => x.chapterId === q.chapterId && x.topicId !== q.topicId)[0] ?? options.find((x) => x.chapterId === q.chapterId) ?? options[0];
      if (alt) { alternates[q.id] = alt.id; used.add(alt.id); onPaperQs.push(alt); }
    }
    built[i] = { title: s.title, note: s.note, type: s.type, marksEach: s.marksEach, questionIds: chosen.map((q) => q.id), ...(Object.keys(alternates).length ? { alternates } : {}) };
  }
  const layout = built;

  let marks = layout.reduce((n, s) => n + s.questionIds.length * s.marksEach, 0);
  const marksOf = new Map(pool.map((q) => [q.id, q.marks]));

  // A requested total ("40-mark test") wins over the pattern: top up with
  // unused questions, biggest first, or drop the biggest while over.
  const target = targetMarks;
  if (target) {
    const rest = pool.filter((x) => !used.has(x.id)).sort((a, b) => Number(a.doubtful) - Number(b.doubtful) || Number(b.hasAnswer) - Number(a.hasAnswer) || Number(a.held) - Number(b.held) || r() - 0.5);
    for (const q of rest.sort((a, b) => b.marks - a.marks)) {
      if (marks >= target) break;
      if (marks + q.marks > target) continue;
      if (twinOfPaper(q)) continue;
      const home = layout.find((s) => fitsType(q.type, s.type) && s.marksEach === q.marks)
        ?? (layout.find((s) => s.title === 'Additional questions') ?? (layout.push({ title: 'Additional questions', note: '', type: q.type as QuestionType, marksEach: q.marks, questionIds: [] }), layout[layout.length - 1]));
      home.questionIds.push(q.id);
      used.add(q.id);
      onPaperQs.push(q);
      marks += q.marks;
    }
    const byMarks = layout.flatMap((s) => s.questionIds.map((id) => ({ s, id }))).sort((a, b) => (marksOf.get(b.id) ?? 0) - (marksOf.get(a.id) ?? 0));
    for (const { s, id } of byMarks) {
      const m = marksOf.get(id) ?? 0;
      if (marks <= target) break;
      if (marks - m >= target) {
        s.questionIds = s.questionIds.filter((x) => x !== id);
        if (s.alternates) delete s.alternates[id];
        marks -= m;
      }
    }
    missing = 0; // the section template no longer applies
  }

  // Dropping look-alike questions can leave a unit short of its share; another plan usually fits.
  if (plan && missing > 0 && attempt < 8) return generatePaper({ ...input, attempt: attempt + 1 });

  const finalLayout = layout.filter((s) => s.questionIds.length);

  // "Swap this question": each id is replaced, in order, by another of the same type and marks,
  // from the same chapter and difficulty where possible. Marks and sections stay as they were.
  // Seeded like the rest, so saving a paper gives exactly what was previewed.
  const swappedOut = new Set<string>();
  for (const [n, old] of (input.swaps ?? []).entries()) {
    const section = finalLayout.find((s) => s.questionIds.includes(old));
    const q = pool.find((x) => x.id === old);
    if (!section || !q) continue;
    const onPaper = new Set(finalLayout.flatMap((s) => [...s.questionIds, ...Object.values(s.alternates ?? {})]));
    const roll = rng(variant * 1000 + n + 7);
    // The rest of the paper, without the question being swapped out: its replacement may
    // look like it, but must not look like anything else on the paper.
    const others = pool.filter((p) => onPaper.has(p.id) && p.id !== old);
    const best = pool
      .filter((x) => x.type === q.type && x.marks === q.marks && sameUnit(x, q) && x.hasAnswer && !x.doubtful && !onPaper.has(x.id) && !swappedOut.has(x.id) && x.id !== old && !others.some((p) => areTwins(p.words, x.words)))
      .map((x) => ({ x, score: (x.held ? -4 : 0) + (x.chapterId === q.chapterId ? 8 : 0) + (x.complexity === q.complexity ? 3 : 0) + (x.topicId === q.topicId ? 1 : 0) - (avoid.has(x.id) ? 5 : 0) + roll() }))
      .sort((a, b) => b.score - a.score)[0]?.x;
    if (!best) continue; // nothing else fits: the question stays
    swappedOut.add(old);
    section.questionIds = section.questionIds.map((id) => (id === old ? best.id : id));
    const alt = section.alternates?.[old];
    if (alt) { delete section.alternates![old]; section.alternates![best.id] = alt; }
  }
  // The board closes a multiple-choice section with its assertion-reason questions
  // (Q19 and Q20 of 20), so they go last. Done after the top-up and the swaps, which
  // can add or replace questions, and before the ids are flattened into paper order.
  const typeOf = new Map(pool.map((q) => [q.id, q.type]));
  for (const s of finalLayout) if (s.type === 'mcq') s.questionIds = assertionReasonLast(s.questionIds, typeOf);
  const questionIds = finalLayout.flatMap((s) => s.questionIds);
  if (!questionIds.length) throw error.badRequest('The question bank has no questions for these chapters and this pattern yet');

  return {
    patternId: pattern.id,
    subjectId: pattern.subjectId,
    patternName: basic ? `${pattern.name} (Basic)` : pattern.name,
    chapterNames: wanted.map((c: any) => c.name),
    allChapters: wanted.length === all.length,
    questionIds,
    layout: finalLayout,
    marks,
    // Shorter tests get about a minute and a half a mark; otherwise the pattern's own time.
    durationMins: target ? Math.max(30, Math.round((marks * 1.5) / 15) * 15) : pattern.durationMins,
    missing,
    arShort: Math.max(0, finalLayout.filter((s) => s.type === 'mcq').reduce((n, s) => n + Math.round(s.questionIds.length / 10) - s.questionIds.filter((id) => typeOf.get(id) === 'assertion_reason').length, 0)),
    weightage: !plan || missing > 0 ? null : own ? 'own' : 'cbse',
  };
}
