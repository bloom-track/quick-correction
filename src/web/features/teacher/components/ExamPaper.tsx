/**
 * ExamPaper — the question paper laid out like a CBSE board paper: cover with
 * roll number boxes and the note, italic general instructions, section headings
 * with their marks total, assertion-reason under common codes, case studies and
 * (a) OR (b) choices. It is a fixed A4 sheet in black on white, so the PDF
 * matches the screen. With `includeAnswers` a marking scheme follows on new
 * pages. PaperSheet stays the on-screen working view.
 */
import * as React from 'react';
import { MathText } from '@/shared/MathText';
import type { LayoutSection, Question } from '../lib/types';
import { AR_CODES, arIntroFor, assertionReason, boardPaper, roman, type Item } from '../lib/boardFormat';
import './exam-paper.css';

type Q = Omit<Question, 'section' | 'alternate'>;

type Props = {
  title: string;
  /** The pattern's name, which says whether this is a Basic paper. */
  pattern?: string;
  /** e.g. "Class 12 · Mathematics" */
  eyebrow?: string;
  durationMins: number;
  questions: Question[];
  layout?: LayoutSection[] | null;
  includeAnswers?: boolean;
  /** Render only the paper, or only the marking scheme (used to build the PDF in parts). */
  only?: 'paper' | 'key';
};

/** "180" → "3 hours", "90" → "1 hour 30 minutes", "45" → "45 minutes". */
export function duration(mins: number) {
  const h = Math.floor(mins / 60), m = mins % 60;
  const hours = h ? `${h} hour${h === 1 ? '' : 's'}` : '';
  const minutes = m ? `${m} minute${m === 1 ? '' : 's'}` : '';
  return [hours, minutes].filter(Boolean).join(' ');
}

/** Rough printed width of an option, ignoring LaTeX commands and braces. */
function width(s: string) {
  return s.replace(/\\[a-zA-Z]+/g, 'x').replace(/[${}\\^_]/g, '').length;
}
export function columns(options: (string | number)[]) {
  const longest = Math.max(...options.map((o) => width(String(o))));
  return longest <= 22 ? 'c2' : 'c1';
}

/** Part labels may or may not carry their own brackets. */
export const label = (l: string) => `(${l.replace(/^\(|\)$/g, '')})`;

/** **bold** inside a line of the paper's own wording. */
function Rich({ text }: { text: string }) {
  return <>{text.split('**').map((part, i) => (i % 2 ? <b key={i}>{part}</b> : <React.Fragment key={i}>{part}</React.Fragment>))}</>;
}

function Marks({ n }: { n: number }) {
  return <span className="exam-marks">{n}</span>;
}

/** One question under its number; `choice` is the (a) or (b) of an internal choice. */
function Body({ q, number, choice, marks }: { q: Q; number?: number; choice?: 'a' | 'b'; marks: boolean }) {
  const ar = assertionReason(q);
  const cols = q.options ? columns(q.options) : 'c2';
  return (
    <div className="exam-row">
      <span className="exam-qn">{number != null ? `${number}.` : ''}</span>
      <div className="exam-body">
        {choice && <span className="exam-choice">({choice})</span>}
        <div className="exam-main">
          {ar ? (
            <dl className="exam-ar">
              <dt>Assertion (A) :</dt><dd><MathText text={ar.assertion} /></dd>
              <dt>Reason (R) :</dt><dd><MathText text={ar.reason} /></dd>
            </dl>
          ) : <p className="exam-text"><MathText text={q.text} /></p>}
          {q.figureSvg && <img className="exam-fig" alt={q.figureAlt || 'Figure'} src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(q.figureSvg)}`} />}
          {q.options && !ar && (
            <ol className={`exam-opts ${cols}`}>
              {q.options.map((o, i) => (
                <li key={i}><span>({String.fromCharCode(65 + i)})</span><span><MathText text={String(o)} /></span></li>
              ))}
            </ol>
          )}
          {q.parts && (
            <ol className="exam-parts">
              {q.parts.map((p, i) => (
                <li key={p.label}>
                  <span>({roman(i)})</span>
                  <span className="exam-text"><MathText text={p.text} /></span>
                  <Marks n={p.marks} />
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
      <span>{marks && !q.parts && <Marks n={q.marks} />}</span>
    </div>
  );
}

/** The question, its OR alternative, and the headings printed above it. */
function Entry({ item, marks, arIntro }: { item: Item; marks: boolean; arIntro?: string }) {
  const { q, n, caseNo } = item;
  return (
    <>
      {arIntro && (
        <div className="exam-ar-intro">
          <p><Rich text={arIntro} /></p>
          <ol>{AR_CODES.map((c, i) => <li key={i}><span>({String.fromCharCode(65 + i)})</span><span><Rich text={c} /></span></li>)}</ol>
        </div>
      )}
      {caseNo != null && <h4 className="exam-case">Case Study – {caseNo}</h4>}
      <Body q={q} number={n} choice={q.alternate ? 'a' : undefined} marks={marks} />
      {q.alternate && (<><div className="exam-or">OR</div><Body q={q.alternate} choice="b" marks={marks} /></>)}
    </>
  );
}

function Answer({ q }: { q: Q }) {
  return (
    <div className="exam-key-a">
      {q.answer && <p className="exam-text"><MathText text={q.answer} /></p>}
      {q.parts?.filter((p) => p.answer).map((p) => (
        <p key={p.label} className="exam-text"><b>{label(p.label)}</b> <MathText text={p.answer!} /></p>
      ))}
      {!!q.markingSteps?.length && (
        <ul className="exam-steps">
          {q.markingSteps.map((m, i) => <li key={i}><span><MathText text={m.step} /></span><span>{m.marks}</span></li>)}
        </ul>
      )}
    </div>
  );
}

export function ExamPaper({ title, pattern, eyebrow, durationMins, questions, layout, includeAnswers, only }: Props) {
  const { total, sections, instructions, code, subject, className, board } = boardPaper({ title, pattern, eyebrow, questions, layout });

  const showPaper = only !== 'key';
  const showKey = only === 'key' || (includeAnswers && only !== 'paper');

  return (
    <article className="exam-sheet">
      {showPaper && (<>
      {/* A full paper keeps its cover on a page of its own, as the board does. */}
      <header className="exam-head" data-break={board ? 'after' : undefined}>
        <div className="exam-top"><span>Series : PRACTICE</span><span className="exam-set">SET – 1</span></div>
        <div className="exam-ids">
          <div className="exam-roll">
            <span>Roll No.</span>
            <div>{Array.from({ length: 8 }, (_, i) => <i key={i} />)}</div>
          </div>
          <div className="exam-code">
            <p>Q.P. Code <b>{code}</b></p>
            <p>Candidates must write the Q.P. Code on the title page of the answer-book.</p>
          </div>
        </div>
        <div className="exam-note">
          <h3>NOTE :</h3>
          <ol>
            <li><span>(I)</span><span>Please check that this question paper contains <b className="exam-pagecount">–</b> printed pages.</span></li>
            <li><span>(II)</span><span>Q.P. Code given on the right hand side of the question paper should be written on the title page of the answer-book by the candidate.</span></li>
            <li><span>(III)</span><span>Please check that this question paper contains <b>{questions.length}</b> questions.</span></li>
            <li><span>(IV)</span><span><b>Please write down the Serial Number of the question in the answer-book before attempting it.</b></span></li>
            {board && <li><span>(V)</span><span>15 minutes have been allotted to read this question paper. Students will not write any answer in the answer-book during this period.</span></li>}
          </ol>
        </div>
        <h1 className="exam-subject">{subject}</h1>
        <p className="exam-title">{[className, title].filter(Boolean).join(' · ')}</p>
        <div className="exam-meta">
          <span>Time allowed : <b>{duration(durationMins)}</b></span>
          <span>Maximum Marks : <b>{total}</b></span>
        </div>
      </header>

      <section className="exam-instr">
        <h3>General Instructions :</h3>
        <p>Read the following instructions very carefully and strictly follow them :</p>
        <ol>{instructions.map((t, i) => <li key={i}><span>({roman(i)})</span><span><Rich text={t} /></span></li>)}</ol>
      </section>

      {sections.map((s) => {
        const intro = arIntroFor(s.items);
        return (
          <section key={s.title} className="exam-section">
            <div className="exam-section-head">
              <h3>Section {s.letter}</h3>
              <div><p><Rich text={s.note} /></p>{s.each != null && <span>{s.items.length}×{s.each}={s.marks}</span>}</div>
            </div>
            <ol className="exam-qs">
              {s.items.map((item) => (
                <li key={item.q.id}><Entry item={item} marks={s.each == null} arIntro={intro && intro.at === item.n ? intro.text : undefined} /></li>
              ))}
            </ol>
          </section>
        );
      })}

      <p className="exam-end">*****</p>
      </>)}

      {showKey && (
        <section className="exam-key">
          <div className="exam-section-head">
            <h3>Marking scheme</h3>
            <p>For the teacher. Accept any other correct method and award marks accordingly.</p>
          </div>
          <ol className="exam-qs">
            {sections.flatMap((s) => s.items).map(({ q, n: num }) => (
              <li key={q.id}>
                <div className="exam-row">
                  <span className="exam-qn">{num}.</span>
                  <div>
                    <Answer q={q} />
                    {q.alternate && (<><div className="exam-or">OR</div><Answer q={q.alternate} /></>)}
                  </div>
                  <Marks n={q.marks} />
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}
    </article>
  );
}
