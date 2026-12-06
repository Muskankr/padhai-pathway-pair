import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CircleHelp, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Shell } from "@/components/learning/shell";
import { Quiz } from "@/components/learning/quiz";
import { AccessTools } from "@/components/learning/access-tools";
import { useLearning } from "@/components/learning/provider";
import { sampleLesson } from "@/lib/sample";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/practice")({
  head: () =>
    pageHead(
      "Practice at your pace",
      "Build understanding with five-question comprehension quizzes and clear answer explanations.",
    ),
  component: Practice,
});
function Practice() {
  const { lessons, ready } = useLearning();
  const [selected, setSelected] = useState("photosynthesis");
  const choices = lessons.filter((l) => l.quiz.length);
  const all = choices.some((l) => l.id === "photosynthesis") ? choices : [sampleLesson, ...choices];
  const lesson = all.find((l) => l.id === selected) ?? all[0] ?? sampleLesson;
  return (
    <Shell title="Practice">
      <div className="page-heading">
        <div>
          <span className="section-kicker">UNDERSTANDING TAKES A LITTLE PRACTICE</span>
          <h1 className="page-title mt-3">See what’s starting to stick.</h1>
          <p className="page-description">No timer. No pressure. Just a little room to try.</p>
        </div>
        <AccessTools />
      </div>
      <div className="flex flex-wrap items-center gap-4 mb-8">
        <label htmlFor="practice-lesson" className="font-medium text-xs">
          Your lesson
        </label>
        <select
          id="practice-lesson"
          className="field max-w-sm"
          value={lesson.id}
          onChange={(e) => setSelected(e.target.value)}
        >
          {all.map((l) => (
            <option key={l.id} value={l.id}>
              {l.title}
              {l.source === "sample" ? " · sample" : ""}
            </option>
          ))}
        </select>
        <Button variant="link" size="sm" asChild>
          <Link to="/lesson/$id" params={{ id: lesson.id }}>
            Revisit lesson
            <ArrowRight />
          </Link>
        </Button>
      </div>
      <div className="lesson-body">
        <Quiz key={lesson.id} lesson={lesson} />
      </div>
    </Shell>
  );
}
