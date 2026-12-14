/** Shapes returned by /api/tutor. The API client is untyped on the way back, so they live here. */

export type SectionPlan = { title: string; type: 'mcq' | 'short' | 'long' | 'case'; count: number; marksEach: number; note: string };
export type Pattern = { id: string; name: string; description: string | null; durationMins: number; totalMarks: number; sections: SectionPlan[] };
export type Subject = {
  id: string; name: string; label: string; patterns: Pattern[]; chapters: { id: string; name: string }[];
  /** CBSE's marks per unit, when the board publishes them. */
  units?: { name: string; marks: number; chapterIds: string[] }[] | null;
  /** Has a Basic paper as well as a Standard one. */
  basic?: boolean;
};

export type Question = {
  id: string; section: string; chapter: string; topic: string; type: string; complexity: string;
  text: string; options?: (string | number)[]; marks: number; answer?: string;
  figureSvg?: string; figureAlt?: string; askedIn?: string[]; draft?: boolean;
  parts?: { label: string; marks: number; text: string; answer?: string }[];
  markingSteps?: { step: string; marks: number }[];
  /** The OR alternative, when this question offers an internal choice. */
  alternate?: Omit<Question, 'section' | 'alternate'>;
};
export type LayoutSection = { title: string; note: string; type: string; marksEach: number; questionIds: string[]; alternates?: Record<string, string> };

export type PaperRow = {
  id: string; title: string; pattern: string; durationMins: number; createdAt: string;
  questions: number; marks: number; assigned: number; corrected: number;
};

/** Marks at each level of difficulty. */
export type Levels = { easy: number; medium: number; hard: number };

/** Says what a paper's difficulty is, and whether the bank could meet the 40/40/20 split. */
export const levelsLine = (levels: Levels, target?: Levels | null) =>
  `Easy ${levels.easy} · Medium ${levels.medium} · Hard ${levels.hard} marks`
  + (target && (Math.abs(levels.easy - target.easy) > 2 || Math.abs(levels.hard - target.hard) > 2) ? `. The aim is ${target.easy} · ${target.medium} · ${target.hard}, but there are not enough suitable questions for these chapters.` : '');

export type Preview = {
  preview: true; title: string; pattern: string; durationMins: number; marks: number;
  shortBy: number; missingQuestions: number; weightage?: 'cbse' | 'own' | null; arShort?: number; repeated?: number; repeatedIn?: string[]; levels?: Levels; levelTarget?: Levels | null; /** When the preview looked at the teacher's earlier papers; creating the paper looks as of then. */ asOf?: string; layout: LayoutSection[]; questions: Question[];
};

export type SubmissionStatus = 'assigned' | 'evaluating' | 'evaluated' | 'failed';
export type PaperDetail = {
  id: string; title: string; pattern: string; durationMins: number; createdAt: string;
  subject: string; className: string;
  layout: LayoutSection[] | null; questions: Question[]; marks: number;
  submissions: { id: string; status: SubmissionStatus; dueDate: string; score: number | null; max: number | null; reviewed: boolean; student: { id: string; name: string } }[];
};

export type Student = {
  id: string; name: string; className: string; inviteCode: string;
  parentLinked: boolean; average: number | null; pending: number;
};

export type QuestionResult = { questionId: string; awarded: number; max: number; feedback: string; legible?: boolean };
export type SubmissionDetail = {
  id: string; status: SubmissionStatus; dueDate: string; submittedAt: string | null;
  pages: string[]; results: QuestionResult[] | null; score: number | null; max: number | null;
  summary: string | null; reviewed: boolean;
  paper: { id: string; title: string; pattern: string; durationMins: number; layout: LayoutSection[] | null };
  student: { id: string; name: string; className: string };
  questions: Question[];
};
export type ReviewRow = { id: string; score: number | null; max: number | null; submittedAt: string | null; paper: { id: string; title: string }; student: { id: string; name: string } };
