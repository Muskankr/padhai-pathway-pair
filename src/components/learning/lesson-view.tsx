import { useState } from "react";
import { Bookmark, Download, Sparkles, BookOpen, Languages, Check, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Lesson } from "@/lib/lesson";
import { downloadLesson } from "@/lib/lesson-export";
import { useLearning } from "./provider";
import { AccessTools } from "./access-tools";
import { AudioPlayer } from "./audio";
import { Quiz } from "./quiz";
export function LessonView({ lesson }: { lesson: Lesson }) {
  const { save, lessons } = useLearning();
  const [tab, setTab] = useState("Lesson");
  const [saving, setSaving] = useState(false);
  const saved = lessons.some((l) => l.id === lesson.id);
  const en = lesson.language !== "Hindi",
    hi = lesson.language !== "English";
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="lesson-meta mb-3">
            <span className="subject-label">
              <BookOpen size={12} />
              {lesson.subject}
            </span>
            <span>
              <Languages size={13} />
              {lesson.language}
            </span>
            <span>
              {lesson.source === "sample"
                ? "Prepared sample · not AI-generated"
                : "AI-adapted lesson"}
            </span>
          </div>
          <h1 className="page-title">{lesson.title}</h1>
          <p className="page-description">A little clearer. A little closer to understanding.</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button
            variant="outline"
            disabled={saving}
            onClick={async () => {
              setSaving(true);
              try {
                await save(lesson);
              } finally {
                setSaving(false);
              }
            }}
          >
            {saved ? <Check /> : <Bookmark />}
            {saving ? "Saving…" : saved ? "Saved on device" : "Save lesson"}
          </Button>
          <Button onClick={() => downloadLesson(lesson)}>
            <Download />
            Download pack
          </Button>
        </div>
      </div>
      <div className="flex justify-between items-center flex-wrap gap-3">
        <span className="section-kicker">YOUR ACCESSIBLE LESSON</span>
        <AccessTools />
      </div>
      <div className="lesson-tabs" role="tablist" aria-label="Lesson sections">
        {["Lesson", "Before & After", "Vocabulary", "Practice"].map((t) => (
          <Button
            key={t}
            role="tab"
            aria-selected={tab === t}
            variant="ghost"
            onClick={() => setTab(t)}
          >
            {t}
          </Button>
        ))}
      </div>
      <div className="lesson-body" role="tabpanel">
        {tab === "Practice" ? (
          <Quiz key={lesson.id} lesson={lesson} />
        ) : tab === "Vocabulary" ? (
          <>
            <h2 className="text-xl font-bold mb-4">Words made simple</h2>
            {lesson.vocabulary.length ? (
              lesson.vocabulary.map((v) => (
                <div className="vocab-row" key={v.word}>
                  <strong>{v.word}</strong>
                  <div>
                    <p className="reading">{v.meaning}</p>
                    {hi && (
                      <p lang="hi" className="reading text-muted-foreground mt-2">
                        {v.hindi}
                      </p>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <p className="info-note">Vocabulary was not included in this lesson.</p>
            )}
          </>
        ) : (
          <>
            {tab === "Before & After" && (
              <section className="lesson-section">
                <div className="language-heading">BEFORE · ORIGINAL MATERIAL</div>
                <p className="reading text-muted-foreground">{lesson.original}</p>
              </section>
            )}
            <AudioPlayer key={lesson.id} lesson={lesson} />
            <section className="lesson-section">
              <h2 className="flex items-center gap-2">
                <Sparkles size={20} className="text-primary" />
                {tab === "Before & After" ? "After · made understandable" : "Let’s make it simple"}
              </h2>
              <div className={en && hi ? "bilingual-grid" : ""}>
                {en && (
                  <div>
                    <div className="language-heading">SIMPLE ENGLISH</div>
                    <p className="reading">{lesson.english}</p>
                  </div>
                )}
                {hi && (
                  <div lang="hi">
                    <div className="language-heading">हिंदी में समझें</div>
                    <p className="reading">{lesson.hindi}</p>
                  </div>
                )}
              </div>
            </section>
            {lesson.concepts.length > 0 && (
              <section className="lesson-section">
                <h2>Three things to take away</h2>
                <div className="concept-grid">
                  {lesson.concepts.map((c, i) => (
                    <article className="concept-card" key={c.title}>
                      <span className="section-kicker">0{i + 1}</span>
                      <h3 className="mt-3">{c.title}</h3>
                      <p className="reading">{en ? c.description : c.hindi}</p>
                      {en && hi && (
                        <p lang="hi" className="reading">
                          {c.hindi}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            )}
            {lesson.examples.length > 0 && (
              <section className="lesson-section">
                <h2 className="flex gap-2 items-center">
                  <Lightbulb size={21} className="text-sun" />
                  Connect it to your world
                </h2>
                {lesson.examples.map((x) => (
                  <div key={x.title}>
                    <h3 className="text-lg font-semibold mb-3">{x.title}</h3>
                    <p className="reading">{en ? x.description : x.hindi}</p>
                    {en && hi && (
                      <p className="reading text-muted-foreground mt-3" lang="hi">
                        {x.hindi}
                      </p>
                    )}
                  </div>
                ))}
              </section>
            )}
            <div className="info-note">
              <BookOpen />
              <span>
                {lesson.source === "ai"
                  ? "AI can make mistakes. Check important facts with your teacher. "
                  : ""}
                Download the HTML pack to keep the lesson, vocabulary and quiz together, even
                without internet.
              </span>
            </div>
            <Button variant="outline" onClick={() => setTab("Practice")}>
              Ready for a knowledge check?
            </Button>
          </>
        )}
      </div>
    </>
  );
}
