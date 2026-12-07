import { useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Search,
  ArrowRight,
  Download,
  Trash2,
  FolderOpen,
  Plus,
  Languages,
  Upload,
  Leaf,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Shell } from "@/components/learning/shell";
import { useLearning } from "@/components/learning/provider";
import { filterLessons } from "@/lib/lesson";
import { savedSchema } from "@/lib/lesson-store";
import { downloadLesson } from "@/lib/lesson-export";
import { pageHead } from "@/lib/page-head";
import { SafeImage, PLANT_IMAGE } from "@/components/learning/safe-image";
export const Route = createFileRoute("/packs")({
  head: () =>
    pageHead(
      "My Learning Packs",
      "Your locally saved lessons and downloadable offline learning packs, with bilingual explanations and quizzes.",
    ),
  component: Packs,
});
function Packs() {
  const { lessons, ready, remove, save } = useLearning();
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("All languages");
  const [deleting, setDeleting] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const filtered = filterLessons(lessons, query, language);
  async function openPack(file: File) {
    try {
      if (file.size > 5000000) throw new Error("This pack is too large.");
      const text = await file.text();
      const doc = new DOMParser().parseFromString(text, "text/html");
      const data = doc.getElementById("padhai-pack")?.textContent;
      if (!data) throw new Error("Choose an HTML learning pack exported from PadhaiPath.");
      const lesson = savedSchema.parse(JSON.parse(data));
      await save(lesson);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "This pack could not be opened.");
    }
  }
  return (
    <Shell title="My Learning Packs">
      <div className="page-heading">
        <div>
          <span className="section-kicker">KEEP YOUR CURIOSITY CLOSE</span>
          <h1 className="page-title mt-3">Your learning shelf.</h1>
          <p className="page-description">
            A little library, ready whenever you are. Saved on this device.
          </p>
        </div>
        <Button asChild>
          <Link to="/transform">
            <Plus />
            New learning pack
          </Link>
        </Button>
      </div>
      <div className="info-note">
        <Download />
        <span>
          <strong>Learning that goes with you.</strong> Download a complete HTML pack to open
          without internet. In-app offline reopening works after publishing and visiting the pages
          once; it is disabled in the editor preview.
        </span>
      </div>
      <div className="flex flex-wrap justify-between gap-4 mt-6">
        <div className="flex gap-3 flex-wrap">
          <label className="relative">
            <span className="sr-only">Search saved lessons</span>
            <Search size={16} className="absolute left-3 top-3 text-muted-foreground" />
            <input
              className="field pl-10"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find a learning pack…"
            />
          </label>
          <select
            aria-label="Filter by language"
            className="field w-auto"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            {["All languages", "English", "Hindi", "Bilingual"].map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </div>
        <input
          type="file"
          accept=".html,text/html"
          ref={fileRef}
          className="sr-only"
          aria-label="Open a downloaded learning pack"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void openPack(file);
            e.target.value = "";
          }}
        />
        <Button variant="outline" onClick={() => fileRef.current?.click()}>
          <Upload />
          Open downloaded pack
        </Button>
      </div>
      {!ready ? (
        <p className="info-note" role="status">
          Opening your learning shelf…
        </p>
      ) : filtered.length ? (
        <div className="library-grid">
          {filtered.map((l) => (
            <article key={l.id} className="item-card library-card">
              {l.id === "photosynthesis" || l.source === "sample" ? (
                <SafeImage
                  src={PLANT_IMAGE}
                  alt="A green plant in sunlight"
                  fallback={
                    <div className="h-[170px] bg-secondary flex items-center justify-center">
                      <Leaf size={48} className="text-primary" />
                    </div>
                  }
                />
              ) : (
                <div className="h-[170px] bg-secondary flex items-center justify-center">
                  <FolderOpen size={48} className="text-primary" />
                </div>
              )}
              <div className="library-card-body">
                <span className="subject-label">
                  <Leaf size={12} />
                  {l.subject}
                </span>
                <h2>{l.title}</h2>
                <div className="lesson-meta">
                  <span>
                    <Languages size={12} />
                    {l.language}
                  </span>
                  <span>{l.source === "sample" ? "Prepared sample" : "AI-adapted"}</span>
                </div>
                <div className="flex items-center gap-2 text-primary text-[11px] mt-4 mb-5">
                  <Download size={13} />
                  Saved locally · offline content ready
                </div>
                <div className="flex justify-between gap-3">
                  <Button variant="outline" asChild>
                    <Link to="/lesson/$id" params={{ id: l.id }}>
                      Open lesson
                      <ArrowRight />
                    </Link>
                  </Button>
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      title="Download HTML pack"
                      aria-label={`Download ${l.title}`}
                      onClick={() => downloadLesson(l)}
                    >
                      <Download />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      title="Delete lesson"
                      aria-label={`Delete ${l.title}`}
                      onClick={() => setDeleting(l.id)}
                    >
                      <Trash2 />
                    </Button>
                  </div>
                </div>
                {deleting === l.id && (
                  <div className="mt-4 border-t pt-4">
                    <p className="text-xs mb-3">
                      Remove this lesson from this device? Downloaded files won’t be deleted.
                    </p>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={async () => {
                          await remove(l.id);
                          setDeleting(null);
                        }}
                      >
                        Delete lesson
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => setDeleting(null)}>
                        Keep it
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <FolderOpen size={36} className="mx-auto text-primary" />
          <h2>
            {lessons.length ? "No matching learning packs." : "Your first lesson belongs here."}
          </h2>
          <p>
            {lessons.length
              ? "Try another search or language."
              : "Transform a lesson and save it, or open a downloaded PadhaiPath pack."}
          </p>
          {lessons.length ? (
            <Button
              variant="outline"
              onClick={() => {
                setQuery("");
                setLanguage("All languages");
              }}
            >
              Clear filters
            </Button>
          ) : (
            <Button asChild>
              <Link to="/transform">
                Transform a lesson
                <ArrowRight />
              </Link>
            </Button>
          )}
        </div>
      )}
    </Shell>
  );
}
