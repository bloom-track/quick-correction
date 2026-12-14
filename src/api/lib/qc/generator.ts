/**
 * Paper generator: fills a pattern's sections from the question bank.
 *
 * A pattern says "Section B: 5 short-answer questions of 2 marks". For each
 * section this picks that many active questions of that type and marks from
 * the chosen chapters, one at a time, always taking the question that best
 * closes the gaps so far: chapters in proportion to how the board weights them,
 * difficulty in the board's mix for that section, and as many topics as it can.
 * A question used on an earlier paper, or a reworded copy of one, comes back only
 * when no unused one fits, the longest unused first. Topics still waiting on the
 * syllabus check are kept out the same way. `variant` gives a different paper
 * for the same request.
 *
 * A paper's marks are split 40% easy, 40% medium and 20% hard (Class 10 Basic keeps
 * its own mix), and each section runs from easy to hard.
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
type Q = { id: string; type: string; marks: number; topicId: string; chapterId: string; complexity: string; hasAnswer: boolean; held: boolean; doubtful: boolean; words: Set<string>;
  /** How many papers ago it, or a reworded copy of it, was last used (0 = the latest). Infinity if never. */
  age: number };

const isUsed = (q: Q) => q.age !== Infinity;
/** How many of the latest papers are searched for reworded copies of a question (exact repeats: all). */
const TWIN_PAPERS = 50;
/**
 * The candidates to choose among: the unused ones; once those run out, the ones used
 * longest ago. A question possibly outside the syllabus comes after any of these.
 */
function freshest(qs: Q[]): Q[] {
  const sound = qs.some((q) => !q.doubtful) ? qs.filter((q) => !q.doubtful) : qs;
  const oldest = sound.reduce((n, q) => Math.max(n, q.age), -1);
  return sound.filter((q) => q.age === oldest);
}

type Level = 'easy' | 'medium' | 'hard';
export type Levels = Record<Level, number>;
const LEVELS: Level[] = ['easy', 'medium', 'hard'];
/** Share of a paper's marks at each level. */
const SPLIT: Levels = { easy: 0.4, medium: 0.4, hard: 0.2 };

/** Where each level usually sits: shares per slot, from the board papers (docs/content/QUESTION_BANK_PLAN.md). */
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
 * How many easy, medium and hard questions each section takes, so the paper's marks
 * land on the split. Among the ways of doing that, the one nearest to where the board
 * puts each level: hard in the long answers, easy in the short ones.
 */
function planLevels(sections: { count: number; marksEach: number; mix: Record<string, number>; have: Levels }[]): Levels[] {
  const total = sections.reduce((n, s) => n + s.count * s.marksEach, 0);
  let states = new Map<string, { easy: number; hard: number; cost: number; plan: Levels[] }>([['0:0', { easy: 0, hard: 0, cost: 0, plan: [] }]]);
  for (const s of sections) {
    const next: typeof states = new Map();
    for (const st of states.values()) {
      for (let e = 0; e <= Math.min(s.count, s.have.easy); e++) {
        for (let h = 0; h <= Math.min(s.count - e, s.have.hard); h++) {
          const take: Levels = { easy: e, medium: s.count - e - h, hard: h };
          // Asking for more medium than the bank has is possible, but only as a last resort.
          const cost = st.cost + 100 * Math.max(0, take.medium - s.have.medium)
            + LEVELS.reduce((n, l) => n + (take[l] - (s.mix[l] ?? 0) * s.count) ** 2 / s.count, 0);
          const easy = st.easy + e * s.marksEach, hard = st.hard + h * s.marksEach;
          const key = `${easy}:${hard}`;
          if (!next.has(key) || cost < next.get(key)!.cost) next.set(key, { easy, hard, cost, plan: [...st.plan, take] });
        }
      }
    }
    states = next;
  }
  const off = (st: { easy: number; hard: number; cost: number }) => 1000 * (Math.abs(st.easy - SPLIT.easy * total) + Math.abs(st.hard - SPLIT.hard * total)) + st.cost;
  return [...states.values()].sort((a, b) => off(a) - off(b))[0].plan;
}

/**
 * Picks `count` questions for a section. Each step scores every candidate on what the
 * section still lacks; a little seeded noise makes each variant a different paper.
 */
function pick(cands: Q[], count: number, slot: string, sectionType: string, weights: Map<string, number>, r: () => number, paperNeed: Map<string, number>, basic: boolean, quota?: { unitOf: Map<string, number>; left: number[] }, strict = false, levels?: Levels): Q[] {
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
    const eligible = left.filter((q) =>
      !(noMoreAr && q.type === 'assertion_reason')
      && !(answeredOnly && !q.hasAnswer)
      && !(arOnly && !(q.type === 'assertion_reason' && q.hasAnswer && !q.doubtful))
      && open(q)); // its unit has its share here
    let cands = freshest(eligible);
    // Ones waiting on the syllabus check only when no other is left, whatever their level.
    if (cands.some((q) => !q.held)) cands = cands.filter((q) => !q.held);
    // The section's places at each level: the scarcer levels first, while there is a question to fill one.
    const due = levels && (['hard', 'easy', 'medium'] as Level[]).find((l) => levels[l] > 0 && cands.some((q) => q.complexity === l));
    if (due) cands = cands.filter((q) => q.complexity === due);
    cands.forEach((q) => {
      const chapterGap = ((weights.get(q.chapterId) ?? 1) / totalW) * done - (n.chapter.get(q.chapterId) ?? 0);
      const levelGap = levels ? 0 : (mix[q.complexity] ?? 0) * done - (n.level.get(q.complexity) ?? 0);
      // Marks this chapter is still owed across the whole paper, in questions of this size.
      const owed = (paperNeed.get(q.chapterId) ?? 0) / q.marks;
      let score = 3 * chapterGap + 2 * owed + (basic ? 4 : 1.5) * levelGap - 1.2 * (n.topic.get(q.topicId) ?? 0) + r() * noise;
      if (arWanted) score += q.type === 'assertion_reason' ? (ar < arWanted ? 1.5 : -3) : 0;
      if (score > bestScore) { bestScore = score; best = left.indexOf(q); }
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
    if (levels) levels[q.complexity as Level]--;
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
  /** Questions, OR alternatives included, that an earlier paper already used, and the sections holding them. */
  repeated: number;
  repeatedIn: string[];
  /** Marks at each level, and what the split asks for (nothing for Class 10 Basic). */
  levels: Levels;
  levelTarget: Levels | null;
  /** Whose marks per unit or chapter the paper follows exactly, if any. */
  weightage: 'cbse' | 'own' | null;
};

export async function generatePaper(input: { patternId: string; chapterIds?: string[]; variant?: number; targetMarks?: number; earlier?: string[][]; includeDrafts?: boolean; swaps?: string[]; chapterMarks?: Record<string, number>; level?: string; attempt?: number }): Promise<Generated> {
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
    age: Infinity,
  }));

  // `earlier` lists the questions of past papers, the latest paper first.
  const lastUsed = new Map<string, number>();
  (input.earlier ?? []).forEach((ids, age) => ids.forEach((id) => { if (!lastUsed.has(id)) lastUsed.set(id, age); }));
  if (lastUsed.size) {
    // An exact repeat is found by id, however old the paper. A reworded copy (a twin) costs a word
    // comparison, so it is looked for only among the latest papers' questions and in the same chapter.
    const recent = new Map<string, Q[]>();
    for (const q of pool) {
      if ((lastUsed.get(q.id) ?? Infinity) < TWIN_PAPERS) recent.set(q.chapterId, [...(recent.get(q.chapterId) ?? []), q]);
    }
    for (const q of pool) {
      let age = lastUsed.get(q.id) ?? Infinity;
      // A reworded copy of a used question reads as the same question, so it counts as used.
      for (const p of recent.get(q.chapterId) ?? []) {
        const at = lastUsed.get(p.id)!;
        if (at < age && areTwins(p.words, q.words)) age = at;
      }
      q.age = age;
    }
  }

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

  // The board's unit marks apply to the full paper only: all chapters, 80 marks.
  const subject = await db.curriculumNode.findUnique({ where: { id: pattern.subjectId }, include: { parent: { include: { parent: true } } } });
  const units: Unit[] | null = own
    ? wanted.map((c: any) => ({ name: c.name as string, marks: own.get(c.id)!, chapters: [c.name as string] }))
    : !targetMarks && paperMarks === 80 && wanted.length === all.length
      ? unitsFor(subject?.parent?.parent?.name ?? '', subject?.parent?.name ?? '', subject?.name ?? '')
      : null;
  const unitOf = new Map<string, number>();
  units?.forEach((u, i) => u.chapters.forEach((name) => { const id = nameToId.get(name); if (id) unitOf.set(id, i); }));
  const planWith = (ok: (q: Q, section: number) => boolean) => units && planUnits(units, sections.map((s, at) => {
    const usable = pool.filter((q) => fitsType(q.type, s.type) && q.marks === s.marksEach && ok(q, at));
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
  // Unused questions first, so a unit's share is not planned around ones already set. Where they
  // can't fill every unit, as few places as possible are opened to used ones, section by section.
  const places = (set: number[]) => set.reduce((n, i) => n + sections[i].count, 0);
  const fromUnused = () => {
    if (!units) return null; // no unit plan to build, so nothing to search for
    // Every combination of sections for up to 6 sections (64 tries); beyond that, none, each alone, then all.
    const all = sections.map((_, i) => i);
    const reuseSets = sections.length <= 6
      ? sections.reduce<number[][]>((sets, _, i) => [...sets, ...sets.map((x) => [...x, i])], [[]])
      : [[], ...all.map((i) => [i]), all];
    for (const reuse of reuseSets.sort((a, b) => places(a) - places(b))) {
      const found = planWith((q, i) => q.hasAnswer && !q.held && (!isUsed(q) || reuse.includes(i)));
      if (found) return found;
    }
    return null;
  };
  const plan = (lastUsed.size ? fromUnused() : null)
    ?? planWith((q) => q.hasAnswer && !q.held)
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
  // The easy, medium and hard places of each section, from what is left unused to fill them.
  const levelPlan = basic ? null : planLevels(sections.map((s) => {
    const all = pool.filter((q) => fitsType(q.type, s.type) && q.marks === s.marksEach && q.hasAnswer && !q.doubtful);
    const tagged = all.filter((q) => !q.held).length >= s.count ? all.filter((q) => !q.held) : all;
    const unused = tagged.filter((q) => !isUsed(q));
    const from = unused.length >= s.count ? unused : tagged;
    const have = Object.fromEntries(LEVELS.map((l) => [l, from.filter((q) => q.complexity === l).length])) as Levels;
    return { count: s.count, marksEach: s.marksEach, mix: MIX[slotOf(s.type, s.marksEach)] ?? MIX.C, have };
  }));
  for (const { s, i } of byMarks) {
    const slot = slotOf(s.type, s.marksEach);
    const fits = (q: Q) => fitsType(q.type, s.type) && q.marks === s.marksEach && !used.has(q.id) && !twinOfPaper(q);
    const chosen = pick(pool.filter(fits), s.count, slot, s.type, weightsFor(slot), r, paperNeed, basic, plan ? { unitOf, left: [...plan[i]] } : undefined, !!plan && attempt < 8, levelPlan ? { ...levelPlan[i] } : undefined);
    chosen.forEach((q) => { used.add(q.id); onPaperQs.push(q); });
    missing += s.count - chosen.length;

    built[i] = { title: s.title, note: s.note, type: s.type, marksEach: s.marksEach, questionIds: chosen.map((q) => q.id) };
  }
  const byId = new Map(pool.map((q) => [q.id, q]));
  /** Unused questions of each chapter, size and level, so swaps draw on the chapters with most to spare. */
  const supplyKey = (q: Q) => `${q.chapterId}|${q.marks}|${q.complexity}`;
  const supply = new Map<string, number>();
  for (const q of pool) if (!isUsed(q)) supply.set(supplyKey(q), (supply.get(supplyKey(q)) ?? 0) + 1);
  /**
   * A unit's share, or a custom total, can leave the levels off the split. So swap questions for
   * others of the same kind and unit until the paper is as near it as the bank allows.
   */
  const balance = (list: LayoutSection[]) => {
    const total = list.reduce((n, s) => n + s.questionIds.length * s.marksEach, 0);
    const gap = (at: Levels) => Math.abs(at.easy - SPLIT.easy * total) + Math.abs(at.hard - SPLIT.hard * total);
    const at: Levels = { easy: 0, medium: 0, hard: 0 };
    const inChapter = new Map<string, number>();
    for (const id of list.flatMap((s) => s.questionIds)) {
      const q = byId.get(id)!;
      at[q.complexity as Level] += q.marks;
      inChapter.set(q.chapterId, (inChapter.get(q.chapterId) ?? 0) + 1);
    }
    for (;;) {
      let best: { section: LayoutSection; out: Q; in: Q; score: number } | null = null;
      for (const section of list) {
        for (const id of section.questionIds) {
          const q = byId.get(id)!;
          for (const x of pool) {
            // Never at the price of a repeat, an unanswered question or one the first choice kept out.
            if (x.type !== q.type || x.marks !== q.marks || x.complexity === q.complexity || used.has(x.id)) continue;
            if (!x.hasAnswer || x.doubtful || (x.held && !q.held) || x.age < q.age || !sameUnit(x, q)) continue;
            const after = { ...at };
            after[q.complexity as Level] -= q.marks;
            after[x.complexity as Level] += x.marks;
            const gain = gap(at) - gap(after);
            if (gain < 0.001) continue;
            // The biggest gain; then the same chapter; then a chapter with few questions here and many to spare.
            const score = Math.round(gain * 10) * 1000 + r()
              + (x.chapterId === q.chapterId ? 100 : 0) + Math.log(1 + (supply.get(supplyKey(x)) ?? 0)) - (inChapter.get(x.chapterId) ?? 0);
            if (score <= (best?.score ?? -Infinity) || onPaperQs.some((p) => p.id !== q.id && areTwins(p.words, x.words))) continue;
            best = { section, out: q, in: x, score };
          }
        }
      }
      if (!best) break;
      const { section, out, in: add } = best;
      section.questionIds = section.questionIds.map((id) => (id === out.id ? add.id : id));
      const alt = section.alternates?.[out.id];
      if (alt) { delete section.alternates![out.id]; section.alternates![add.id] = alt; }
      used.delete(out.id);
      used.add(add.id);
      onPaperQs.splice(onPaperQs.indexOf(out), 1, add);
      at[out.complexity as Level] -= out.marks;
      at[add.complexity as Level] += add.marks;
      inChapter.set(out.chapterId, (inChapter.get(out.chapterId) ?? 1) - 1);
      inChapter.set(add.chapterId, (inChapter.get(add.chapterId) ?? 0) + 1);
    }
  };
  if (levelPlan) balance(built);

  for (const { s, i } of byMarks) {
    const fits = (q: Q) => fitsType(q.type, s.type) && q.marks === s.marksEach && !used.has(q.id) && !twinOfPaper(q);
    const chosen = built[i].questionIds.map((id) => pool.find((q) => q.id === id)!);
    // Internal choice: an OR alternative of the same kind, from the same chapter where possible.
    const alternates: Record<string, string> = {};
    for (const q of [...chosen].sort(() => r() - 0.5)) {
      if (Object.keys(alternates).length >= (s.choices ?? 0)) break;
      const usable = pool.filter((x) => fits(x) && x.hasAnswer && !x.doubtful && x.type === q.type && sameUnit(x, q));
      // Tagged questions first; a bank that is not tagged yet still gets its choices.
      const fresh = freshest(usable.some((x) => !x.held) ? usable.filter((x) => !x.held) : usable);
      // The alternative should be as hard as the question it stands in for.
      const options = fresh.some((x) => x.complexity === q.complexity) ? fresh.filter((x) => x.complexity === q.complexity) : fresh;
      const alt = options.filter((x) => x.chapterId === q.chapterId && x.topicId !== q.topicId)[0] ?? options.find((x) => x.chapterId === q.chapterId) ?? options[0];
      if (alt) { alternates[q.id] = alt.id; used.add(alt.id); onPaperQs.push(alt); }
    }
    if (Object.keys(alternates).length) built[i].alternates = alternates;
  }
  const layout = built;

  let marks = layout.reduce((n, s) => n + s.questionIds.length * s.marksEach, 0);
  const marksOf = new Map(pool.map((q) => [q.id, q.marks]));

  // A requested total ("40-mark test") wins over the pattern: top up with
  // unused questions, biggest first, or drop the biggest while over.
  const target = targetMarks;
  if (target) {
    // In the syllabus and answerable first, then unused (longest unused next), and the biggest first.
    const rest = pool.filter((x) => !used.has(x.id)).sort((a, b) => Number(a.doubtful) - Number(b.doubtful) || Number(b.hasAnswer) - Number(a.hasAnswer)
      || (a.age === b.age ? 0 : a.age > b.age ? -1 : 1) || Number(a.held) - Number(b.held) || b.marks - a.marks || r() - 0.5);
    for (const q of rest) {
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
    // Over the total: drop the biggest first, and among equals the level there is most of.
    for (;;) {
      const over = layout.flatMap((s) => s.questionIds.map((id) => ({ s, id, m: marksOf.get(id) ?? 0 }))).filter((x) => marks > target && marks - x.m >= target);
      if (!over.length) break;
      const biggest = Math.max(...over.map((x) => x.m));
      const surplus = (id: string) => {
        const level = byId.get(id)!.complexity as Level;
        const at = layout.flatMap((s) => s.questionIds).reduce((n, other) => n + (byId.get(other)!.complexity === level ? marksOf.get(other)! : 0), 0);
        return basic ? 0 : at - SPLIT[level] * marks;
      };
      const { s, id, m } = over.filter((x) => x.m === biggest).sort((a, b) => surplus(b.id) - surplus(a.id))[0];
      s.questionIds = s.questionIds.filter((x) => x !== id);
      if (s.alternates) delete s.alternates[id];
      marks -= m;
    }
    if (levelPlan) balance(layout);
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
    const best = freshest(pool.filter((x) => x.type === q.type && x.marks === q.marks && sameUnit(x, q) && x.hasAnswer && !x.doubtful && !onPaper.has(x.id) && !swappedOut.has(x.id) && x.id !== old && !others.some((p) => areTwins(p.words, x.words))))
      .map((x) => ({ x, score: (x.held ? -4 : 0) + (x.chapterId === q.chapterId ? 8 : 0) + (x.complexity === q.complexity ? 3 : 0) + (x.topicId === q.topicId ? 1 : 0) + roll() }))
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
  const levelOf = new Map(pool.map((q) => [q.id, q.complexity as Level]));
  for (const s of finalLayout) {
    s.questionIds = [...s.questionIds].sort((a, b) => LEVELS.indexOf(levelOf.get(a)!) - LEVELS.indexOf(levelOf.get(b)!));
    if (s.type === 'mcq') s.questionIds = assertionReasonLast(s.questionIds, typeOf);
  }
  const levels: Levels = { easy: 0, medium: 0, hard: 0 };
  for (const s of finalLayout) for (const id of s.questionIds) levels[levelOf.get(id)!] += marksOf.get(id) ?? 0;
  const total = levels.easy + levels.medium + levels.hard;
  const levelTarget = basic ? null : { easy: Math.round(total * SPLIT.easy), medium: total - Math.round(total * SPLIT.easy) - Math.round(total * SPLIT.hard), hard: Math.round(total * SPLIT.hard) };
  const questionIds = finalLayout.flatMap((s) => s.questionIds);
  if (!questionIds.length) throw error.badRequest('The question bank has no questions for these chapters and this pattern yet');

  const reused = new Set(pool.filter(isUsed).map((q) => q.id));
  const repeats = finalLayout.map((s) => ({ title: s.title, n: [...s.questionIds, ...Object.values(s.alternates ?? {})].filter((id) => reused.has(id)).length }));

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
    repeated: repeats.reduce((n, s) => n + s.n, 0),
    repeatedIn: repeats.filter((s) => s.n).map((s) => s.title),
    levels,
    levelTarget,
    weightage: !plan || missing > 0 ? null : own ? 'own' : 'cbse',
  };
}
