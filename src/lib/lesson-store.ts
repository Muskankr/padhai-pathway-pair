import { openDB } from "idb";
import { contentSchema, languageSchema, type Lesson } from "./lesson";
import { z } from "zod";
export const savedSchema = contentSchema.extend({
  id: z.string(),
  original: z.string(),
  language: languageSchema,
  level: z.enum(["Simple", "Beginner-friendly", "Standard"]),
  source: z.enum(["sample", "ai"]),
  createdAt: z.string(),
});
async function database() {
  return openDB("padhaipath", 1, {
    upgrade(db) {
      db.createObjectStore("lessons", { keyPath: "id" });
    },
  });
}
export async function readLessons(): Promise<Lesson[]> {
  const rows: unknown[] = await (await database()).getAll("lessons");
  return rows
    .flatMap((row) => {
      const parsed = savedSchema.safeParse(row);
      return parsed.success ? [parsed.data] : [];
    })
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
export async function saveLesson(lesson: Lesson) {
  await (await database()).put("lessons", lesson);
}
export async function removeLesson(id: string) {
  await (await database()).delete("lessons", id);
}
