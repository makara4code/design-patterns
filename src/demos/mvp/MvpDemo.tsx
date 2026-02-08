import { useState, useRef, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CodeBlock } from "@/components/shared/CodeBlock";
import { LogPanel } from "@/components/shared/LogPanel";
import { ProfilePresenter } from "./presenter";
import type { UserProfile } from "./presenter";
import { ArrowLeftRight } from "lucide-react";

// ---------------------------------------------------------------------------
// Initial data
// ---------------------------------------------------------------------------

const INITIAL_PROFILE: UserProfile = {
  name: "Jane Doe",
  email: "jane@example.com",
  bio: "Full-stack developer who loves clean architecture.",
};

// ---------------------------------------------------------------------------
// Code snippet for "Show Code"
// ---------------------------------------------------------------------------

const presenterCode = `// Presenter — custom hook that controls the View
function useProfilePresenter(initialData) {
  const [model, setModel] = useState(initialData);
  const [fields, setFields] = useState(initialData);
  const [editable, setEditable] = useState(false);
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState("");

  const validate = useCallback((profile) => {
    const errs = {};
    if (!profile.name.trim()) errs.name = "Name cannot be empty";
    if (!profile.email.trim()) errs.email = "Email cannot be empty";
    if (profile.email && !profile.email.includes("@"))
      errs.email = "Invalid email format";
    if (profile.bio.length > 200)
      errs.bio = "Bio must be under 200 characters";
    return { valid: Object.keys(errs).length === 0, errors: errs };
  }, []);

  const enableEditing = useCallback(() => {
    setEditable(true);
  }, []);

  const cancelEditing = useCallback(() => {
    setEditable(false);
    setFields(model);
    setErrors({});
  }, [model]);

  const save = useCallback(
    (formData) => {
      const { valid, errors: errs } = validate(formData);
      if (!valid) {
        setErrors(errs);
        return { success: false, message: "Validation failed" };
      }
      setModel({ ...formData });
      setEditable(false);
      setFields(formData);
      setErrors({});
      setSuccessMsg("Profile saved!");
      setTimeout(() => setSuccessMsg(""), 3000);
      return { success: true, message: "Profile saved" };
    },
    [validate]
  );

  return {
    model, fields, editable, errors, successMsg,
    setFields, enableEditing, cancelEditing, validate, save,
  };
}

// Usage inside a component
function ProfileEditor() {
  const presenter = useProfilePresenter({
    name: "Jane", email: "jane@example.com", bio: "Dev",
  });

  return (
    <form>
      <input
        value={presenter.fields.name}
        disabled={!presenter.editable}
        onChange={(e) =>
          presenter.setFields({ ...presenter.fields, name: e.target.value })
        }
      />
      <button onClick={() => presenter.save(presenter.fields)}>Save</button>
    </form>
  );
}`;

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

type ActiveStep = null | "view" | "presenter" | "model";

export function MvpDemo() {
  const presenterRef = useRef(new ProfilePresenter(INITIAL_PROFILE));

  // View state — the Presenter controls these through the ProfileView interface
  const [fields, setFields] = useState<UserProfile>(INITIAL_PROFILE);
  const [editable, setEditable] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [successMsg, setSuccessMsg] = useState("");

  // Model snapshot for display
  const [modelSnapshot, setModelSnapshot] = useState<UserProfile>(INITIAL_PROFILE);

  // UI state
  const [logs, setLogs] = useState<string[]>(["Presenter attached to View, initial data loaded"]);
  const [showCode, setShowCode] = useState(false);
  const [activeStep, setActiveStep] = useState<ActiveStep>(null);
  const [presenterStatus, setPresenterStatus] = useState("Idle — waiting for action");

  const log = useCallback(
    (message: string) => setLogs((prev) => [...prev, message]),
    [],
  );

  const flash = useCallback((step: ActiveStep, duration = 600) => {
    setActiveStep(step);
    setTimeout(() => setActiveStep(null), duration);
  }, []);

  // -------------------------------------------------------------------------
  // Attach the view interface to the presenter on mount
  // -------------------------------------------------------------------------

  useEffect(() => {
    const presenter = presenterRef.current;
    presenter.attachView({
      setFields: (profile) => setFields({ ...profile }),
      setEditable: (val) => setEditable(val),
      showError: (field, message) =>
        setErrors((prev) => ({ ...prev, [field]: message })),
      clearErrors: () => setErrors({}),
      showSuccess: (message) => {
        setSuccessMsg(message);
        setTimeout(() => setSuccessMsg(""), 3000);
      },
    });
  }, []);

  // Sync model snapshot whenever we need it
  const refreshModelSnapshot = useCallback(() => {
    setModelSnapshot(presenterRef.current.getModel());
  }, []);

  // -------------------------------------------------------------------------
  // Presenter actions
  // -------------------------------------------------------------------------

  const handleEnableEditing = () => {
    flash("presenter");
    const msg = presenterRef.current.enableEditing();
    setPresenterStatus(msg);
    log("Presenter enabled editing -> View inputs enabled");
    setTimeout(() => flash("view"), 300);
  };

  const handleValidate = () => {
    flash("presenter");
    const result = presenterRef.current.validate(fields);
    if (result.valid) {
      setPresenterStatus("Validation passed — all fields are valid");
      setErrors({});
      log("View submitted form -> Presenter validates -> All fields valid");
    } else {
      setErrors(result.errors);
      setPresenterStatus(`Validation failed: ${Object.values(result.errors).join(", ")}`);
      log(
        `View submitted form -> Presenter validates -> Validation failed: ${Object.values(result.errors).join(", ")}`,
      );
    }
    setTimeout(() => flash("view"), 300);
  };

  const handleSave = () => {
    flash("presenter");
    const result = presenterRef.current.save(fields);
    setPresenterStatus(result.message);
    if (result.success) {
      refreshModelSnapshot();
      log("View submitted form -> Presenter validates -> Save successful -> Model updated");
      setTimeout(() => flash("model"), 300);
      setTimeout(() => flash("view"), 600);
    } else {
      log(`View submitted form -> Presenter validates -> ${result.message}`);
      setTimeout(() => flash("view"), 300);
    }
  };

  const handleCancel = () => {
    flash("presenter");
    const msg = presenterRef.current.cancelEditing();
    setPresenterStatus(msg);
    refreshModelSnapshot();
    log("Presenter cancelled editing -> View restored to original data");
    setTimeout(() => flash("view"), 300);
  };

  // -------------------------------------------------------------------------
  // Input handler — the View just holds form state; it does NOT modify Model
  // -------------------------------------------------------------------------

  const handleFieldChange = (field: keyof UserProfile, value: string) => {
    setFields((prev) => ({ ...prev, [field]: value }));
  };

  // -------------------------------------------------------------------------
  // Highlight classes
  // -------------------------------------------------------------------------

  const boxHighlight = (step: ActiveStep) =>
    activeStep === step ? "ring-2 ring-offset-2 ring-offset-background transition-all duration-300" : "transition-all duration-300";

  const ringColor = (step: ActiveStep) => {
    switch (step) {
      case "model":
        return "ring-blue-500";
      case "presenter":
        return "ring-purple-500";
      case "view":
        return "ring-green-500";
      default:
        return "";
    }
  };

  // -------------------------------------------------------------------------
  // Render
  // -------------------------------------------------------------------------

  return (
    <div className="space-y-6">
      {/* Flow description */}
      <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
        <ArrowLeftRight className="h-4 w-4" />
        <span>
          View <span className="font-semibold">&#8596;</span> Presenter{" "}
          <span className="font-semibold">&#8596;</span> Model{" "}
          <span className="italic">(View NEVER talks directly to Model)</span>
        </span>
      </div>

      {/* Three-box layout */}
      <div className="grid gap-4 md:grid-cols-3">
        {/* ---- MODEL BOX ---- */}
        <Card
          className={`border-blue-500/40 bg-blue-50/50 dark:bg-blue-950/20 ${boxHighlight("model")} ${activeStep === "model" ? ringColor("model") : ""}`}
        >
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              Model
              <Badge variant="outline" className="text-blue-600 border-blue-400">
                Raw Data
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="text-xs bg-blue-100/60 dark:bg-blue-900/30 rounded-md p-3 overflow-x-auto whitespace-pre-wrap break-words">
              {JSON.stringify(modelSnapshot, null, 2)}
            </pre>
          </CardContent>
        </Card>

        {/* ---- PRESENTER BOX ---- */}
        <Card
          className={`border-purple-500/40 bg-purple-50/50 dark:bg-purple-950/20 ${boxHighlight("presenter")} ${activeStep === "presenter" ? ringColor("presenter") : ""}`}
        >
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              Presenter
              <Badge variant="outline" className="text-purple-600 border-purple-400">
                Controls everything
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <Button
                size="sm"
                variant="outline"
                className="border-purple-300 hover:bg-purple-100 dark:hover:bg-purple-900/40"
                onClick={handleEnableEditing}
                disabled={editable}
              >
                Enable Editing
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="border-purple-300 hover:bg-purple-100 dark:hover:bg-purple-900/40"
                onClick={handleValidate}
                disabled={!editable}
              >
                Validate
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="border-purple-300 hover:bg-purple-100 dark:hover:bg-purple-900/40"
                onClick={handleSave}
                disabled={!editable}
              >
                Save
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="border-purple-300 hover:bg-purple-100 dark:hover:bg-purple-900/40"
                onClick={handleCancel}
                disabled={!editable}
              >
                Cancel
              </Button>
            </div>
            <div className="text-xs text-purple-700 dark:text-purple-300 bg-purple-100/60 dark:bg-purple-900/30 rounded-md px-3 py-2 min-h-[2.5rem]">
              {presenterStatus}
            </div>
          </CardContent>
        </Card>

        {/* ---- VIEW BOX ---- */}
        <Card
          className={`border-green-500/40 bg-green-50/50 dark:bg-green-950/20 ${boxHighlight("view")} ${activeStep === "view" ? ringColor("view") : ""}`}
        >
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              View
              <Badge variant="outline" className="text-green-600 border-green-400">
                Passive / Dumb
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {/* Name */}
            <div>
              <label className="text-xs font-medium text-muted-foreground">Name</label>
              <input
                type="text"
                value={fields.name}
                onChange={(e) => handleFieldChange("name", e.target.value)}
                disabled={!editable}
                placeholder="Waiting for Presenter..."
                className="mt-1 w-full rounded-md border border-input bg-background px-3 py-1.5 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-500">{errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="text-xs font-medium text-muted-foreground">Email</label>
              <input
                type="text"
                value={fields.email}
                onChange={(e) => handleFieldChange("email", e.target.value)}
                disabled={!editable}
                placeholder="Waiting for Presenter..."
                className="mt-1 w-full rounded-md border border-input bg-background px-3 py-1.5 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-500">{errors.email}</p>
              )}
            </div>

            {/* Bio */}
            <div>
              <label className="text-xs font-medium text-muted-foreground">Bio</label>
              <textarea
                value={fields.bio}
                onChange={(e) => handleFieldChange("bio", e.target.value)}
                disabled={!editable}
                placeholder="Waiting for Presenter..."
                rows={2}
                className="mt-1 w-full rounded-md border border-input bg-background px-3 py-1.5 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 resize-none"
              />
              {errors.bio && (
                <p className="mt-1 text-xs text-red-500">{errors.bio}</p>
              )}
            </div>

            {/* Success message */}
            {successMsg && (
              <p className="text-xs text-green-600 font-medium bg-green-100/60 dark:bg-green-900/30 rounded-md px-3 py-2">
                {successMsg}
              </p>
            )}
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
        <CodeBlock title="ProfilePresenter — MVP Pattern" code={presenterCode} language="javascript" />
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
