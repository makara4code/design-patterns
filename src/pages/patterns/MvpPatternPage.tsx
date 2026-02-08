import { PatternPage } from "@/components/shared/PatternPage";
import { InteractivePanel } from "@/components/shared/InteractivePanel";
import { MvpDemo } from "@/demos/mvp/MvpDemo";

export default function MvpPatternPage() {
  return (
    <PatternPage
      title="MVP Pattern"
      category="Architectural"
      difficulty="Intermediate"
      description="Model-View-Presenter is like MVC, but the Presenter takes full control. The View is deliberately 'dumb' — it only displays what the Presenter tells it and forwards all user actions to the Presenter. The View never talks directly to the Model."
      keyPoints={[
        "The View is passive — it has ZERO business logic",
        "The Presenter controls all interactions between View and Model",
        "View never accesses the Model directly (unlike MVC)",
        "Makes testing easier — you can test the Presenter without a real UI",
        "Great for complex forms where validation and logic should be separated from display",
      ]}
    >
      <InteractivePanel
        title="Profile Editor"
        description="Edit a user profile to see how the Presenter mediates ALL communication between the View and Model. The View is passive — it only does what the Presenter tells it."
      >
        <MvpDemo />
      </InteractivePanel>
    </PatternPage>
  );
}
