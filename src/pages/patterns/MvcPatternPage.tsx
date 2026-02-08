import { PatternPage } from "@/components/shared/PatternPage";
import { InteractivePanel } from "@/components/shared/InteractivePanel";
import { MvcDemo } from "@/demos/mvc/MvcDemo";

export default function MvcPatternPage() {
  return (
    <PatternPage
      title="MVC Pattern"
      category="Architectural"
      difficulty="Intermediate"
      description="Model-View-Controller separates your application into three parts: the Model holds data, the View displays it, and the Controller handles user actions. Each has one clear job, making your code easier to understand and maintain."
      keyPoints={[
        "Model: Stores and manages data. It doesn't know about the UI.",
        "View: Displays data to the user. It doesn't contain business logic.",
        "Controller: Receives user input and tells the Model what to do.",
        "Data flows: User → Controller → Model → View",
        "This separation makes each part independently testable and replaceable",
      ]}
    >
      <InteractivePanel
        title="Task Manager"
        description="Add, toggle, and delete tasks to see how actions flow through Controller → Model → View. Watch the animated highlights and log panel below."
      >
        <MvcDemo />
      </InteractivePanel>
    </PatternPage>
  );
}
