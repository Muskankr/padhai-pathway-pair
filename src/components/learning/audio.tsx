import { useEffect, useState } from "react";
import { Play, Pause, Square, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Lesson } from "@/lib/lesson";
export function AudioPlayer({ lesson }: { lesson: Lesson }) {
  const [supported, setSupported] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [language, setLanguage] = useState(lesson.language === "Hindi" ? "hi-IN" : "en-IN");
  const [state, setState] = useState<"idle" | "playing" | "paused">("idle");
  const [error, setError] = useState("");
  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    setSupported(true);
    const update = () => setVoices(window.speechSynthesis.getVoices());
    update();
    window.speechSynthesis.addEventListener("voiceschanged", update);
    return () => {
      window.speechSynthesis.cancel();
      window.speechSynthesis.removeEventListener("voiceschanged", update);
    };
  }, []);
  function stop() {
    window.speechSynthesis.cancel();
    setState("idle");
  }
  function play() {
    setError("");
    if (state === "paused") {
      window.speechSynthesis.resume();
      setState("playing");
      return;
    }
    const text = language === "hi-IN" ? lesson.hindi : lesson.english;
    const available = voices.filter((v) => v.lang.startsWith(language.slice(0, 2)));
    if (!available.length) {
      setError(
        `No ${language === "hi-IN" ? "Hindi" : "English"} voice is installed in this browser.`,
      );
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = language;
    u.voice = available.find((v) => v.lang === language) ?? available[0] ?? null;
    u.rate = 0.9;
    u.onend = () => setState("idle");
    u.onerror = () => {
      setState("idle");
      setError("Audio could not play. Check your browser’s installed voices.");
    };
    window.speechSynthesis.speak(u);
    setState("playing");
  }
  return (
    <>
      <div className="audio-bar">
        <Volume2 size={18} className="text-primary" />
        <strong className="text-xs mr-2">Listen to your lesson</strong>
        <select
          aria-label="Audio language"
          value={language}
          onChange={(e) => {
            stop();
            setError("");
            setLanguage(e.target.value);
          }}
        >
          {lesson.language !== "Hindi" && <option value="en-IN">English</option>}
          {lesson.language !== "English" && <option value="hi-IN">हिंदी</option>}
        </select>
        <Button
          size="icon"
          variant="default"
          disabled={!supported}
          aria-label={state === "paused" ? "Resume audio" : "Play audio"}
          title={state === "paused" ? "Resume audio" : "Play audio"}
          onClick={play}
        >
          <Play />
        </Button>
        <Button
          size="icon"
          variant="outline"
          disabled={!supported || state !== "playing"}
          aria-label="Pause audio"
          title="Pause audio"
          onClick={() => {
            window.speechSynthesis.pause();
            setState("paused");
          }}
        >
          <Pause />
        </Button>
        <Button
          size="icon"
          variant="outline"
          disabled={!supported || state === "idle"}
          aria-label="Stop audio"
          title="Stop audio"
          onClick={stop}
        >
          <Square />
        </Button>
        <span role="status">
          {supported
            ? state === "idle"
              ? "Browser voice · 0.9×"
              : state === "paused"
                ? "Paused"
                : "Reading aloud…"
            : "Audio is not supported in this browser."}
        </span>
      </div>
      {error && (
        <p className="error-note" role="alert">
          {error}
        </p>
      )}
    </>
  );
}
