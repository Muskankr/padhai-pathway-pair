import { useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import {
  FileText,
  Upload,
  Sparkles,
  ArrowRight,
  Leaf,
  Info,
  LoaderCircle,
  RotateCcw,
  WandSparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Shell } from "@/components/learning/shell";
import { LessonView } from "@/components/learning/lesson-view";
import { useLearning } from "@/components/learning/provider";
import {
  applyOptions,
  contentSchema,
  defaultOptions,
  type Lesson,
  type LessonOptions,
} from "@/lib/lesson";
import { sampleLesson } from "@/lib/sample";
import { adaptSample } from "@/lib/sample-adaptation";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/transform")({
  head: () =>
    pageHead(
      "Transform your lesson",
      "Paste text or upload a PDF to create a simpler bilingual lesson, vocabulary, quiz and offline learning pack.",
    ),
  component: Transform,
});
const eventSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("progress"), message: z.string() }),
  z.object({ type: z.literal("error"), message: z.string() }),
  z.object({ type: z.literal("result"), lesson: contentSchema }),
]);
function Transform() {
  const { settings, online } = useLearning();
  const [method, setMethod] = useState("Paste text");
  const [text, setText] = useState("");
  const [options, setOptions] = useState<LessonOptions>({
    ...defaultOptions,
    language: settings.language,
  });
  const [busy, setBusy] = useState(false);
  const [extracting, setExtracting] = useState(false);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState("");
  const [filename, setFilename] = useState("");
  const [result, setResult] = useState<Lesson | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  function update<K extends keyof LessonOptions>(key: K, value: LessonOptions[K]) {
    setOptions((o) => ({ ...o, [key]: value }));
  }
  function sample() {
    setText(sampleLesson.original);
    setError("");
    setMethod("Sample lesson");
  }
  async function extract(file: File) {
    setError("");
    if (file.size > 15 * 1024 * 1024) {
      setError("Please choose a PDF smaller than 15 MB.");
      return;
    }
    setExtracting(true);
    try {
      const pdfjs = await import("pdfjs-dist");
      const worker = await import("pdfjs-dist/build/pdf.worker.min.mjs?url");
      pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
      const task = pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) });
      const doc = await task.promise;
      let extracted = "";
      for (let i = 1; i <= doc.numPages && extracted.length < 16001; i++) {
        const page = await doc.getPage(i);
        const content = await page.getTextContent();
        extracted +=
          content.items.flatMap((item) => ("str" in item ? [item.str] : [])).join(" ") + "\n";
      }
      await task.destroy();
      if (extracted.trim().length < 40)
        throw new Error(
          "This PDF appears to be scanned or has no readable text. Paste the lesson text instead; image recognition is not supported.",
        );
      setText(extracted.slice(0, 16000));
      setFilename(file.name);
      if (extracted.length > 16000)
        setError(
          "Only the first 16,000 characters were extracted. Review the text before adapting.",
        );
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "This PDF could not be read. Try pasting the lesson text.",
      );
    } finally {
      setExtracting(false);
    }
  }
  async function transform() {
    setError("");
    if (text.trim().length < 40) {
      setError("Add at least 40 characters so there is enough context for a meaningful lesson.");
      return;
    }
    if (method === "Sample lesson" && text === sampleLesson.original) {
      const l = adaptSample(
        {
          ...sampleLesson,
          id: `sample-${crypto.randomUUID()}`,
          createdAt: new Date().toISOString(),
        },
        options,
      );
      setResult(l);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (!online) {
      setError(
        "AI adaptation needs internet. You can use the prepared sample or open a saved lesson offline.",
      );
      return;
    }
    setBusy(true);
    setProgress("Reading your lesson…");
    try {
      const response = await fetch("/api/public/transform", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, options }),
      });
      if (!response.ok || !response.body) {
        throw new Error(
          "AI adaptation could not start. Your text is preserved. Try the sample lesson.",
        );
      }
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let final: Lesson | null = null;
      const consume = (line: string) => {
        if (!line.trim()) return;
        const event = eventSchema.parse(JSON.parse(line));
        if (event.type === "progress") setProgress(event.message);
        if (event.type === "error") throw new Error(event.message);
        if (event.type === "result")
          final = {
            ...event.lesson,
            id: crypto.randomUUID(),
            original: text,
            language: options.language,
            level: options.level,
            source: "ai",
            createdAt: new Date().toISOString(),
          };
      };
      while (true) {
        const { done, value } = await reader.read();
        if (done) {
          buffer += decoder.decode();
          break;
        }
        buffer += decoder.decode(value, { stream: true });
        let index;
        while ((index = buffer.indexOf("\n")) >= 0) {
          consume(buffer.slice(0, index));
          buffer = buffer.slice(index + 1);
        }
      }
      if (buffer) consume(buffer);
      if (!final) throw new Error("The lesson was not completed. Your text is preserved.");
      setResult(final);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Could not transform this lesson. Your text is preserved.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <Shell title="Transform Lesson">
      {result ? (
        <>
          <Button variant="ghost" className="mb-6" onClick={() => setResult(null)}>
            <RotateCcw />
            Transform another lesson
          </Button>
          <LessonView lesson={result} />
        </>
      ) : (
        <>
          <div className="page-heading">
            <div>
              <span className="section-kicker">BRING A LESSON. FIND YOUR CLARITY.</span>
              <h1 className="page-title mt-3">A simpler path to understanding.</h1>
              <p className="page-description">
                Start with your material. We’ll help it speak your language.
              </p>
            </div>
            <span className="subject-label">
              <WandSparkles size={13} />
              Your lesson, reimagined
            </span>
          </div>
          <div className="form-grid">
            <section className="form-panel">
              <h2>What are we learning today?</h2>
              <div className="segmented" role="tablist" aria-label="Lesson input method">
                {[
                  { name: "Paste text", icon: FileText },
                  { name: "Upload PDF", icon: Upload },
                  { name: "Sample lesson", icon: Leaf },
                ].map((m) => (
                  <Button
                    key={m.name}
                    role="tab"
                    variant="ghost"
                    size="sm"
                    aria-selected={method === m.name}
                    disabled={busy}
                    onClick={() => {
                      setMethod(m.name);
                      setError("");
                      if (m.name === "Sample lesson") sample();
                    }}
                  >
                    <m.icon />
                    {m.name}
                  </Button>
                ))}
              </div>
              {method === "Upload PDF" && (
                <>
                  <input
                    className="sr-only"
                    type="file"
                    accept="application/pdf,.pdf"
                    ref={fileRef}
                    aria-label="Upload educational PDF"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) void extract(file);
                    }}
                  />
                  <div className="upload-zone">
                    <Upload className="text-primary" size={32} />
                    <strong>
                      {extracting ? "Reading your PDF…" : filename || "A lesson hiding in a PDF?"}
                    </strong>
                    <p className="field-help">
                      Text-based PDFs · up to 15 MB
                      <br />
                      Scanned images are not supported.
                    </p>
                    <Button
                      variant="outline"
                      disabled={extracting || busy}
                      onClick={() => fileRef.current?.click()}
                    >
                      {extracting ? <LoaderCircle className="animate-spin" /> : <Upload />}Choose
                      PDF
                    </Button>
                  </div>
                </>
              )}
              {method === "Sample lesson" && (
                <div className="info-note">
                  <Leaf />
                  <span>
                    <strong>Understanding Photosynthesis</strong>
                    <br />A prepared demonstration, not a live AI result. Explore the full journey
                    without using AI credits.
                  </span>
                </div>
              )}
              <label className="form-label" htmlFor="lesson-text">
                {method === "Upload PDF"
                  ? "Extracted text · review before adapting"
                  : "Your original lesson"}
              </label>
              <textarea
                id="lesson-text"
                className="field"
                value={text}
                maxLength={16000}
                disabled={busy || extracting}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste a paragraph from your textbook, class notes, or any topic you want to understand…"
              />
              <div className="flex justify-between mt-2">
                <span className="field-help">
                  Keep the important details. We’ll keep the meaning.
                </span>
                <span className="field-help">{text.length.toLocaleString()} / 16,000</span>
              </div>
              {error && (
                <p className="error-note" role="alert">
                  {error}
                </p>
              )}
              <div className="info-note">
                <Info />
                <span>
                  {method === "Sample lesson"
                    ? "Sample mode works without internet. Editing the source text switches to live AI adaptation."
                    : "AI adaptation needs internet. Your text is sent for processing; saved packs stay on your device."}
                </span>
              </div>
            </section>
            <aside>
              <div className="form-panel">
                <h2>Make it feel like you</h2>
                <label htmlFor="lesson-language" className="form-label">
                  Learning language
                </label>
                <select
                  id="lesson-language"
                  className="field"
                  value={options.language}
                  disabled={busy}
                  onChange={(e) =>
                    update(
                      "language",
                      z.enum(["English", "Hindi", "Bilingual"]).parse(e.target.value),
                    )
                  }
                >
                  <option>English</option>
                  <option>Hindi</option>
                  <option value="Bilingual">Bilingual · English + हिंदी</option>
                </select>
                <label htmlFor="lesson-level" className="form-label">
                  Explanation level
                </label>
                <select
                  id="lesson-level"
                  className="field"
                  value={options.level}
                  disabled={busy}
                  onChange={(e) =>
                    update(
                      "level",
                      z.enum(["Simple", "Beginner-friendly", "Standard"]).parse(e.target.value),
                    )
                  }
                >
                  <option>Simple</option>
                  <option>Beginner-friendly</option>
                  <option>Standard</option>
                </select>
                <p className="field-help">
                  {options.level === "Simple"
                    ? "Short sentences. Familiar words. Big ideas."
                    : options.level === "Beginner-friendly"
                      ? "A little extra context, step by step."
                      : "Clear explanations with subject terminology."}
                </p>
                <p className="form-label mt-6">A little extra understanding</p>
                {[
                  { key: "vocabulary" as const, label: "Explain difficult words" },
                  { key: "examples" as const, label: "Real-life examples" },
                  { key: "concepts" as const, label: "Concept summary" },
                  { key: "quiz" as const, label: "Comprehension quiz" },
                ].map((c) => (
                  <label key={c.key} className="check-row">
                    <input
                      type="checkbox"
                      checked={options[c.key]}
                      disabled={busy}
                      onChange={(e) => update(c.key, e.target.checked)}
                    />
                    {c.label}
                  </label>
                ))}
                <Button
                  className="w-full mt-4"
                  size="lg"
                  disabled={busy || extracting || !text.trim()}
                  onClick={() => void transform()}
                >
                  {busy ? <LoaderCircle className="animate-spin" /> : <Sparkles />}
                  {busy
                    ? "Adapting your lesson…"
                    : method === "Sample lesson"
                      ? "Explore sample lesson"
                      : "Transform my lesson"}
                  {!busy && <ArrowRight />}
                </Button>
                {busy && (
                  <p className="field-help" role="status">
                    {progress} This may take a moment.
                  </p>
                )}
              </div>
              <div className="learning-path">
                <span className="section-kicker">A CLEARER LEARNING JOURNEY</span>
                {[
                  "Upload your lesson",
                  "Adapt to your language",
                  "Understand the concepts",
                  "Practice what you learned",
                  "Download and keep",
                ].map((s, i) => (
                  <div className="path-step" key={s}>
                    <span className="step-number">{i + 1}</span>
                    <strong>{s}</strong>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </>
      )}
    </Shell>
  );
}
