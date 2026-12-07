import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, Leaf, Download, Languages, Headphones } from "lucide-react";
import { Shell } from "@/components/learning/shell";
import { Button } from "@/components/ui/button";
import { AudioPlayer } from "@/components/learning/audio";
import { sampleLesson } from "@/lib/sample";
import { pageHead } from "@/lib/page-head";
import { SafeImage, PLANT_IMAGE } from "@/components/learning/safe-image";
export const Route = createFileRoute("/welcome")({
  head: () => ({
    ...pageHead(
      "Learning should speak your language",
      "Turn complicated learning material into simple, accessible lessons you can understand, hear and use — even offline.",
    ),
    meta: [
      ...pageHead(
        "Learning should speak your language",
        "Turn complicated learning material into simple, accessible lessons you can understand, hear and use — even offline.",
      ).meta,
    ],
  }),
  component: Welcome,
});
function Welcome() {
  return (
    <Shell title="Explore PadhaiPath">
      <nav
        className="flex flex-wrap gap-5 mb-6 text-xs text-muted-foreground"
        aria-label="Explore navigation"
      >
        <Link to="/how-it-works">How It Works</Link>
        <Link to="/accessibility">Accessibility</Link>
        <Link to="/about">About</Link>
        <Link to="/transform" className="text-primary ml-auto font-semibold">
          Start Learning
          <ArrowRight size={12} className="inline ml-2" />
        </Link>
      </nav>
      <section className="intro-hero">
        <SafeImage src={PLANT_IMAGE} alt="Green leaves of a young plant catching sunlight" />
        <div className="intro-hero-content">
          <span className="section-kicker">PADHAIPATH · LEARNING FOR EVERYONE</span>
          <h1>Learning should speak your language.</h1>
          <p>
            Turn complicated learning material into simple, accessible lessons you can understand,
            hear and use — even offline.
          </p>
          <div className="flex gap-3 flex-wrap mt-7">
            <Button size="lg" asChild>
              <Link to="/transform">
                <Sparkles />
                Transform My Lesson
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/lesson/$id" params={{ id: "photosynthesis" }}>
                Explore Demo
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="prose-section">
        <span className="section-kicker">THE WORDS SHOULDN’T GET IN THE WAY</span>
        <h2>A difficult lesson. Not a difficult learner.</h2>
        <p>
          When a textbook is full of unfamiliar words, or written in a language you’re still
          learning, the idea gets lost. When the internet cuts out, the lesson disappears.
          PadhaiPath offers a clearer path through both.
        </p>
      </section>
      <section className="prose-section">
        <div className="section-heading">
          <h2>A little transformation. A big difference in clarity.</h2>
          <span className="subject-label">
            <Leaf size={11} />
            Prepared sample
          </span>
        </div>
        <div className="bilingual-grid">
          <div>
            <div className="language-heading">BEFORE · ORIGINAL</div>
            <p className="reading">{sampleLesson.original}</p>
          </div>
          <div>
            <div className="language-heading">AFTER · SIMPLE ENGLISH</div>
            <p className="reading">{sampleLesson.english.split("\n\n")[0]}</p>
            <div className="language-heading mt-6">हिंदी में समझें</div>
            <p className="reading" lang="hi">
              {sampleLesson.hindi.split("\n\n")[0]}
            </p>
          </div>
        </div>
        <AudioPlayer lesson={sampleLesson} />
      </section>
      <section className="prose-section">
        <h2>Bring it. Adapt it. Understand it. Keep it.</h2>
        <p>
          Paste or upload your lesson, choose your language, read clear explanations and examples,
          then practice with a knowledge check. Your downloaded pack puts it all in one place.
        </p>
        <Button variant="outline" asChild>
          <Link to="/how-it-works">
            See the learning journey
            <ArrowRight />
          </Link>
        </Button>
      </section>
      <section className="prose-section">
        <h2>More ways to find your understanding.</h2>
        <div className="concept-grid">
          {[
            {
              icon: Languages,
              title: "Your language",
              text: "English, Hindi, or both side by side.",
            },
            {
              icon: Headphones,
              title: "Your learning rhythm",
              text: "Listen, read, and adjust your reading comfort.",
            },
            {
              icon: Download,
              title: "Your lesson, anywhere",
              text: "Real content in a lightweight, offline HTML pack.",
            },
          ].map((s) => (
            <article className="concept-card" key={s.title}>
              <s.icon className="text-primary mb-4" />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="prose-section">
        <h2>No signal. Still a little progress.</h2>
        <p>
          A downloaded HTML learning pack includes the explanation, vocabulary and quiz — not just a
          link. Open the file directly without internet, or keep the lesson on your device. New AI
          transformations need internet; your downloaded learning doesn’t.
        </p>
        <Button asChild>
          <Link to="/transform">
            Let’s make your first lesson clearer
            <ArrowRight />
          </Link>
        </Button>
      </section>
    </Shell>
  );
}
