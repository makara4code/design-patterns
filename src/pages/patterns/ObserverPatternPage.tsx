import { PatternPage } from "@/components/shared/PatternPage";
import { InteractivePanel } from "@/components/shared/InteractivePanel";
import { ObserverDemo } from "@/demos/observer/ObserverDemo";

export default function ObserverPatternPage() {
  return (
    <PatternPage
      title="Observer Pattern"
      category="Behavioral"
      difficulty="Beginner"
      description="The Observer Pattern sets up a subscription system where one object (the Subject) broadcasts updates and multiple objects (Observers) listen and react. It's like subscribing to a YouTube channel — when a new video drops, all subscribers get notified."
      keyPoints={[
        "One Subject broadcasts, many Observers listen",
        "Observers can subscribe and unsubscribe dynamically",
        "The Subject doesn't need to know WHO is listening — it just broadcasts",
        "Enables loose coupling between components",
        "This is the foundation of event-driven programming (addEventListener, RxJS, etc.)",
      ]}
    >
      <InteractivePanel
        title="News Broadcasting Station"
        description="Broadcast headlines and watch subscribers receive updates in real time. Toggle subscriptions on each subscriber card."
      >
        <ObserverDemo />
      </InteractivePanel>
    </PatternPage>
  );
}
