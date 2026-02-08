import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CodeBlock } from "@/components/shared/CodeBlock";
import { LogPanel } from "@/components/shared/LogPanel";
import ThemeManager, { presetThemes } from "./themeManager";
import type { Theme } from "./themeManager";

const COMPONENT_NAMES = ["Header", "Sidebar", "Content"] as const;

const singletonCode = `class ThemeManager {
  static instance = null;

  constructor() {
    this.theme = { name: "Light", primary: "#3b82f6" };
    this.listeners = new Set();
  }

  static getInstance() {
    if (!ThemeManager.instance) {
      ThemeManager.instance = new ThemeManager();
    }
    return ThemeManager.instance;
  }

  getTheme() { return { ...this.theme }; }

  setTheme(theme) {
    this.theme = theme;
    this.listeners.forEach(l => l());
  }
}

// Every component gets the SAME instance:
const mgr1 = ThemeManager.getInstance(); // creates instance
const mgr2 = ThemeManager.getInstance(); // reuses instance
console.log(mgr1 === mgr2); // true`;

interface ComponentCardProps {
  name: string;
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  isSingleton: boolean;
}

function ComponentCard({
  name,
  theme,
  onThemeChange,
  isSingleton,
}: ComponentCardProps) {
  return (
    <Card className="relative overflow-hidden">
      <div
        className="absolute inset-x-0 top-0 h-1"
        style={{ backgroundColor: theme.primary }}
      />
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between text-sm">
          <span>{name} Component</span>
          <Badge variant="outline" className="text-xs font-normal">
            {isSingleton ? "Singleton" : "Own Instance"}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-3">
          <div
            className="h-10 w-10 rounded-lg border shadow-sm shrink-0"
            style={{ backgroundColor: theme.primary }}
          />
          <div className="min-w-0">
            <p className="text-sm font-medium truncate">
              Theme: {theme.name}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {theme.primary}
            </p>
          </div>
        </div>

        <div
          className="rounded-lg p-3 border text-xs space-y-1"
          style={{
            backgroundColor: theme.background,
            color: theme.text,
            borderColor: theme.primary + "33",
          }}
        >
          <p style={{ fontWeight: 600 }}>Preview</p>
          <p>This is how the {name.toLowerCase()} looks with the current theme.</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {presetThemes.map((preset) => (
            <Button
              key={preset.name}
              variant={theme.name === preset.name ? "default" : "outline"}
              size="sm"
              className="h-7 text-xs px-2.5"
              onClick={() => onThemeChange(preset)}
            >
              <span
                className="h-2.5 w-2.5 rounded-full border mr-1 shrink-0"
                style={{ backgroundColor: preset.primary }}
              />
              {preset.name}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export function SingletonDemo() {
  const [isSingleton, setIsSingleton] = useState(true);
  const [showCode, setShowCode] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  // Singleton mode state
  const [manager] = useState(() => ThemeManager.getInstance());
  const [singletonTheme, setSingletonTheme] = useState<Theme>(
    () => manager.getTheme()
  );
  const [stats, setStats] = useState(() => ThemeManager.getStats());

  // Non-singleton mode state - each component has its own theme
  const [independentThemes, setIndependentThemes] = useState<Theme[]>(() =>
    COMPONENT_NAMES.map(() => ({ ...presetThemes[0] }))
  );

  const addLog = useCallback((message: string) => {
    const time = new Date().toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    setLogs((prev) => [...prev, `[${time}] ${message}`]);
  }, []);

  // Subscribe to singleton changes
  useEffect(() => {
    const unsubscribe = manager.subscribe(() => {
      setSingletonTheme(manager.getTheme());
      setStats(ThemeManager.getStats());
    });
    return unsubscribe;
  }, [manager]);

  const handleSingletonThemeChange = useCallback(
    (componentName: string, theme: Theme) => {
      const manager = ThemeManager.getInstance();
      manager.setTheme(theme);
      setStats(ThemeManager.getStats());
      addLog(
        `${componentName} changed theme to "${theme.name}" -- all components updated (same instance)`
      );
    },
    [addLog]
  );

  const handleIndependentThemeChange = useCallback(
    (index: number, componentName: string, theme: Theme) => {
      setIndependentThemes((prev) => {
        const next = [...prev];
        next[index] = { ...theme };
        return next;
      });
      addLog(
        `${componentName} changed theme to "${theme.name}" -- only this component updated (separate instance)`
      );
    },
    [addLog]
  );

  const handleModeToggle = useCallback(() => {
    setIsSingleton((prev) => {
      const next = !prev;
      addLog(
        next
          ? "Switched to Singleton mode -- all components share one ThemeManager"
          : "Switched to Independent mode -- each component has its own theme object"
      );
      return next;
    });
  }, [addLog]);

  const handleReset = useCallback(() => {
    ThemeManager.reset();
    // Re-initialize singleton
    const manager = ThemeManager.getInstance();
    setSingletonTheme(manager.getTheme());
    setStats(ThemeManager.getStats());
    setIndependentThemes(COMPONENT_NAMES.map(() => ({ ...presetThemes[0] })));
    setLogs([]);
    addLog("Reset -- ThemeManager destroyed and re-created");
  }, [addLog]);

  return (
    <div className="space-y-6">
      {/* Stats and Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 rounded-lg border bg-muted/50 px-4 py-2 text-sm">
          <span className="text-muted-foreground">getInstance() called:</span>
          <Badge variant="secondary" className="font-mono">
            {stats.callCount}
          </Badge>
          <span className="text-muted-foreground mx-1">|</span>
          <span className="text-muted-foreground">Instances created:</span>
          <Badge
            variant={stats.instanceCount <= 1 ? "default" : "destructive"}
            className="font-mono"
          >
            {stats.instanceCount}
          </Badge>
        </div>
        <div className="flex gap-2 ml-auto">
          <Button variant="outline" size="sm" onClick={handleModeToggle}>
            {isSingleton ? "What if NOT a Singleton?" : "Back to Singleton"}
          </Button>
          <Button variant="outline" size="sm" onClick={() => setShowCode((s) => !s)}>
            {showCode ? "Hide Code" : "Show Code"}
          </Button>
          <Button variant="outline" size="sm" onClick={handleReset}>
            Reset
          </Button>
        </div>
      </div>

      {/* Mode Indicator */}
      <div
        className={`rounded-lg border px-4 py-3 text-sm ${
          isSingleton
            ? "border-green-500/30 bg-green-50 text-green-800 dark:bg-green-950/30 dark:text-green-300"
            : "border-orange-500/30 bg-orange-50 text-orange-800 dark:bg-orange-950/30 dark:text-orange-300"
        }`}
      >
        {isSingleton ? (
          <>
            <strong>Singleton Mode:</strong> All three components call{" "}
            <code className="px-1 py-0.5 rounded bg-green-200/50 dark:bg-green-800/30 text-xs font-mono">
              ThemeManager.getInstance()
            </code>{" "}
            and get the <em>same</em> instance. Changing the theme in one updates all.
          </>
        ) : (
          <>
            <strong>Independent Mode:</strong> Each component has its <em>own</em>{" "}
            theme object (no singleton). Changing one does <em>not</em> affect the
            others. Notice how they get out of sync!
          </>
        )}
      </div>

      {/* Component Cards Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {COMPONENT_NAMES.map((name, index) => (
          <ComponentCard
            key={name}
            name={name}
            isSingleton={isSingleton}
            theme={isSingleton ? singletonTheme : independentThemes[index]}
            onThemeChange={(theme) =>
              isSingleton
                ? handleSingletonThemeChange(name, theme)
                : handleIndependentThemeChange(index, name, theme)
            }
          />
        ))}
      </div>

      {/* Code Block */}
      {showCode && (
        <CodeBlock code={singletonCode} title="themeManager.js — Singleton Pattern" language="javascript" />
      )}

      {/* Log Panel */}
      <LogPanel logs={logs} onClear={() => setLogs([])} maxHeight="200px" />
    </div>
  );
}
