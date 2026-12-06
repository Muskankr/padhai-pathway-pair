import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Upload, Languages, BookOpen, CircleHelp, Download } from "lucide-react";
import { Shell } from "@/components/learning/shell";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/how-it-works")({
  head: () =>
    pageHead(
      "How PadhaiPath Works",
      "Upload, adapt, understand, practice and download: five steps to a more accessible lesson.",
    ),
  component: HowItWorks,
});
function HowItWorks() {
  return (
    <Shell title="How It Works">
      <span className="section-kicker">ONE LESSON. A CLEARER PATH.</span>
      <h1 className="page-title mt-3">From complicated to understood.</h1>
      <p className="page-description">
        Five small steps. A lesson that feels a little more like yours.
      </p>
      {[
        {
          title: "Bring your lesson",
          text: "Paste a paragraph, upload a text-based PDF, or start with our prepared photosynthesis sample.",
          icon: Upload,
        },
        {
          title: "Choose your path",
          text: "English, Hindi, or both. Choose an explanation level, vocabulary, examples, a concept summary and a five-question quiz.",
          icon: Languages,
        },
        {
          title: "Make sense of the big ideas",
          text: "Read the clear explanation, compare it with your original material and listen with an available browser voice.",
          icon: BookOpen,
        },
        {
          title: "Give it a little practice",
          text: "Try the multiple-choice knowledge check. Review the explanation behind each answer and try again at your own pace.",
          icon: CircleHelp,
        },
        {
          title: "Keep it close",
          text: "Save the lesson on your device. Download a self-contained HTML learning pack with the actual lesson, vocabulary and quiz. Open it without internet or import it back into your shelf.",
          icon: Download,
        },
      ].map((s, i) => (
        <section className="prose-section flex gap-5" key={s.title}>
          <span className="icon-tile shrink-0 mt-3">
            <s.icon />
          </span>
          <div>
            <span className="section-kicker">STEP 0{i + 1}</span>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
          </div>
        </section>
      ))}
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild>
          <Link to="/transform">
            Transform my lesson
            <ArrowRight />
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to="/lesson/$id" params={{ id: "photosynthesis" }}>
            Explore the sample
          </Link>
        </Button>
      </div>
    </Shell>
  );
}
