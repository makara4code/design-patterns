import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CodeBlock } from "@/components/shared/CodeBlock";
import { LogPanel } from "@/components/shared/LogPanel";
import { Radio, Newspaper } from "lucide-react";
import {
  NewsStation,
  type Category,
  type NewsEvent,
} from "@/demos/observer/eventSystem";

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const CATEGORIES: Category[] = ["Sports", "Weather", "Tech"];

const CATEGORY_COLORS: Record<Category, string> = {
  Sports: "bg-blue-500/10 text-blue-500 border-blue-500/30",
  Weather: "bg-cyan-500/10 text-cyan-500 border-cyan-500/30",
  Tech: "bg-purple-500/10 text-purple-500 border-purple-500/30",
};

const CATEGORY_HIGHLIGHT_COLOR: Record<Category, string> = {
  Sports: "rgb(59 130 246)",
  Weather: "rgb(6 182 212)",
  Tech: "rgb(168 85 247)",
};

interface Subscriber {
  name: string;
  subscriptions: Record<Category, boolean>;
  lastHeadline: string;
}

const INITIAL_SUBSCRIBERS: Subscriber[] = [
  {
    name: "Alice",
    subscriptions: { Sports: true, Weather: true, Tech: false },
    lastHeadline: "",
  },
  {
    name: "Bob",
    subscriptions: { Sports: false, Weather: false, Tech: true },
    lastHeadline: "",
  },
  {
    name: "Charlie",
    subscriptions: { Sports: true, Weather: true, Tech: true },
    lastHeadline: "",
  },
];

// ---------------------------------------------------------------------------
// Code snippet for "Show Code"
// ---------------------------------------------------------------------------

const observerCode = `// Observer pattern as a custom hook
function useNewsStation() {
  const listenersRef = useRef(new Map());
  const [lastEvent, setLastEvent] = useState(null);

  const subscribe = useCallback((category, listener) => {
    const listeners = listenersRef.current;
    if (!listeners.has(category)) {
      listeners.set(category, new Set());
    }
    listeners.get(category).add(listener);
    // Return an unsubscribe function (cleanup for useEffect)
    return () => listeners.get(category)?.delete(listener);
  }, []);

  const broadcast = useCallback((category, headline) => {
    const event = { headline, category, timestamp: Date.now() };
    setLastEvent(event);
    listenersRef.current.get(category)?.forEach((listener) => {
      listener(event);
    });
  }, []);

  return { subscribe, broadcast, lastEvent };
}

// Usage inside a component
function NewsFeed() {
  const station = useNewsStation();
  const [news, setNews] = useState([]);

  useEffect(() => {
    return station.subscribe("Sports", (e) => {
      setNews((prev) => [...prev, e.headline]);
    });
  }, [station.subscribe]);

  return (
    <div>
      <button onClick={() => station.broadcast("Sports", "Team wins!")}>
        Broadcast
      </button>
      {news.map((item, i) => <p key={i}>{item}</p>)}
    </div>
  );
}`;

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function ObserverDemo() {
  const stationRef = useRef(new NewsStation());

  const [headline, setHeadline] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category>("Sports");
  const [subscribers, setSubscribers] =
    useState<Subscriber[]>(INITIAL_SUBSCRIBERS);
  const [logs, setLogs] = useState<string[]>([]);
  const [broadcastCount, setBroadcastCount] = useState(0);
  const [showCode, setShowCode] = useState(false);
  const [flashingCards, setFlashingCards] = useState<Set<string>>(new Set());

  const log = useCallback(
    (message: string) => setLogs((prev) => [...prev, message]),
    [],
  );

  // -----------------------------------------------------------------------
  // Subscribe / unsubscribe via useEffect whenever toggles change
  // -----------------------------------------------------------------------

  // Track only subscription toggles (not lastHeadline) to avoid unnecessary re-subscribes
  const subscriptionKey = useMemo(
    () =>
      subscribers
        .map(
          (s) =>
            `${s.name}:${CATEGORIES.map((c) => s.subscriptions[c]).join(",")}`,
        )
        .join("|"),
    [subscribers],
  );

  useEffect(() => {
    const station = stationRef.current;
    const unsubscribers: (() => void)[] = [];

    subscribers.forEach((sub, idx) => {
      CATEGORIES.forEach((cat) => {
        if (sub.subscriptions[cat]) {
          const unsub = station.subscribe(cat, (event: NewsEvent) => {
            setSubscribers((prev) => {
              const next = [...prev];
              next[idx] = { ...next[idx], lastHeadline: event.headline };
              return next;
            });
          });
          unsubscribers.push(unsub);
        }
      });
    });

    return () => {
      unsubscribers.forEach((unsub) => unsub());
    };
    // subscriptionKey tracks toggle changes; subscribers is used for iteration
    // but we intentionally skip re-subscribing on lastHeadline-only changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subscriptionKey]);

  // -----------------------------------------------------------------------
  // Broadcast handler
  // -----------------------------------------------------------------------

  const handleBroadcast = () => {
    if (!headline.trim()) return;

    const delivered: string[] = [];
    const skipped: string[] = [];

    subscribers.forEach((sub) => {
      if (sub.subscriptions[selectedCategory]) {
        delivered.push(sub.name);
      } else {
        skipped.push(sub.name);
      }
    });

    // Actually broadcast through the station (triggers listeners)
    stationRef.current.broadcast(selectedCategory, headline.trim());
    setBroadcastCount((prev) => prev + 1);

    // Flash the delivered cards
    const deliveredSet = new Set(delivered);
    setFlashingCards(deliveredSet);
    setTimeout(() => setFlashingCards(new Set()), 2000);

    // Log the broadcast
    const deliveredStr = delivered.length > 0 ? delivered.join(", ") : "nobody";
    const skippedStr = skipped.length > 0 ? skipped.join(", ") : "nobody";
    log(
      `Broadcast '${headline.trim()}' [${selectedCategory}] -> Delivered to: ${deliveredStr}. Skipped: ${skippedStr}`,
    );

    setHeadline("");
  };

  // -----------------------------------------------------------------------
  // Toggle a subscriber's category subscription
  // -----------------------------------------------------------------------

  const toggleSubscription = (subscriberIndex: number, category: Category) => {
    setSubscribers((prev) => {
      const next = [...prev];
      const sub = { ...next[subscriberIndex] };
      sub.subscriptions = {
        ...sub.subscriptions,
        [category]: !sub.subscriptions[category],
      };
      next[subscriberIndex] = sub;
      return next;
    });

    const sub = subscribers[subscriberIndex];
    const action = sub.subscriptions[category]
      ? "unsubscribed from"
      : "subscribed to";
    log(`${sub.name} ${action} ${category}`);
  };

  // -----------------------------------------------------------------------
  // Render
  // -----------------------------------------------------------------------

  return (
    <div className="space-y-6">
      {/* News Station — Broadcast Section */}
      <Card className="border-amber-500/30">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Radio className="h-4 w-4 text-amber-500" />
            News Station
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Headline input */}
          <div className="flex gap-2">
            <input
              type="text"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleBroadcast()}
              placeholder="Enter a headline..."
              className="flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <Button
              size="sm"
              onClick={handleBroadcast}
              disabled={!headline.trim()}
            >
              Broadcast
            </Button>
          </div>

          {/* Category selector */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Category:</span>
            <div className="flex gap-2">
              {CATEGORIES.map((cat) => (
                <Button
                  key={cat}
                  size="sm"
                  variant="outline"
                  className={
                    selectedCategory === cat ? CATEGORY_COLORS[cat] : ""
                  }
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Subscribers */}
      <div className="grid gap-4 md:grid-cols-3">
        {subscribers.map((sub, idx) => {
          const isFlashing = flashingCards.has(sub.name);
          return (
            <Card
              key={sub.name}
              className={`transition-all duration-500 ${
                isFlashing ? "bg-accent/40 animate-flicker-ring" : ""
              }`}
              style={
                isFlashing
                  ? ({
                      "--flicker-color":
                        CATEGORY_HIGHLIGHT_COLOR[selectedCategory],
                    } as React.CSSProperties)
                  : undefined
              }
            >
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Newspaper className="h-4 w-4 text-muted-foreground" />
                  {sub.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {/* Subscription toggles */}
                <div className="flex flex-wrap gap-1.5">
                  {CATEGORIES.map((cat) => (
                    <Badge
                      key={cat}
                      variant="outline"
                      className={`cursor-pointer select-none transition-colors ${
                        sub.subscriptions[cat]
                          ? CATEGORY_COLORS[cat]
                          : "opacity-50"
                      }`}
                      onClick={() => toggleSubscription(idx, cat)}
                    >
                      {cat} {sub.subscriptions[cat] ? "ON" : "OFF"}
                    </Badge>
                  ))}
                </div>

                {/* Last received headline */}
                <div className="min-h-[2.5rem] rounded-md border border-dashed border-muted-foreground/30 px-3 py-2 text-sm">
                  {sub.lastHeadline ? (
                    <span className="text-foreground">{sub.lastHeadline}</span>
                  ) : (
                    <span className="text-muted-foreground italic">
                      No news received yet
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Stats */}
      <div className="flex justify-center">
        <Badge variant="secondary" className="text-sm">
          Total broadcasts: {broadcastCount}
        </Badge>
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
        <CodeBlock
          title="NewsStation — Observer Pattern"
          code={observerCode}
          language="javascript"
        />
      )}

      {/* Log panel */}
      <LogPanel logs={logs} onClear={() => setLogs([])} maxHeight="220px" />
    </div>
  );
}
