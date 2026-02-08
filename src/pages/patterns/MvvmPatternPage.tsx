import { PatternPage } from "@/components/shared/PatternPage";
import { InteractivePanel } from "@/components/shared/InteractivePanel";
import { MvvmDemo } from "@/demos/mvvm/MvvmDemo";

export default function MvvmPatternPage() {
  return (
    <PatternPage
      title="MVVM Pattern"
      category="Architectural"
      difficulty="Intermediate"
      description="Model-View-ViewModel uses a ViewModel to transform raw data into display-ready values with two-way data binding. The exciting part? This is exactly how React hooks work — making MVVM the pattern you've been using all along!"
      keyPoints={[
        "Model holds raw data (like useState values)",
        "ViewModel transforms/computes data for display (like derived values in a component)",
        "View renders the UI and sends user input back (like JSX)",
        "Two-way data binding: changes in the View update the Model, and vice versa",
        "React custom hooks are essentially ViewModels — this is how React works!",
      ]}
    >
      <InteractivePanel
        title="Temperature Converter"
        description="Adjust the temperature and toggle units to see how Model, ViewModel, and View stay in sync through two-way data binding."
      >
        <MvvmDemo />
      </InteractivePanel>
    </PatternPage>
  );
}
