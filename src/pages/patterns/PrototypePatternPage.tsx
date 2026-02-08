import { PatternPage } from "@/components/shared/PatternPage";
import { InteractivePanel } from "@/components/shared/InteractivePanel";
import { PrototypeDemo } from "@/demos/prototype/PrototypeDemo";

export default function PrototypePatternPage() {
  return (
    <PatternPage
      title="Prototype Pattern"
      category="Creational"
      difficulty="Beginner"
      description="The Prototype Pattern creates new objects by cloning existing ones. Instead of building from scratch every time, you copy a template and customize it — like photocopying a document and then writing on the copy."
      keyPoints={[
        "Create new objects by cloning a prototype (template)",
        "Clones are independent — changing a clone doesn't affect the original",
        "More efficient than creating complex objects from scratch every time",
        "JavaScript's prototype chain is built on this concept",
        "Useful when object creation is expensive or complex",
      ]}
    >
      <InteractivePanel
        title="Prototype Demo"
        description="Clone shapes from prototypes, then customize each clone independently."
      >
        <PrototypeDemo />
      </InteractivePanel>
    </PatternPage>
  );
}
