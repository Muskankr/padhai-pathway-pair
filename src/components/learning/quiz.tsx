import { useState } from "react";
import { Check, RotateCcw, ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { scoreQuiz, type Lesson } from "@/lib/lesson";
import { downloadQuiz } from "@/lib/lesson-export";
export function Quiz({ lesson }: { lesson: Lesson }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const count = lesson.quiz.length;
  if (!count)
    return (
      <p className="info-note">
        This lesson has no quiz. Transform it again with “Comprehension quiz” enabled.
      </p>
    );
  return (
    <div>
      <div className="section-heading">
        <div>
          <h2>Knowledge check</h2>
          <p className="page-description">
            A little practice makes it stick. {count} questions, at your pace.
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Download quiz"
          title="Download quiz"
          onClick={() => downloadQuiz(lesson)}
        >
          <Download />
        </Button>
      </div>
      {lesson.quiz.map((q, i) => (
        <section key={i} className="lesson-section">
          <span className="section-kicker">
            QUESTION {i + 1} OF {count}
          </span>
          <h3 className="text-lg font-semibold mt-3 mb-2">{q.question}</h3>
          {lesson.language !== "English" && (
            <p lang="hi" className="reading text-muted-foreground mb-4">
              {q.hindi}
            </p>
          )}
          <div className="grid gap-2" role="group" aria-label={q.question}>
            {q.options.map((option, j) => (
              <Button
                key={j}
                variant="outline"
                className={`quiz-option ${answers[i] === j ? "selected" : ""} ${submitted && j === q.correct ? "correct" : ""} ${submitted && answers[i] === j && j !== q.correct ? "wrong" : ""}`}
                aria-pressed={answers[i] === j}
                disabled={submitted}
                onClick={() => setAnswers((a) => ({ ...a, [i]: j }))}
              >
                <span className="quiz-letter">{String.fromCharCode(65 + j)}</span>
                <span>{option}</span>
                {submitted && j === q.correct && <Check className="ml-auto text-leaf" />}
              </Button>
            ))}
          </div>
          {submitted && (
            <p className="info-note" role="status">
              {answers[i] === q.correct ? "Correct." : "Keep learning."} {q.explanation}
            </p>
          )}
        </section>
      ))}
      <div className="mt-6 flex items-center flex-wrap gap-4">
        {submitted ? (
          <>
            <strong role="status" className="text-primary text-lg">
              {scoreQuiz(lesson, answers)} / {count} correct
            </strong>
            <Button
              variant="outline"
              onClick={() => {
                setAnswers({});
                setSubmitted(false);
              }}
            >
              <RotateCcw />
              Try again
            </Button>
          </>
        ) : (
          <Button disabled={Object.keys(answers).length < count} onClick={() => setSubmitted(true)}>
            Check my answers
            <ArrowRight />
          </Button>
        )}
        <span className="text-xs text-muted-foreground">
          {submitted
            ? "Your answers stay private on this page."
            : `${Object.keys(answers).length} of ${count} answered`}
        </span>
      </div>
    </div>
  );
}
