import { PatternPage } from "@/components/shared/PatternPage";
import { InteractivePanel } from "@/components/shared/InteractivePanel";
import { SingletonDemo } from "@/demos/singleton/SingletonDemo";

export default function SingletonPatternPage() {
  return (
    <PatternPage
      title="Singleton Pattern"
      category="Creational"
      difficulty="Beginner"
      description="The Singleton Pattern ensures a class has only one instance and provides a global point of access to it. Think of it like having one principal in a school — no matter which teacher asks, they always talk to the same principal."
      keyPoints={[
        "Only ONE instance of the class can ever exist",
        "getInstance() always returns the same object",
        "Useful for shared resources like config managers, loggers, or theme managers",
        "Changes made through one reference are visible everywhere",
        "Be careful — overusing singletons can make code harder to test",
      ]}
    >
      <InteractivePanel
        title="Singleton Theme Manager"
        description="Three components share the same ThemeManager singleton. Change the theme in any component and watch them all update."
      >
        <SingletonDemo />
      </InteractivePanel>
    </PatternPage>
  );
}
