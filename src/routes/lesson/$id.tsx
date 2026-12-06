import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/learning/shell";
import { LessonView } from "@/components/learning/lesson-view";
import { useLearning } from "@/components/learning/provider";
import { sampleLesson } from "@/lib/sample";
import { pageHead } from "@/lib/page-head";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/lesson/$id")({
  head: ({ params }) =>
    pageHead(
      params.id === "photosynthesis" ? "Understanding Photosynthesis" : "Your saved lesson",
      "Read, listen to and practice your saved PadhaiPath lesson in your preferred language.",
    ),
  component: LessonPage,
});
function LessonPage() {
  const { id } = Route.useParams();
  const { lessons, ready } = useLearning();
  const lesson =
    lessons.find((l) => l.id === id) ?? (id === "photosynthesis" ? sampleLesson : null);
  return (
    <Shell title="Your Lesson">
      {lesson ? (
        <LessonView key={lesson.id} lesson={lesson} />
      ) : !ready ? (
        <p className="info-note">Opening your lesson…</p>
      ) : (
        <div className="empty-state">
          <h1 className="page-title">This lesson isn’t on this device.</h1>
          <p>Saved lessons stay in the browser where you created them.</p>
          <Button asChild>
            <Link to="/packs">Back to learning packs</Link>
          </Button>
        </div>
      )}
    </Shell>
  );
}
