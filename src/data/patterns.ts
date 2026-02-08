import type { ComponentType } from "react";
import {
  Lock,
  Copy,
  Radio,
  Fingerprint,
  LayoutDashboard,
  UserCog,
  Thermometer,
} from "lucide-react";

export const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  Lock,
  Copy,
  Radio,
  Fingerprint,
  LayoutDashboard,
  UserCog,
  Thermometer,
};

export interface PatternInfo {
  id: string;
  name: string;
  category: "Creational" | "Structural" | "Behavioral" | "Architectural";
  description: string;
  route: string;
  icon: string;
  difficulty: "Beginner" | "Intermediate";
  demoTitle: string;
}

export const patterns: PatternInfo[] = [
  {
    id: "module",
    name: "Module Pattern",
    category: "Structural",
    description:
      "Encapsulate private state and expose a public API using closures. Keeps internal details hidden from the outside world.",
    route: "/module",
    icon: "Lock",
    difficulty: "Beginner",
    demoTitle: "Counter Toolkit",
  },
  {
    id: "prototype",
    name: "Prototype Pattern",
    category: "Creational",
    description:
      "Create new objects by cloning existing ones instead of building from scratch. Great for duplicating complex objects efficiently.",
    route: "/prototype",
    icon: "Copy",
    difficulty: "Beginner",
    demoTitle: "Shape Factory",
  },
  {
    id: "observer",
    name: "Observer Pattern",
    category: "Behavioral",
    description:
      "Set up a subscription system where multiple objects listen for changes from a single source. One broadcasts, many receive.",
    route: "/observer",
    icon: "Radio",
    difficulty: "Beginner",
    demoTitle: "News Broadcasting Station",
  },
  {
    id: "singleton",
    name: "Singleton Pattern",
    category: "Creational",
    description:
      "Ensure a class has only one instance shared across the entire application. Perfect for global managers and configurations.",
    route: "/singleton",
    icon: "Fingerprint",
    difficulty: "Beginner",
    demoTitle: "App Theme Manager",
  },
  {
    id: "mvc",
    name: "MVC Pattern",
    category: "Architectural",
    description:
      "Separate your app into Model (data), View (UI), and Controller (logic). Each has a clear job, making code easier to manage.",
    route: "/mvc",
    icon: "LayoutDashboard",
    difficulty: "Intermediate",
    demoTitle: "Task Manager",
  },
  {
    id: "mvp",
    name: "MVP Pattern",
    category: "Architectural",
    description:
      "Like MVC, but the Presenter controls everything. The View is passive and only displays what the Presenter tells it to.",
    route: "/mvp",
    icon: "UserCog",
    difficulty: "Intermediate",
    demoTitle: "User Profile Editor",
  },
  {
    id: "mvvm",
    name: "MVVM Pattern",
    category: "Architectural",
    description:
      "The ViewModel transforms Model data for the View with two-way binding. This is how React hooks actually work!",
    route: "/mvvm",
    icon: "Thermometer",
    difficulty: "Intermediate",
    demoTitle: "Temperature Dashboard",
  },
];

export const categoryColors: Record<string, string> = {
  Creational: "bg-blue-100 text-blue-800",
  Structural: "bg-green-100 text-green-800",
  Behavioral: "bg-orange-100 text-orange-800",
  Architectural: "bg-purple-100 text-purple-800",
};
