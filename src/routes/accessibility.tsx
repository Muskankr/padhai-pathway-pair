import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { Minus, Plus, RotateCcw, Check, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Shell } from "@/components/learning/shell";
import { initialSettings, useLearning } from "@/components/learning/provider";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/accessibility")({
  head: () =>
    pageHead(
      "Accessibility Settings",
      "Choose larger text, high contrast, dyslexia-friendly typography, comfortable line spacing and reduced motion.",
    ),
  component: Accessibility,
});
function Accessibility() {
  const { settings, updateSettings } = useLearning();
  return (
    <Shell title="Accessibility Settings">
      <div className="page-heading">
        <div>
          <span className="section-kicker">COMFORT IS PART OF LEARNING</span>
          <h1 className="page-title mt-3">Make yourself comfortable.</h1>
          <p className="page-description">
            Your preferences are saved in this browser. Change them whenever you like.
          </p>
        </div>
        <Button variant="outline" onClick={() => updateSettings(initialSettings)}>
          <RotateCcw />
          Reset preferences
        </Button>
      </div>
      <div className="settings-list">
        <section className="setting-row">
          <div>
            <h2>Learning language</h2>
            <p>Your default choice when adapting a new lesson.</p>
          </div>
          <select
            className="field"
            aria-label="Preferred learning language"
            value={settings.language}
            onChange={(e) =>
              updateSettings({
                language: z.enum(["English", "Hindi", "Bilingual"]).parse(e.target.value),
              })
            }
          >
            <option>English</option>
            <option>Hindi</option>
            <option>Bilingual</option>
          </select>
        </section>
        <section className="setting-row">
          <div>
            <h2>Text size</h2>
            <p>A little more space for your eyes. Applies to lesson content.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              size="icon"
              variant="outline"
              disabled={settings.textSize <= 14}
              aria-label="Decrease text size"
              onClick={() => updateSettings({ textSize: settings.textSize - 2 })}
            >
              <Minus />
            </Button>
            <span aria-live="polite">{settings.textSize}px</span>
            <Button
              size="icon"
              variant="outline"
              disabled={settings.textSize >= 24}
              aria-label="Increase text size"
              onClick={() => updateSettings({ textSize: settings.textSize + 2 })}
            >
              <Plus />
            </Button>
          </div>
        </section>
        {[
          {
            key: "contrast" as const,
            title: "High contrast",
            description: "Stronger text and borders for clearer reading.",
          },
          {
            key: "dyslexia" as const,
            title: "Dyslexia-friendly font",
            description: "Use OpenDyslexic letter shapes. Comfort varies from learner to learner.",
          },
          {
            key: "reducedMotion" as const,
            title: "Reduced motion",
            description: "Keep the experience still, with fewer transitions.",
          },
        ].map((s) => (
          <section className="setting-row" key={s.key}>
            <div>
              <h2 id={`${s.key}-label`}>{s.title}</h2>
              <p>{s.description}</p>
            </div>
            <Button
              variant={settings[s.key] ? "default" : "outline"}
              size="icon"
              role="switch"
              aria-checked={settings[s.key]}
              aria-labelledby={`${s.key}-label`}
              onClick={() => updateSettings({ [s.key]: !settings[s.key] })}
            >
              {settings[s.key] ? (
                <Check />
              ) : (
                <span className="w-3 h-3 rounded-full border border-muted-foreground" />
              )}
            </Button>
          </section>
        ))}
        <section className="setting-row">
          <div>
            <h2>Line spacing</h2>
            <p>Give each line a little room to breathe.</p>
          </div>
          <select
            className="field"
            aria-label="Line spacing"
            value={settings.spacing}
            onChange={(e) =>
              updateSettings({ spacing: z.enum(["Comfortable", "Extra"]).parse(e.target.value) })
            }
          >
            <option>Comfortable</option>
            <option>Extra</option>
          </select>
        </section>
        <section className="prose-section">
          <span className="section-kicker">A LITTLE PREVIEW</span>
          <h2>Plants make their own food.</h2>
          <p className="reading">
            Sunlight gives plants energy. They use water and carbon dioxide to make glucose, a
            simple sugar. This process is called photosynthesis.
          </p>
          <p lang="hi" className="reading">
            पौधे सूर्य के प्रकाश से अपना भोजन बनाते हैं। इस प्रक्रिया को प्रकाश संश्लेषण कहते हैं।
          </p>
        </section>
        <div className="info-note">
          <SlidersHorizontal />
          <span>
            We aim for keyboard access, clear focus and readable content. This is not a clinically
            certified accessibility tool. Audio depends on the voices installed in your browser.
          </span>
        </div>
      </div>
    </Shell>
  );
}
