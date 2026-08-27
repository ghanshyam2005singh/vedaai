import { mockAssessment } from "./mock-assessment";
import type { Assessment } from "@/types/assessment";

export interface AssessmentService { extractQuestions(): Promise<Assessment>; extractAnswers(): Promise<Assessment>; mapAnswers(): Promise<Assessment>; gradeAnswers(): Promise<Assessment>; }
const delay = () => new Promise((resolve) => setTimeout(resolve, 700));
export const mockAssessmentService: AssessmentService = {
  async extractQuestions() { await delay(); return mockAssessment; }, async extractAnswers() { await delay(); return mockAssessment; },
  async mapAnswers() { await delay(); return mockAssessment; }, async gradeAnswers() { await delay(); return mockAssessment; }
};
