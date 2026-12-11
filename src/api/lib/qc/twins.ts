/**
 * "Twin" questions: the same question written again with different numbers or a
 * different function ("f: R → R defined by f(x) = 3 − 2x is" and "f: N → N defined by
 * f(x) = 2x + 3 is"). They are different rows with different ids, so an id check lets
 * both onto one paper, and a teacher sees the same question twice.
 *
 * Two questions are twins when their words overlap almost completely. Numbers are left
 * out on purpose, since changing them is exactly how a twin is made; the words around
 * them, and the letters inside the maths, are what count.
 */

/** Share of words two questions must have in common to be called twins. */
export const TWIN_SIMILARITY = 0.85;

/**
 * The words of a question and its options, without numbers or short filler. Each formula
 * becomes one word made of its letters, so a changed number is ignored but a changed
 * formula shape is not.
 *
 * This is the careful setting: on the Class 12 bank it finds 333 pairs in the same chapter,
 * and the ones I read are the same question with new numbers. Counting only the formula
 * commands (\int, \sin) finds about 1,800 and starts to join different problems on the same
 * topic, such as two "area under a curve" questions, which a paper may reasonably hold.
 */
export function wordsOf(text: string, options?: unknown): Set<string> {
  const opts = Array.isArray(options) ? options.map(String).join(' ') : '';
  const flat = `${text} ${opts}`.toLowerCase().replace(/\$[^$]*\$/g, (m) => m.replace(/[^a-z]/g, ''));
  return new Set(flat.split(/[^a-z]+/).filter((w) => w.length > 2));
}

/** True when two questions share almost all their words. Empty word sets never match. */
export function areTwins(a: Set<string>, b: Set<string>): boolean {
  if (!a.size || !b.size) return false;
  // Very different lengths can't share enough; this keeps checks against many past papers quick.
  if (Math.min(a.size, b.size) < TWIN_SIMILARITY * Math.max(a.size, b.size)) return false;
  let common = 0;
  a.forEach((w) => { if (b.has(w)) common++; });
  return common / (a.size + b.size - common) >= TWIN_SIMILARITY;
}
