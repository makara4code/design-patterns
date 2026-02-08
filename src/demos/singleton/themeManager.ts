interface Theme {
  name: string;
  primary: string;
  background: string;
  text: string;
}

class ThemeManager {
  private static instance: ThemeManager | null = null;
  private static instanceCount = 0;
  private static callCount = 0;
  private theme: Theme;
  private listeners = new Set<() => void>();

  private constructor() {
    ThemeManager.instanceCount++;
    this.theme = {
      name: "Light",
      primary: "#3b82f6",
      background: "#ffffff",
      text: "#1f2937",
    };
  }

  static getInstance(): ThemeManager {
    ThemeManager.callCount++;
    if (!ThemeManager.instance) {
      ThemeManager.instance = new ThemeManager();
    }
    return ThemeManager.instance;
  }

  getTheme(): Theme {
    return { ...this.theme };
  }

  setTheme(theme: Theme) {
    this.theme = theme;
    this.listeners.forEach((l) => l());
  }

  subscribe(listener: () => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  static getStats() {
    return { instanceCount: this.instanceCount, callCount: this.callCount };
  }

  static reset() {
    this.instance = null;
    this.instanceCount = 0;
    this.callCount = 0;
  }
}

export default ThemeManager;
export type { Theme };

export const presetThemes: Theme[] = [
  { name: "Light", primary: "#3b82f6", background: "#ffffff", text: "#1f2937" },
  { name: "Dark", primary: "#8b5cf6", background: "#1f2937", text: "#f9fafb" },
  { name: "Ocean", primary: "#06b6d4", background: "#ecfeff", text: "#164e63" },
  {
    name: "Forest",
    primary: "#22c55e",
    background: "#f0fdf4",
    text: "#166534",
  },
];
