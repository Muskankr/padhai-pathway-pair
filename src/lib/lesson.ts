import { z } from "zod";
export const languageSchema = z.enum(["English", "Hindi", "Bilingual"]);
export type Language = z.infer<typeof languageSchema>;
export const optionsSchema = z.object({
  language: languageSchema,
  level: z.enum(["Simple", "Beginner-friendly", "Standard"]),
  vocabulary: z.boolean(),
  examples: z.boolean(),
  concepts: z.boolean(),
  quiz: z.boolean(),
});
export type LessonOptions = z.infer<typeof optionsSchema>;
export const defaultOptions: LessonOptions = {
  language: "Bilingual",
  level: "Simple",
  vocabulary: true,
  examples: true,
  concepts: true,
  quiz: true,
};
export const contentSchema = z.object({
  title: z.string(),
  subject: z.string(),
  english: z.string(),
  hindi: z.string(),
  concepts: z.array(z.object({ title: z.string(), description: z.string(), hindi: z.string() })),
  vocabulary: z.array(z.object({ word: z.string(), meaning: z.string(), hindi: z.string() })),
  examples: z.array(z.object({ title: z.string(), description: z.string(), hindi: z.string() })),
  quiz: z
    .array(
      z.object({
        question: z.string(),
        hindi: z.string(),
        options: z.array(z.string()).length(4),
        correct: z.number().int().min(0).max(3),
        explanation: z.string(),
      }),
    )
    .max(5),
});
export type LessonContent = z.infer<typeof contentSchema>;
export interface Lesson extends LessonContent {
  id: string;
  original: string;
  language: Language;
  level: LessonOptions["level"];
  source: "sample" | "ai";
  createdAt: string;
}
export function applyOptions(lesson: Lesson, options: LessonOptions): Lesson {
  return {
    ...lesson,
    language: options.language,
    level: options.level,
    concepts: options.concepts ? lesson.concepts : [],
    vocabulary: options.vocabulary ? lesson.vocabulary : [],
    examples: options.examples ? lesson.examples : [],
    quiz: options.quiz ? lesson.quiz : [],
  };
}
export function scoreQuiz(lesson: Lesson, answers: Record<number, number>) {
  return lesson.quiz.reduce((score, q, i) => score + (answers[i] === q.correct ? 1 : 0), 0);
}
export function filterLessons(lessons: Lesson[], query: string, language: string) {
  return lessons.filter(
    (l) =>
      (language === "All languages" || l.language === language) &&
      `${l.title} ${l.subject}`.toLowerCase().includes(query.toLowerCase()),
  );
}
