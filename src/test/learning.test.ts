import { describe, expect, it } from "vitest";
import { sampleLesson } from "@/lib/sample";
import { applyOptions, defaultOptions, filterLessons, scoreQuiz } from "@/lib/lesson";
import { exportHtml } from "@/lib/lesson-export";
import { savedSchema } from "@/lib/lesson-store";
import { adaptSample } from "@/lib/sample-adaptation";

describe("Inclusive lesson rules", () => {
  it("changes sample explanations for Simple, Beginner-friendly and Standard levels", () => {
    const simple = adaptSample(sampleLesson, { ...defaultOptions, level: "Simple" });
    const beginner = adaptSample(sampleLesson, { ...defaultOptions, level: "Beginner-friendly" });
    const standard = adaptSample(sampleLesson, { ...defaultOptions, level: "Standard" });
    expect(simple.english).toBe(sampleLesson.english);
    expect(beginner.english).not.toBe(simple.english);
    expect(standard.english).not.toBe(beginner.english);
    expect(standard.english).toContain("chemical energy");
    expect(beginner.hindi).not.toBe(simple.hindi);
  });
  it("provides Hindi quiz answers when Hindi is selected", () => {
    const lesson = adaptSample(sampleLesson, { ...defaultOptions, language: "Hindi" });
    expect(lesson.quiz[0]?.options[1]).toBe("सूर्य का प्रकाश");
    expect(lesson.quiz[0]?.explanation).toContain("ग्लूकोज़");
  });
  it("has exactly five comprehension questions, each with four choices and a valid correct answer", () => {
    expect(sampleLesson.quiz).toHaveLength(5);
    for (const q of sampleLesson.quiz) {
      expect(q.options).toHaveLength(4);
      expect(q.correct).toBeGreaterThanOrEqual(0);
      expect(q.correct).toBeLessThan(4);
      expect(q.explanation.length).toBeGreaterThan(0);
    }
  });
  it("scores the actual selected answers, not completion alone", () => {
    expect(scoreQuiz(sampleLesson, { 0: 1, 1: 2, 2: 0, 3: 3, 4: 2 })).toBe(5);
    expect(scoreQuiz(sampleLesson, { 0: 0, 1: 2, 2: 0, 3: 3, 4: 2 })).toBe(4);
    expect(scoreQuiz(sampleLesson, {})).toBe(0);
  });
  it("omits optional vocabulary, examples, concepts and quiz when deselected", () => {
    const l = applyOptions(sampleLesson, {
      ...defaultOptions,
      vocabulary: false,
      examples: false,
      concepts: false,
      quiz: false,
    });
    expect(l.vocabulary).toHaveLength(0);
    expect(l.examples).toHaveLength(0);
    expect(l.concepts).toHaveLength(0);
    expect(l.quiz).toHaveLength(0);
  });
  it("filters saved lessons by selected language and title search together", () => {
    expect(filterLessons([sampleLesson], "photosynthesis", "Bilingual")).toHaveLength(1);
    expect(filterLessons([sampleLesson], "photosynthesis", "Hindi")).toHaveLength(0);
    expect(filterLessons([sampleLesson], "algebra", "All languages")).toHaveLength(0);
  });
  it("exports actual lesson content, vocabulary and five quiz questions that can be reimported without internet", () => {
    const html = exportHtml(sampleLesson);
    const doc = new DOMParser().parseFromString(html, "text/html");
    const raw = doc.getElementById("padhai-pack")?.textContent;
    if (!raw) throw new Error("Offline pack data missing");
    const restored = savedSchema.parse(JSON.parse(raw));
    expect(restored.original).toBe(sampleLesson.original);
    expect(restored.english).toBe(sampleLesson.english);
    expect(restored.hindi).toBe(sampleLesson.hindi);
    expect(restored.vocabulary).toEqual(sampleLesson.vocabulary);
    expect(restored.quiz).toHaveLength(5);
    expect(restored.quiz).toEqual(sampleLesson.quiz);
  });
  it("does not execute embedded HTML when exporting untrusted lesson content", () => {
    const unsafe = {
      ...sampleLesson,
      title: "</script><script>alert(1)</script>",
      english: "<img src=x onerror=alert(1)>",
    };
    const doc = new DOMParser().parseFromString(exportHtml(unsafe), "text/html");
    expect(doc.querySelectorAll("script")).toHaveLength(1);
    expect(doc.querySelector("script")?.type).toBe("application/json");
    expect(doc.querySelectorAll("img")).toHaveLength(0);
  });
});
