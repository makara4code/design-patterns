import { useEffect, useRef } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

interface LogPanelProps {
  logs: string[];
  onClear?: () => void;
  maxHeight?: string;
}

export function LogPanel({
  logs,
  onClear,
  maxHeight = "200px",
}: LogPanelProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  return (
    <div className="rounded-lg border bg-muted/30 overflow-hidden">
      <div className="flex items-center justify-between border-b px-3 py-1.5 bg-muted">
        <span className="text-xs font-medium text-muted-foreground">
          Event Log ({logs.length})
        </span>
        {onClear && (
          <Button
            variant="ghost"
            size="icon"
            className="h-5 w-5"
            onClick={onClear}
          >
            <Trash2 className="h-3 w-3" />
          </Button>
        )}
      </div>
      <ScrollArea style={{ maxHeight }}>
        <div className="p-2 space-y-0.5 font-mono text-xs">
          {logs.length === 0 ? (
            <p className="text-muted-foreground italic px-1">
              No events yet. Interact with the demo above!
            </p>
          ) : (
            logs.map((log, i) => (
              <div
                key={i}
                className={`px-2 py-1 rounded ${
                  i % 2 === 0 ? "bg-muted/50" : ""
                }`}
              >
                <span className="text-muted-foreground mr-2">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {log}
              </div>
            ))
          )}
          <div ref={bottomRef} />
        </div>
      </ScrollArea>
    </div>
  );
}
