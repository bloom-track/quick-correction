/**
 * How a paper's marks are shared out: CBSE's marks per unit, or the teacher's
 * own marks per chapter. Class 10 Maths also picks Standard or Basic.
 */
import { Input } from '@bloomneo/uikit';
import type { Question, Subject } from '../lib/types';

export type Rules = {
  level: 'standard' | 'basic';
  /** Marks per chapter id, as typed. Null means the CBSE marks. */
  own: Record<string, string> | null;
};

export const DEFAULT_RULES: Rules = { level: 'standard', own: null };

export const ownTotal = (own: Record<string, string>) => Object.values(own).reduce((n, v) => n + (Number(v) || 0), 0);

/**
 * Where the teacher's own marks start: what the paper on screen has, which the
 * bank can certainly make. With no paper yet, a split close to the CBSE units.
 */
export function startingMarks(subject: Subject, total: number, onPaper: Question[] = []): Record<string, string> {
  if (onPaper.reduce((n, q) => n + q.marks, 0) === total) {
    return Object.fromEntries(subject.chapters.map((c) => [c.id, String(onPaper.reduce((n, q) => n + (q.chapter === c.name ? q.marks : 0), 0))]));
  }
  const weight = subject.chapters.map((c) => {
    const unit = subject.units?.find((u) => u.chapterIds.includes(c.id));
    return unit ? unit.marks / unit.chapterIds.length : 1;
  });
  const sum = weight.reduce((n, w) => n + w, 0) || 1;
  const exact = weight.map((w) => (w / sum) * total);
  const marks = exact.map(Math.floor);
  // Hand the marks lost to rounding to the chapters that lost the most.
  const order = exact.map((_, i) => i).sort((a, b) => (exact[b] - marks[b]) - (exact[a] - marks[a]));
  for (let k = 0, left = total - marks.reduce((n, v) => n + v, 0); k < left; k++) marks[order[k]]++;
  return Object.fromEntries(subject.chapters.map((c, i) => [c.id, String(marks[i])]));
}

const pill = (on: boolean) => `min-h-9 cursor-pointer rounded-full px-3.5 text-sm font-medium ring-1 transition ${on ? 'bg-primary/10 text-primary ring-primary/40' : 'text-muted-foreground ring-border hover:bg-muted/60'}`;

export function PaperRules({ subject, total, value, onChange, onPaper }: { subject: Subject; total: number; value: Rules; onChange: (r: Rules) => void; onPaper?: Question[] }) {
  const sum = value.own ? ownTotal(value.own) : 0;
  return (
    <div className="space-y-4">
      {subject.basic && (
        <div>
          <div role="group" aria-label="Paper level" className="flex flex-wrap gap-2">
            {(['standard', 'basic'] as const).map((l) => (
              <button key={l} type="button" aria-pressed={value.level === l} onClick={() => onChange({ ...value, level: l })} className={pill(value.level === l)}>{l === 'standard' ? 'Standard' : 'Basic'}</button>
            ))}
          </div>
          {value.level === 'basic' && <p className="mt-1.5 text-xs text-muted-foreground">Basic uses more easy questions.</p>}
        </div>
      )}
      <div role="group" aria-label="Marks by" className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={!value.own} onClick={() => onChange({ ...value, own: null })} className={pill(!value.own)}>{subject.units ? 'CBSE marks' : 'Standard marks'}</button>
        <button type="button" aria-pressed={!!value.own} onClick={() => { if (!value.own) onChange({ ...value, own: startingMarks(subject, total, onPaper) }); }} className={pill(!!value.own)}>My own chapter marks</button>
      </div>

      {!value.own && subject.units && (
        <div>
          <ul className="grid gap-x-6 text-sm sm:grid-cols-2">
            {subject.units.map((u) => <li key={u.name} className="flex justify-between gap-2 border-b border-border/60 py-1"><span>{u.name}</span><span className="tabular-nums text-muted-foreground">{u.marks}</span></li>)}
          </ul>
          <p className="mt-2 text-xs text-muted-foreground">Followed exactly on a full 80-mark paper with all chapters.</p>
        </div>
      )}

      {value.own && (
        <div>
          <div className="grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
            {subject.chapters.map((c) => (
              <label key={c.id} className="flex items-center justify-between gap-3 text-sm">
                <span>{c.name}</span>
                <Input type="number" min={0} max={total} inputMode="numeric" className="h-8 w-20" value={value.own![c.id] ?? ''}
                  onChange={(e) => onChange({ ...value, own: { ...value.own!, [c.id]: e.target.value } })} />
              </label>
            ))}
          </div>
          <p className={`mt-3 text-sm font-medium ${sum === total ? 'text-muted-foreground' : 'text-destructive'}`}>
            {sum} of {total} marks{sum === total ? '. Chapters at 0 are left out.' : sum < total ? `. Add ${total - sum} more.` : `. Remove ${sum - total}.`}
          </p>
        </div>
      )}
    </div>
  );
}
