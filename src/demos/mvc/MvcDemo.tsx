import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CodeBlock } from "@/components/shared/CodeBlock";
import { LogPanel } from "@/components/shared/LogPanel";
import { TaskModel } from "./model";
import { TaskController } from "./controller";
import type { Task } from "./model";
import { ArrowRight, Trash2 } from "lucide-react";

// ---------------------------------------------------------------------------
// Code snippets for "Show Code"
// ---------------------------------------------------------------------------

const modelCode = `// Model — custom hook that owns the data
function useTaskModel() {
  const [tasks, setTasks] = useState([]);
  const nextId = useRef(1);

  const addTask = useCallback((text) => {
    setTasks((prev) => [
      ...prev,
      { id: nextId.current++, text, done: false },
    ]);
  }, []);

  const toggleTask = useCallback((id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { tasks, addTask, toggleTask, deleteTask };
}`;

const controllerCode = `// Controller — custom hook that adds business logic
function useTaskController(model) {
  const handleAddTask = useCallback(
    (text) => {
      const trimmed = text.trim();
      if (!trimmed) return "Task text cannot be empty";
      model.addTask(trimmed);
      return null; // no error
    },
    [model]
  );

  return {
    handleAddTask,
    handleToggleTask: model.toggleTask,
    handleDeleteTask: model.deleteTask,
    tasks: model.tasks,
  };
}

// Usage inside a component
function TaskApp() {
  const model = useTaskModel();
  const ctrl = useTaskController(model);

  return ctrl.tasks.map((t) => <li key={t.id}>{t.text}</li>);
}`;

// ---------------------------------------------------------------------------
// Step highlight styles
// ---------------------------------------------------------------------------

type ActiveStep = null | "controller" | "model" | "view";

const STEP_RING: Record<string, string> = {
  controller: "ring-2 ring-orange-500 shadow-lg shadow-orange-500/20",
  model: "ring-2 ring-blue-500 shadow-lg shadow-blue-500/20",
  view: "ring-2 ring-green-500 shadow-lg shadow-green-500/20",
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function MvcDemo() {
  const [model] = useState(() => new TaskModel());
  const [controller] = useState(() => new TaskController(model));

  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState("");
  const [lastAction, setLastAction] = useState<string>("");
  const [logs, setLogs] = useState<string[]>([]);
  const [showCode, setShowCode] = useState(false);
  const [activeStep, setActiveStep] = useState<ActiveStep>(null);

  const log = useCallback(
    (message: string) => setLogs((prev) => [...prev, message]),
    [],
  );

  // Subscribe to model changes
  useEffect(() => {
    const unsub = model.subscribe(() => {
      setTasks(model.getTasks());
    });
    return unsub;
  }, [model]);

  // Animate the MVC flow: Controller -> Model -> View
  const animateFlow = useCallback(() => {
    setActiveStep("controller");
    setTimeout(() => setActiveStep("model"), 400);
    setTimeout(() => setActiveStep("view"), 800);
    setTimeout(() => setActiveStep(null), 1200);
  }, []);

  // -----------------------------------------------------------------------
  // Handlers (all go through the Controller)
  // -----------------------------------------------------------------------

  const handleAddTask = () => {
    const error = controller.handleAddTask(input);
    if (error) return;

    const trimmed = input.trim();
    setLastAction(`addTask('${trimmed}')`);
    const taskCount = controller.getTasks().length;
    log(
      `Controller.addTask('${trimmed}') → Model updated (${taskCount} task${taskCount !== 1 ? "s" : ""}) → View re-rendered`,
    );
    setInput("");
    animateFlow();
  };

  const handleToggleTask = (task: Task) => {
    controller.handleToggleTask(task.id);
    setLastAction(`toggleTask(${task.id})`);
    const taskCount = controller.getTasks().length;
    log(
      `Controller.toggleTask(${task.id}) → Model updated (${taskCount} task${taskCount !== 1 ? "s" : ""}) → View re-rendered`,
    );
    animateFlow();
  };

  const handleDeleteTask = (task: Task) => {
    controller.handleDeleteTask(task.id);
    setLastAction(`deleteTask(${task.id})`);
    const taskCount = controller.getTasks().length;
    log(
      `Controller.deleteTask(${task.id}) → Model updated (${taskCount} task${taskCount !== 1 ? "s" : ""}) → View re-rendered`,
    );
    animateFlow();
  };

  // -----------------------------------------------------------------------
  // Render
  // -----------------------------------------------------------------------

  return (
    <div className="space-y-6">
      {/* Flow indicator */}
      <div className="flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground">
        <span className="text-orange-500">User Action</span>
        <ArrowRight className="h-4 w-4" />
        <span className="text-orange-500">Controller</span>
        <ArrowRight className="h-4 w-4" />
        <span className="text-blue-500">Model</span>
        <ArrowRight className="h-4 w-4" />
        <span className="text-green-500">View</span>
      </div>

      {/* Three MVC boxes */}
      <div className="grid gap-4 md:grid-cols-3">
        {/* Controller box */}
        <Card
          className={`border-orange-500/30 bg-orange-50 dark:bg-orange-950/20 transition-all duration-300 ${
            activeStep === "controller" ? STEP_RING.controller : ""
          }`}
        >
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              Controller
              <Badge
                variant="outline"
                className="border-orange-500/30 text-orange-600 dark:text-orange-400"
              >
                Handles user actions
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddTask()}
                placeholder="Enter a task..."
                className="flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              <Button
                size="sm"
                onClick={handleAddTask}
                disabled={!input.trim()}
              >
                Add Task
              </Button>
            </div>
            <div className="min-h-[2rem] rounded-md border border-dashed border-orange-500/30 px-3 py-2 text-xs font-mono">
              {lastAction ? (
                <span className="text-orange-600 dark:text-orange-400">
                  Last action: {lastAction}
                </span>
              ) : (
                <span className="text-muted-foreground italic">
                  No action triggered yet
                </span>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Model box */}
        <Card
          className={`border-blue-500/30 bg-blue-50 dark:bg-blue-950/20 transition-all duration-300 ${
            activeStep === "model" ? STEP_RING.model : ""
          }`}
        >
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              Model
              <Badge
                variant="outline"
                className="border-blue-500/30 text-blue-600 dark:text-blue-400"
              >
                Stores data
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="min-h-[5rem] max-h-[12rem] overflow-auto rounded-md border border-dashed border-blue-500/30 bg-background/50 p-3 text-xs font-mono leading-relaxed">
              {tasks.length > 0
                ? JSON.stringify(tasks, null, 2)
                : "[]"}
            </pre>
          </CardContent>
        </Card>

        {/* View box */}
        <Card
          className={`border-green-500/30 bg-green-50 dark:bg-green-950/20 transition-all duration-300 ${
            activeStep === "view" ? STEP_RING.view : ""
          }`}
        >
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              View
              <Badge
                variant="outline"
                className="border-green-500/30 text-green-600 dark:text-green-400"
              >
                Renders UI
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="min-h-[5rem] max-h-[12rem] overflow-auto space-y-1.5">
              {tasks.length === 0 ? (
                <p className="text-sm text-muted-foreground italic py-2">
                  No tasks yet. Add one from the Controller!
                </p>
              ) : (
                tasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center gap-2 rounded-md border bg-background/50 px-3 py-1.5 text-sm"
                  >
                    <input
                      type="checkbox"
                      checked={task.done}
                      onChange={() => handleToggleTask(task)}
                      className="h-4 w-4 rounded border-gray-300 accent-green-600 cursor-pointer"
                    />
                    <span
                      className={`flex-1 ${
                        task.done
                          ? "line-through text-muted-foreground"
                          : ""
                      }`}
                    >
                      {task.text}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 text-destructive hover:text-destructive"
                      onClick={() => handleDeleteTask(task)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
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
        <div className="space-y-4">
          <CodeBlock title="TaskModel — MVC Model" code={modelCode} language="javascript" />
          <CodeBlock
            title="TaskController — MVC Controller"
            code={controllerCode}
            language="javascript"
          />
        </div>
      )}

      {/* Log panel */}
      <LogPanel
        logs={logs}
        onClear={() => setLogs([])}
        maxHeight="220px"
      />
    </div>
  );
}
