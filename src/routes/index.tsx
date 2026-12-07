import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  WandSparkles,
  BookOpen,
  Headphones,
  Download,
  Languages,
  Clock3,
  Leaf,
  ChevronRight,
  Type,
  AlignVerticalSpaceAround,
  Volume2,
  Sparkles,
  WifiOff,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Shell } from "@/components/learning/shell";
import { useLearning } from "@/components/learning/provider";
import { sampleLesson } from "@/lib/sample";
import { pageHead } from "@/lib/page-head";
import { SafeImage, PLANT_IMAGE } from "@/components/learning/safe-image";
export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead(
      "Your learning, your way",
      "Transform difficult lessons into simple, bilingual and offline-ready learning with PadhaiPath.",
    ),
    meta: [
      ...pageHead(
        "Your learning, your way",
        "Transform difficult lessons into simple, bilingual and offline-ready learning with PadhaiPath.",
      ).meta,
    ],
  }),
  component: Overview,
});
function Overview() {
  const { lessons, settings, ready } = useLearning();
  const current = lessons[0] ?? sampleLesson;
  return (
    <Shell title="Overview">
      <div className="page-heading">
        <div>
          <div className="flex items-center gap-2 text-primary text-xs font-medium mb-3">
            <span className="w-5 h-px bg-primary" /> A LITTLE LEARNING, EVERY DAY
          </div>
          <h1 className="page-title">
            Your learning, your way<span className="text-primary">.</span>
          </h1>
          <p className="page-description">
            Big ideas, made a little simpler. What would you like to learn today?
          </p>
        </div>
        <span className="subject-label">
          <Leaf size={12} /> A space for every learner
        </span>
      </div>
      <section className="overview-intro">
        <div>
          <span className="section-kicker">LESS COMPLEXITY. MORE CLARITY.</span>
          <h2>Make any lesson feel like your lesson.</h2>
          <p>Simple explanations, your preferred language, and a pace that works for you.</p>
        </div>
        <Button size="lg" asChild>
          <Link to="/transform">
            <WandSparkles />
            Transform a lesson
            <ArrowRight />
          </Link>
        </Button>
      </section>
      <div className="overview-grid">
        <div>
          <section className="mb-8">
            <div className="section-heading">
              <h2>Pick up where you left off</h2>
              <span className="text-[10px] text-muted-foreground">Your next small step</span>
            </div>
            <article className="item-card continue-card">
              <div className="continue-content">
                <span className="subject-label">
                  <Leaf size={11} />
                  {current.subject} ·{" "}
                  {current.source === "sample" ? "Sample lesson" : "Your lesson"}
                </span>
                <h3>{current.title}</h3>
                <p>
                  {current.id === "photosynthesis"
                    ? "Discover how a little sunlight helps plants make their own food."
                    : "A clear explanation, meaningful examples, and a little practice."}
                </p>
                <div className="lesson-meta mb-5">
                  <span>
                    <Languages size={12} />
                    {current.language}
                  </span>
                  <span>
                    <Clock3 size={12} />
                    At your pace
                  </span>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/lesson/$id" params={{ id: current.id }}>
                    Continue learning
                    <ArrowRight />
                  </Link>
                </Button>
              </div>
              {current.source === "sample" ? (
                <SafeImage
                  src={PLANT_IMAGE}
                  className="continue-image"
                  alt="A green seedling catching sunlight on a desk"
                  fallback={
                    <div className="bg-secondary text-primary flex items-center justify-center">
                      <Leaf size={48} strokeWidth={1.3} />
                    </div>
                  }
                />
              ) : (
                <div className="bg-secondary text-primary flex items-center justify-center">
                  <BookOpen size={48} strokeWidth={1.3} />
                </div>
              )}
            </article>
          </section>
          <section>
            <div className="section-heading">
              <h2>A good place to start</h2>
            </div>
            <div className="quick-grid">
              <Link to="/transform" className="quick-card">
                <span className="icon-tile">
                  <WandSparkles />
                </span>
                <h3>
                  Make it simpler <ArrowUpRight size={12} className="inline ml-1" />
                </h3>
                <p>Turn a tricky paragraph into a clear explanation.</p>
              </Link>
              <Link to="/lesson/$id" params={{ id: "photosynthesis" }} className="quick-card">
                <span className="icon-tile sun">
                  <Headphones />
                </span>
                <h3>
                  Learn by listening <ArrowUpRight size={12} className="inline ml-1" />
                </h3>
                <p>Give your eyes a break. Let your lesson speak.</p>
              </Link>
              <Link to="/packs" className="quick-card">
                <span className="icon-tile leaf">
                  <Download />
                </span>
                <h3>
                  Take learning offline <ArrowUpRight size={12} className="inline ml-1" />
                </h3>
                <p>Keep your lessons close, even without Wi-Fi.</p>
              </Link>
            </div>
          </section>
          <section>
            <div className="section-heading">
              <h2>Your learning shelf</h2>
              <Button variant="link" size="sm" asChild>
                <Link to="/packs">
                  View all packs
                  <ArrowRight />
                </Link>
              </Button>
            </div>
            {!ready ? (
              <p className="info-note">Opening your learning shelf…</p>
            ) : lessons.length ? (
              lessons.slice(0, 2).map((l) => (
                <article key={l.id} className="item-card recent-card mb-3">
                  <SafeImage
                    className="recent-thumb"
                    src={PLANT_IMAGE}
                    alt=""
                    fallback={
                      <div className="recent-thumb bg-secondary text-primary flex items-center justify-center shrink-0">
                        <Leaf size={22} strokeWidth={1.5} />
                      </div>
                    }
                  />
                  <div>
                    <h3>{l.title}</h3>
                    <div className="lesson-meta">
                      <span>{l.subject}</span>
                      <span>
                        <Languages size={11} />
                        {l.language}
                      </span>
                      <span className="text-primary">
                        <Download size={11} />
                        Saved on device
                      </span>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" asChild title={`Open ${l.title}`}>
                    <Link to="/lesson/$id" params={{ id: l.id }} aria-label={`Open ${l.title}`}>
                      <ChevronRight />
                    </Link>
                  </Button>
                </article>
              ))
            ) : (
              <div className="empty-state">
                <BookOpen className="mx-auto text-primary" />
                <h2>Your shelf is ready for its first lesson.</h2>
                <Button asChild>
                  <Link to="/transform">
                    Transform a lesson
                    <ArrowRight />
                  </Link>
                </Button>
              </div>
            )}
          </section>
        </div>
        <aside className="overview-aside">
          <section className="sidebar-section">
            <h2>A little more you</h2>
            <p>Your learning preferences, just how you like them.</p>
            <div className="item-card">
              <div className="pref-list">
                <div className="pref-row">
                  <span className="pref-label">
                    <Languages />
                    Language
                  </span>
                  <span className="pref-value">
                    {settings.language === "Bilingual" ? "English + हिंदी" : settings.language}
                  </span>
                </div>
                <div className="pref-row">
                  <span className="pref-label">
                    <Type />
                    Text size
                  </span>
                  <span className="pref-value">
                    {settings.textSize === 16 ? "Comfortable" : `${settings.textSize}px`}
                  </span>
                </div>
                <div className="pref-row">
                  <span className="pref-label">
                    <AlignVerticalSpaceAround />
                    Line spacing
                  </span>
                  <span className="pref-value">{settings.spacing}</span>
                </div>
                <div className="pref-row">
                  <span className="pref-label">
                    <Volume2 />
                    Audio learning
                  </span>
                  <span className="pref-value">Browser voice</span>
                </div>
              </div>
              <Link to="/accessibility" className="pref-footer">
                Make yourself comfortable
                <ArrowRight size={13} />
              </Link>
            </div>
          </section>
          <section className="offline-promo">
            <WifiOff size={23} className="text-primary" />
            <h3>
              No internet?
              <br />
              No pause on learning.
            </h3>
            <p>
              A downloaded learning pack keeps your explanations, vocabulary, and quizzes together.
              Ready whenever you are.
            </p>
            <Link to="/packs">
              Explore offline learning
              <ArrowRight size={13} />
            </Link>
          </section>
          <section className="learning-path">
            <span className="section-kicker">FROM “WHAT?” TO “GOT IT.”</span>
            {[
              { title: "Bring your lesson", sub: "Paste a paragraph or upload a PDF." },
              { title: "Make it your own", sub: "Choose your language and learning level." },
              { title: "Learn, practice, keep", sub: "Understand it. Try it. Take it with you." },
            ].map((s, i) => (
              <div className="path-step" key={s.title}>
                <span className="step-number">{i + 1}</span>
                <div>
                  <strong>{s.title}</strong>
                  <p>{s.sub}</p>
                </div>
              </div>
            ))}
          </section>
        </aside>
      </div>
    </Shell>
  );
}
