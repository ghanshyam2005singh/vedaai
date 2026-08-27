export type AnswerStatus = "mapped" | "unanswered" | "review";
export type Region = { page: number; x: number; y: number; width: number; height: number };
export type Question = { id: string; label: string; text: string; marks: number; status: AnswerStatus; score?: number; feedback?: string; region?: Region };
export type Answer = { id: string; label: string; questionId?: string; text: string; pages: number[]; region?: Region };
export type Assessment = { title: string; subject: string; questions: Question[]; unmatchedAnswers: Answer[] };
