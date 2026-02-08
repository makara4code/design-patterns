import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeBlock } from "@/components/shared/CodeBlock";
import { LogPanel } from "@/components/shared/LogPanel";
import { Shield, ShieldOff } from "lucide-react";
import {
  createCounterModule,
  createNaiveCounter,
} from "@/demos/module/counterModule";

// ---------------------------------------------------------------------------
// Code snippets shown in the "Show Code" section
// ---------------------------------------------------------------------------

const moduleCode = `// Module pattern as a custom hook — state is encapsulated
function useCounter() {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => setCount((c) => c + 1), []);
  const decrement = useCallback(() => setCount((c) => c - 1), []);
  const reset = useCallback(() => setCount(0), []);

  // Only count and these methods are exposed
  // There is no way for consumers to break internal state
  return { count, increment, decrement, reset };
}`;

const naiveCode = `// Naive approach — no encapsulation, state leaks out
function useNaiveCounter() {
  const counterRef = useRef({
    count: 0, // publicly accessible!
    increment() { this.count += 1; },
    decrement() { this.count -= 1; },
    reset()     { this.count = 0; },
  });
  const [, forceRender] = useState(0);

  // Anyone can do counterRef.current.count = 9999
  // No protection — the internal state is fully exposed
  return { counter: counterRef.current, forceRender };
}`;

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function ModuleDemo() {
  const moduleCounter = useRef(createCounterModule());
  const naiveCounter = useRef(createNaiveCounter());

  const [moduleCount, setModuleCount] = useState(0);
  const [naiveCount, setNaiveCount] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [showCode, setShowCode] = useState(false);

  const log = (message: string) => setLogs((prev) => [...prev, message]);

  // --- Module Pattern handlers ------------------------------------------------

  const handleModuleIncrement = () => {
    const val = moduleCounter.current.increment();
    setModuleCount(val);
    log(`[Module] increment() -> ${val}`);
  };

  const handleModuleDecrement = () => {
    const val = moduleCounter.current.decrement();
    setModuleCount(val);
    log(`[Module] decrement() -> ${val}`);
  };

  const handleModuleHack = () => {
    // Try to access the private variable — it doesn't exist on the object
    const counter = moduleCounter.current as unknown as Record<string, unknown>;
    if ("_count" in counter) {
      counter._count = 9999;
      log("[Module] Hacked! _count = 9999 (this should never happen)");
    } else {
      log("[Module] Access denied: _count is private!");
    }
    // Re-read the actual count to prove nothing changed
    setModuleCount(moduleCounter.current.getCount());
  };

  // --- Naive Counter handlers -------------------------------------------------

  const handleNaiveIncrement = () => {
    const val = naiveCounter.current.increment();
    setNaiveCount(val);
    log(`[Naive] increment() -> ${val}`);
  };

  const handleNaiveDecrement = () => {
    const val = naiveCounter.current.decrement();
    setNaiveCount(val);
    log(`[Naive] decrement() -> ${val}`);
  };

  const handleNaiveHack = () => {
    naiveCounter.current.count = 9999;
    setNaiveCount(naiveCounter.current.count);
    log("[Naive] Hacked! counter.count = 9999 — it just works");
  };

  // --- Render -----------------------------------------------------------------

  return (
    <div className="space-y-6">
      {/* Side-by-side counters */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* LEFT — Module Pattern Counter */}
        <Card className="border-green-500/30">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Shield className="h-4 w-4 text-green-500" />
              Module Pattern Counter
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-center">
              <span className="text-5xl font-bold tabular-nums">
                {moduleCount}
              </span>
            </div>

            <div className="flex flex-wrap gap-2 justify-center">
              <Button size="sm" onClick={handleModuleIncrement}>
                Increment
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={handleModuleDecrement}
              >
                Decrement
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={handleModuleHack}
              >
                Hack it! (set to 9999)
              </Button>
            </div>

            <p className="text-xs text-muted-foreground text-center">
              Private <code className="text-green-500">_count</code> is hidden
              inside a closure — external code cannot touch it.
            </p>
          </CardContent>
        </Card>

        {/* RIGHT — Naive Counter */}
        <Card className="border-red-500/30">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <ShieldOff className="h-4 w-4 text-red-500" />
              Naive Counter
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-center">
              <span className="text-5xl font-bold tabular-nums">
                {naiveCount}
              </span>
            </div>

            <div className="flex flex-wrap gap-2 justify-center">
              <Button size="sm" onClick={handleNaiveIncrement}>
                Increment
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={handleNaiveDecrement}
              >
                Decrement
              </Button>
              <Button size="sm" variant="destructive" onClick={handleNaiveHack}>
                Hack it! (set to 9999)
              </Button>
            </div>

            <p className="text-xs text-muted-foreground text-center">
              Public <code className="text-red-500">count</code> is directly
              accessible — anyone can overwrite it.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Show Code toggle */}
      <div className="flex justify-center">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowCode((prev) => !prev)}
        >
          {showCode ? "Hide Code" : "Show Code"}
        </Button>
      </div>

      {showCode && (
        <div className="grid gap-6 md:grid-cols-2">
          <CodeBlock
            title="createCounterModule() — encapsulated"
            code={moduleCode}
            language="javascript"
          />
          <CodeBlock title="createNaiveCounter() — exposed" code={naiveCode} language="javascript" />
        </div>
      )}

      {/* Log panel */}
      <LogPanel logs={logs} onClear={() => setLogs([])} maxHeight="220px" />
    </div>
  );
}
