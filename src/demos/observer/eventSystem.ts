export type Category = "Sports" | "Weather" | "Tech";

export interface NewsEvent {
  headline: string;
  category: Category;
  timestamp: number;
}

type Listener = (event: NewsEvent) => void;

export class NewsStation {
  private listeners = new Map<Category, Set<Listener>>();

  subscribe(category: Category, listener: Listener): () => void {
    if (!this.listeners.has(category)) {
      this.listeners.set(category, new Set());
    }
    this.listeners.get(category)!.add(listener);
    return () => this.listeners.get(category)?.delete(listener);
  }

  broadcast(category: Category, headline: string): string[] {
    const event: NewsEvent = { headline, category, timestamp: Date.now() };
    const delivered: string[] = [];
    const categoryListeners = this.listeners.get(category);
    if (categoryListeners) {
      categoryListeners.forEach((listener) => {
        listener(event);
        delivered.push("subscriber"); // placeholder
      });
    }
    return delivered;
  }

  getSubscriberCount(category: Category): number {
    return this.listeners.get(category)?.size ?? 0;
  }
}
