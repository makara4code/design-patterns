import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CodeBlock } from "@/components/shared/CodeBlock";
import { useTemperatureViewModel } from "./viewModel";
import { ArrowLeftRight, Lightbulb } from "lucide-react";

// ---------------------------------------------------------------------------
// Code snippet for "Show Code"
// ---------------------------------------------------------------------------

const viewModelCode = `// ViewModel — custom hook with model state + derived values
function useTemperatureViewModel() {
  const [celsius, setCelsius] = useState(20);
  const [unit, setUnit] = useState("C"); // "C" | "F"
  const [history, setHistory] = useState([20]);

  // Derived / computed values (re-calculated on every render)
  const fahrenheit = Math.round(celsius * 9 / 5 + 32);
  const displayTemp = unit === "C" ? celsius : fahrenheit;
  const displayUnit = unit === "C" ? "°C" : "°F";
  const isFreezing = celsius <= 0;
  const isHot = celsius >= 35;
  const temperatureLabel = isFreezing
    ? "Freezing!"
    : isHot
      ? "Hot!"
      : celsius < 15 ? "Cool" : "Comfortable";

  // Actions
  const setTemperature = useCallback((value) => {
    setCelsius(value);
    setHistory((prev) => [...prev.slice(-19), value]);
  }, []);

  const toggleUnit = useCallback(() => {
    setUnit((prev) => (prev === "C" ? "F" : "C"));
  }, []);

  return {
    celsius, fahrenheit, displayTemp, displayUnit,
    isFreezing, isHot, temperatureLabel, history,
    setTemperature, toggleUnit,
  };
}

// Usage inside a component — View binds to ViewModel
function TemperatureApp() {
  const vm = useTemperatureViewModel();

  return (
    <div>
      <h1>{vm.displayTemp}{vm.displayUnit}</h1>
      <p>{vm.temperatureLabel}</p>
      <input
        type="range" min={-20} max={50} value={vm.celsius}
        onChange={(e) => vm.setTemperature(Number(e.target.value))}
      />
      <button onClick={vm.toggleUnit}>
        Switch to {vm.displayUnit === "°C" ? "°F" : "°C"}
      </button>
    </div>
  );
}`;

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function MvvmDemo() {
  const vm = useTemperatureViewModel();
  const [showCode, setShowCode] = useState(false);

  const {
    model,
    fahrenheit,
    displayTemp,
    displayUnit,
    isFreezing,
    isHot,
    conversionFormula,
    temperatureLabel,
    setTemperature,
    toggleUnit,
    reset,
  } = vm;

  // Determine temperature status color
  const statusColor = isFreezing
    ? "bg-blue-500/10 text-blue-600 border-blue-500/30"
    : isHot
    ? "bg-red-500/10 text-red-600 border-red-500/30"
    : "bg-green-500/10 text-green-600 border-green-500/30";

  // Compute bar chart max for scaling
  const historyMin = -20;
  const historyMax = 50;
  const historyRange = historyMax - historyMin;

  return (
    <div className="space-y-6">
      {/* Three MVVM boxes */}
      <div className="grid gap-4 md:grid-cols-3">
        {/* ── Model Box ── */}
        <Card className="border-blue-500/30 bg-blue-50/50 dark:bg-blue-950/20">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              Model
              <Badge variant="outline" className="text-xs border-blue-500/30 text-blue-600 dark:text-blue-400">
                Raw Data
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="rounded-md bg-blue-100/50 dark:bg-blue-900/30 p-3 text-xs leading-relaxed overflow-x-auto font-mono">
              <code>
                {JSON.stringify(
                  {
                    celsius: model.celsius,
                    unit: model.unit,
                    history: model.history,
                  },
                  null,
                  2,
                )}
              </code>
            </pre>
          </CardContent>
        </Card>

        {/* ── ViewModel Box ── */}
        <Card className="border-purple-500/30 bg-purple-50/50 dark:bg-purple-950/20">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              ViewModel
              <Badge variant="outline" className="text-xs border-purple-500/30 text-purple-600 dark:text-purple-400">
                Computed / Derived
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">displayTemp</dt>
                <dd className="font-mono font-medium">
                  {displayTemp}{displayUnit}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">isFreezing</dt>
                <dd className="font-mono font-medium">
                  {String(isFreezing)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">isHot</dt>
                <dd className="font-mono font-medium">
                  {String(isHot)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">temperatureLabel</dt>
                <dd className="font-mono font-medium">
                  {temperatureLabel}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">conversionFormula</dt>
                <dd className="font-mono font-medium text-right text-xs">
                  {conversionFormula}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">fahrenheit</dt>
                <dd className="font-mono font-medium">
                  {fahrenheit}
                </dd>
              </div>
            </dl>
          </CardContent>
        </Card>

        {/* ── View Box ── */}
        <Card className="border-green-500/30 bg-green-50/50 dark:bg-green-950/20">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              View
              <Badge variant="outline" className="text-xs border-green-500/30 text-green-600 dark:text-green-400">
                User Interface
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Temperature display */}
            <div className="text-center">
              <span className="text-4xl font-bold tracking-tight">
                {displayTemp}
              </span>
              <span className="text-2xl text-muted-foreground ml-1">
                {displayUnit}
              </span>
            </div>

            {/* Status badge */}
            <div className="flex justify-center">
              <Badge variant="outline" className={statusColor}>
                {temperatureLabel}
              </Badge>
            </div>

            {/* Slider */}
            <div className="space-y-1">
              <input
                type="range"
                min={-20}
                max={50}
                value={model.celsius}
                onChange={(e) => setTemperature(Number(e.target.value))}
                className="w-full accent-green-600"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>-20°C</span>
                <span>50°C</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={toggleUnit} className="flex-1">
                Switch to {model.unit === "C" ? "°F" : "°C"}
              </Button>
              <Button size="sm" variant="outline" onClick={reset}>
                Reset
              </Button>
            </div>

            {/* Mini history bar chart */}
            <div className="space-y-1">
              <span className="text-xs text-muted-foreground">History</span>
              <div className="flex items-end gap-px h-12 rounded bg-green-100/50 dark:bg-green-900/20 p-1">
                {model.history.map((val, i) => {
                  const normalised = (val - historyMin) / historyRange;
                  const heightPct = Math.max(4, Math.round(normalised * 100));
                  const barColor =
                    val <= 0
                      ? "bg-blue-500"
                      : val >= 35
                      ? "bg-red-500"
                      : "bg-green-500";
                  return (
                    <div
                      key={i}
                      className={`flex-1 rounded-sm ${barColor} transition-all duration-150`}
                      style={{
                        height: `${heightPct}%`,
                        minWidth: 3,
                      }}
                      title={`${val}°C`}
                    />
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bidirectional arrows */}
      <div className="flex flex-col items-center gap-1 py-2">
        <div className="flex items-center gap-3 text-sm font-medium text-muted-foreground">
          <ArrowLeftRight className="h-4 w-4" />
          <span>View</span>
          <span className="text-primary">&#8596;</span>
          <span>ViewModel</span>
          <span className="text-primary">&#8596;</span>
          <span>Model</span>
          <ArrowLeftRight className="h-4 w-4" />
        </div>
        <p className="text-xs text-muted-foreground text-center">
          Two-way data binding: changes flow in both directions automatically
        </p>
      </div>

      {/* Aha Moment Alert */}
      <Alert className="border-amber-500/30 bg-amber-50/50 dark:bg-amber-950/20">
        <Lightbulb className="h-4 w-4 text-amber-500" />
        <AlertTitle className="text-amber-700 dark:text-amber-400">
          React IS MVVM!
        </AlertTitle>
        <AlertDescription className="text-amber-800/80 dark:text-amber-300/80">
          What you just saw is exactly how React works! Your component function is
          the ViewModel. <code className="font-mono text-xs">useState</code> holds
          the Model. The JSX is the View. Derived values (like{" "}
          <code className="font-mono text-xs">fahrenheit</code>) are computed
          properties. React hooks ARE the MVVM pattern in action!
        </AlertDescription>
      </Alert>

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
        <CodeBlock
          title="TemperatureViewModel — MVVM Pattern"
          language="javascript"
          code={viewModelCode}
        />
      )}
    </div>
  );
}
