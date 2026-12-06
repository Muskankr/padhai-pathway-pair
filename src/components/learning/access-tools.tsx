import { Minus, Plus, Contrast, ALargeSmall, Settings2 } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useLearning } from "./provider";
export function AccessTools() {
  const { settings, updateSettings } = useLearning();
  return (
    <div className="toolbar" aria-label="Reading accessibility controls">
      <Button
        variant="ghost"
        size="icon"
        aria-label="Decrease text size"
        title="Decrease text size"
        disabled={settings.textSize <= 14}
        onClick={() => updateSettings({ textSize: settings.textSize - 2 })}
      >
        <Minus />
      </Button>
      <span className="text-xs text-muted-foreground" aria-live="polite">
        {settings.textSize}px
      </span>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Increase text size"
        title="Increase text size"
        disabled={settings.textSize >= 24}
        onClick={() => updateSettings({ textSize: settings.textSize + 2 })}
      >
        <Plus />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        aria-label="High contrast"
        title="High contrast"
        aria-pressed={settings.contrast}
        onClick={() => updateSettings({ contrast: !settings.contrast })}
      >
        <Contrast />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Dyslexia-friendly font"
        title="Dyslexia-friendly font"
        aria-pressed={settings.dyslexia}
        onClick={() => updateSettings({ dyslexia: !settings.dyslexia })}
      >
        <ALargeSmall />
      </Button>
      <Button variant="ghost" size="icon" asChild title="All accessibility settings">
        <Link to="/accessibility" aria-label="All accessibility settings">
          <Settings2 />
        </Link>
      </Button>
    </div>
  );
}
