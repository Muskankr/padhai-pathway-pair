import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { z } from "zod";
import { toast } from "sonner";
import type { Lesson, Language } from "@/lib/lesson";
import { sampleLesson } from "@/lib/sample";
import { readLessons, saveLesson, removeLesson } from "@/lib/lesson-store";
import { registerOfflineSupport } from "@/lib/pwa";
const settingsSchema = z.object({
  textSize: z.number().min(14).max(24),
  contrast: z.boolean(),
  dyslexia: z.boolean(),
  spacing: z.enum(["Comfortable", "Extra"]),
  reducedMotion: z.boolean(),
  language: z.enum(["English", "Hindi", "Bilingual"]),
});
export type Settings = z.infer<typeof settingsSchema>;
export const initialSettings: Settings = {
  textSize: 16,
  contrast: false,
  dyslexia: false,
  spacing: "Comfortable",
  reducedMotion: false,
  language: "Bilingual",
};
interface AppState {
  lessons: Lesson[];
  ready: boolean;
  online: boolean;
  storageError: string;
  settings: Settings;
  updateSettings: (value: Partial<Settings>) => void;
  save: (lesson: Lesson) => Promise<boolean>;
  remove: (id: string) => Promise<void>;
}
const AppContext = createContext<AppState | null>(null);
export function LearningProvider({ children }: { children: ReactNode }) {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [ready, setReady] = useState(false);
  const [online, setOnline] = useState(true);
  const [settings, setSettings] = useState(initialSettings);
  const [storageError, setStorageError] = useState("");
  useEffect(() => {
    setOnline(navigator.onLine);
    const on = () => setOnline(true),
      off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    try {
      const raw = localStorage.getItem("padhai-preferences");
      if (raw) {
        const p = settingsSchema.safeParse(JSON.parse(raw));
        if (p.success) setSettings(p.data);
      }
    } catch {
      /* Defaults remain available in private browsing. */
    }
    void (async () => {
      try {
        if (!localStorage.getItem("padhai-seeded")) {
          await saveLesson(sampleLesson);
          localStorage.setItem("padhai-seeded", "yes");
        }
        setLessons(await readLessons());
      } catch {
        setStorageError(
          "This browser cannot save lessons. You can still download a complete HTML pack.",
        );
        setLessons([sampleLesson]);
      } finally {
        setReady(true);
      }
    })();
    void registerOfflineSupport().catch(() => {});
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("high-contrast", settings.contrast);
    root.classList.toggle("dyslexic", settings.dyslexia);
    root.classList.toggle("reduced-motion", settings.reducedMotion);
    root.style.setProperty("--reading-size", `${settings.textSize}px`);
    root.style.setProperty("--reading-leading", settings.spacing === "Extra" ? "2.2" : "1.8");
  }, [settings]);
  function updateSettings(value: Partial<Settings>) {
    setSettings((s) => {
      const next = { ...s, ...value };
      try {
        localStorage.setItem("padhai-preferences", JSON.stringify(next));
      } catch {
        toast.error("Preferences could not be saved in this browser.");
      }
      return next;
    });
  }
  async function save(lesson: Lesson) {
    try {
      await saveLesson(lesson);
      setLessons(await readLessons());
      toast.success("Lesson saved on this device");
      return true;
    } catch {
      toast.error("Could not save. Download the HTML pack instead.");
      return false;
    }
  }
  async function remove(id: string) {
    try {
      await removeLesson(id);
      setLessons(await readLessons());
      toast.success("Lesson removed from this device");
    } catch {
      toast.error("Could not delete the lesson.");
    }
  }
  return (
    <AppContext.Provider
      value={{ lessons, ready, online, storageError, settings, updateSettings, save, remove }}
    >
      {children}
    </AppContext.Provider>
  );
}
export function useLearning() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("LearningProvider is required");
  return ctx;
}
