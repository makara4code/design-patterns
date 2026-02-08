export interface Shape {
  id: string;
  type: string;
  color: string;
  size: number;
  label: string;
  clone(): Shape;
}

let nextId = 1;

export function createCirclePrototype(): Shape {
  return {
    id: `shape-${nextId++}`,
    type: "circle",
    color: "#3b82f6",
    size: 60,
    label: "Circle",
    clone() {
      return { ...this, id: `shape-${nextId++}`, clone: this.clone };
    },
  };
}

export function createRectanglePrototype(): Shape {
  return {
    id: `shape-${nextId++}`,
    type: "rectangle",
    color: "#22c55e",
    size: 60,
    label: "Rectangle",
    clone() {
      return { ...this, id: `shape-${nextId++}`, clone: this.clone };
    },
  };
}

export function createTrianglePrototype(): Shape {
  return {
    id: `shape-${nextId++}`,
    type: "triangle",
    color: "#f97316",
    size: 60,
    label: "Triangle",
    clone() {
      return { ...this, id: `shape-${nextId++}`, clone: this.clone };
    },
  };
}

export const availableColors = [
  { name: "Blue", value: "#3b82f6" },
  { name: "Green", value: "#22c55e" },
  { name: "Orange", value: "#f97316" },
  { name: "Purple", value: "#8b5cf6" },
  { name: "Pink", value: "#ec4899" },
  { name: "Red", value: "#ef4444" },
];
