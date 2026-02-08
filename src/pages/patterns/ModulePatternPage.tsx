import { PatternPage } from "@/components/shared/PatternPage";
import { InteractivePanel } from "@/components/shared/InteractivePanel";
import { ModuleDemo } from "@/demos/module/ModuleDemo";

export default function ModulePatternPage() {
  return (
    <PatternPage
      title="Module Pattern"
      category="Structural"
      difficulty="Beginner"
      description="The Module Pattern uses closures to create private state and expose only a public API. It's like a vending machine — you can press the buttons, but you can't reach inside and grab the gears."
      keyPoints={[
        "Uses closures to hide internal state from the outside world",
        "Exposes only the methods you want others to use (public API)",
        "Prevents accidental modification of internal data",
        "Similar to how ES modules work with import/export",
        "One of the most commonly used patterns in JavaScript",
      ]}
    >
      <InteractivePanel
        title="Module Pattern vs Naive Counter"
        description="Compare an encapsulated counter (private state) with a naive counter (public state). Try hacking both!"
      >
        <ModuleDemo />
      </InteractivePanel>
    </PatternPage>
  );
}
