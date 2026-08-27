import { Assessment } from "@/types/assessment";

export const mockAssessment: Assessment = {
  title: "Biology Unit Test · Grade 10", subject: "Biology",
  questions: [
    { id: "q1", label: "1", text: "Define the process of photosynthesis.", marks: 2, score: 2, status: "mapped", feedback: "Clear and complete definition.", region: { page: 1, x: 12, y: 11, width: 73, height: 11 } },
    { id: "q2", label: "2", text: "Name the pigment essential for photosynthesis.", marks: 1, score: 1, status: "mapped", feedback: "Correct answer.", region: { page: 1, x: 12, y: 26, width: 68, height: 7 } },
    { id: "q3", label: "3", text: "Explain why leaves appear green in colour.", marks: 3, score: 2, status: "mapped", feedback: "Good explanation; add light absorption detail.", region: { page: 1, x: 12, y: 37, width: 74, height: 16 } },
    { id: "q11a", label: "11(a)", text: "Draw and label a diagram of a stomata.", marks: 3, score: 3, status: "mapped", feedback: "Well-labelled diagram.", region: { page: 2, x: 12, y: 18, width: 74, height: 26 } },
    { id: "q11b", label: "11(b)", text: "State two functions of stomata.", marks: 2, status: "unanswered" },
    { id: "q12", label: "12", text: "Describe the path of water from roots to leaves.", marks: 5, score: 4, status: "mapped", feedback: "Strong response across two pages.", region: { page: 2, x: 12, y: 52, width: 74, height: 30 } }
  ],
  unmatchedAnswers: [{ id: "a-extra", label: "Unmatched response", text: "Respiration is the process where glucose is broken down...", pages: [1], region: { page: 1, x: 12, y: 78, width: 75, height: 11 } }]
};
