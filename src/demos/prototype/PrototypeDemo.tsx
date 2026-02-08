import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CodeBlock } from "@/components/shared/CodeBlock";
import { LogPanel } from "@/components/shared/LogPanel";
import {
  type Shape,
  createCirclePrototype,
  createRectanglePrototype,
  createTrianglePrototype,
  availableColors,
} from "@/demos/prototype/shapePrototypes";

function ShapeRenderer({
  shape,
  selected,
  onClick,
}: {
  shape: Shape;
  selected?: boolean;
  onClick?: () => void;
}) {
  const baseStyle = {
    width: shape.size,
    height: shape.size,
    backgroundColor: shape.color,
  };

  const shapeClass =
    shape.type === "circle"
      ? "rounded-full"
      : shape.type === "rectangle"
        ? "rounded-md"
        : "";

  const triangleStyle =
    shape.type === "triangle"
      ? { clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }
      : {};

  return (
    <div
      className={`flex flex-col items-center gap-2 cursor-pointer transition-all ${
        selected ? "ring-2 ring-primary ring-offset-2 rounded-lg p-2" : "p-2"
      }`}
      onClick={onClick}
    >
      <div
        className={`transition-all ${shapeClass}`}
        style={{ ...baseStyle, ...triangleStyle }}
      />
      <span className="text-xs text-muted-foreground font-medium">
        {shape.label}
      </span>
    </div>
  );
}

const codeSnippet = `let nextId = 1;

// Define a prototype
const circlePrototype = {
  type: "circle",
  color: "#3b82f6",
  size: 60,
  clone() {
    return { ...this, id: nextId++, clone: this.clone };
  },
};

// Clone and customize
const myCircle = circlePrototype.clone();
myCircle.color = "#ec4899";  // customize the clone
myCircle.size = 80;

// Original is NOT affected
console.log(circlePrototype.color); // still "#3b82f6"
console.log(myCircle.color);       // "#ec4899"`;

export function PrototypeDemo() {
  const [prototypes] = useState<Shape[]>(() => [
    createCirclePrototype(),
    createRectanglePrototype(),
    createTrianglePrototype(),
  ]);

  const [clones, setClones] = useState<Shape[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [showCode, setShowCode] = useState(false);

  const addLog = (message: string) => {
    setLogs((prev) => [...prev, message]);
  };

  const handleClone = (prototype: Shape) => {
    const cloned = prototype.clone();
    const cloneNumber = clones.filter((c) => c.type === prototype.type).length + 1;
    cloned.label = `${prototype.label} #${cloneNumber}`;
    setClones((prev) => [...prev, cloned]);
    addLog(`Cloned ${prototype.label} prototype -> ${cloned.label}`);
  };

  const selectedClone = clones.find((c) => c.id === selectedId) ?? null;

  const updateClone = (id: string, updates: Partial<Shape>) => {
    setClones((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c)),
    );
  };

  const handleSizeChange = (size: number) => {
    if (!selectedClone) return;
    updateClone(selectedClone.id, { size });
    addLog(`Resized ${selectedClone.label} to ${size}px`);
  };

  const handleColorChange = (color: string, colorName: string) => {
    if (!selectedClone) return;
    updateClone(selectedClone.id, { color });
    addLog(`Changed ${selectedClone.label} color to ${colorName}`);
  };

  return (
    <div className="space-y-6">
      {/* Prototype cards */}
      <div>
        <h3 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wide">
          Prototypes
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {prototypes.map((proto) => (
            <Card key={proto.id}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  {proto.label}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center gap-3">
                <ShapeRenderer shape={proto} />
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleClone(proto)}
                >
                  Clone
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Counter */}
      <div className="flex items-center gap-3">
        <Badge variant="secondary">Prototypes: {prototypes.length}</Badge>
        <Badge variant="outline">Clones: {clones.length}</Badge>
      </div>

      {/* Workspace + property editor */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Workspace */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Workspace</CardTitle>
          </CardHeader>
          <CardContent>
            {clones.length === 0 ? (
              <p className="text-sm text-muted-foreground italic py-8 text-center">
                Clone a prototype above to get started!
              </p>
            ) : (
              <div className="flex flex-wrap gap-4">
                {clones.map((clone) => (
                  <ShapeRenderer
                    key={clone.id}
                    shape={clone}
                    selected={clone.id === selectedId}
                    onClick={() =>
                      setSelectedId(clone.id === selectedId ? null : clone.id)
                    }
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Property editor */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Property Editor
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedClone ? (
              <div className="space-y-5">
                <div>
                  <p className="text-sm font-medium mb-1">
                    {selectedClone.label}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    ID: {selectedClone.id}
                  </p>
                </div>

                {/* Size slider */}
                <div className="space-y-2">
                  <label className="text-xs font-medium text-muted-foreground">
                    Size: {selectedClone.size}px
                  </label>
                  <input
                    type="range"
                    min={30}
                    max={100}
                    value={selectedClone.size}
                    onChange={(e) => handleSizeChange(Number(e.target.value))}
                    className="w-full accent-primary"
                  />
                </div>

                {/* Color picker */}
                <div className="space-y-2">
                  <span className="text-xs font-medium text-muted-foreground">
                    Color
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {availableColors.map((c) => (
                      <button
                        key={c.value}
                        type="button"
                        title={c.name}
                        onClick={() => handleColorChange(c.value, c.name)}
                        className={`w-7 h-7 rounded-full border-2 transition-all ${
                          selectedClone.color === c.value
                            ? "border-foreground scale-110"
                            : "border-transparent hover:border-muted-foreground/40"
                        }`}
                        style={{ backgroundColor: c.value }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground italic">
                Click a clone in the workspace to edit its properties.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Log panel */}
      <LogPanel logs={logs} onClear={() => setLogs([])} />

      {/* Show Code toggle */}
      <div className="space-y-3">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowCode((v) => !v)}
        >
          {showCode ? "Hide Code" : "Show Code"}
        </Button>
        {showCode && (
          <CodeBlock title="shapePrototypes.js" code={codeSnippet} language="javascript" />
        )}
      </div>
    </div>
  );
}
