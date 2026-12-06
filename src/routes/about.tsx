import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Shell } from "@/components/learning/shell";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About PadhaiPath",
      "Why PadhaiPath exists, who it serves, and honest limitations of AI adaptation, offline learning and accessibility.",
    ),
  component: About,
});
function About() {
  return (
    <Shell title="About PadhaiPath">
      <div className="page-heading">
        <div>
          <span className="section-kicker">A SMALL IDEA. A MORE INCLUSIVE CLASSROOM.</span>
          <h1 className="page-title mt-3">PadhaiPath</h1>
          <p className="page-description">Your lesson. Your language. Your learning pace.</p>
        </div>
        <Leaf size={32} className="text-primary" />
      </div>
      <section className="prose-section">
        <h2>Understanding shouldn’t be a privilege.</h2>
        <p>
          For students navigating a second language or an unreliable internet connection, a textbook
          can feel like a closed door. Difficult vocabulary makes the lesson harder. Losing
          connectivity means losing access right when it matters.
        </p>
        <p>
          PadhaiPath is an inclusive learning hackathon project for those students. It turns
          educational material into clearer explanations, English and Hindi learning, familiar
          examples and meaningful practice — then puts the lesson into a lightweight pack they can
          keep.
        </p>
      </section>
      <section className="prose-section">
        <h2>Built around the learner, not a login.</h2>
        <p>
          Explore the complete photosynthesis sample without an account. Paste your own material or
          extract text from a PDF for live AI adaptation. Listen with your browser’s voices, adjust
          your reading preferences and save your lesson locally.
        </p>
      </section>
      <section className="prose-section">
        <h2>A little honesty goes a long way.</h2>
        <ul>
          <li>
            AI can make mistakes, including in translations. Verify important material with a
            teacher.
          </li>
          <li>
            New AI adaptations require an internet connection and available workspace AI credits.
          </li>
          <li>
            The photosynthesis demonstration is prepared sample content, not a live AI generation.
          </li>
          <li>Text-based PDFs are supported; scanned PDFs and image recognition are not.</li>
          <li>Audio languages and offline playback depend on installed browser voices.</li>
          <li>
            HTML downloads work offline on their own. In-app offline reopening is available only in
            the published app after pages have been visited, not in the editor preview.
          </li>
          <li>
            Browser storage may be cleared by the browser or device. Download important packs as a
            backup.
          </li>
          <li>
            We do not claim clinical accessibility certification or measured learning improvements.
          </li>
        </ul>
      </section>
      <section className="prose-section">
        <h2>Your learning stays yours.</h2>
        <p>
          Saved lessons and reading preferences are stored in your browser, not in an account. Your
          submitted text is sent for AI processing only when you choose to transform it. Avoid
          uploading personal or sensitive information. Remove a lesson from your shelf to delete its
          local copy; downloaded files need to be deleted separately.
        </p>
      </section>
      <div className="mt-8">
        <Button asChild>
          <Link to="/transform">
            Find your learning path
            <ArrowRight />
          </Link>
        </Button>
      </div>
    </Shell>
  );
}
