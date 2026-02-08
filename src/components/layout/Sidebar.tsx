import { NavLink } from "react-router";
import { patterns, iconMap } from "@/data/patterns";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Home, BookOpen } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export function Sidebar() {
  return (
    <aside className="hidden md:flex w-64 flex-col border-r bg-card">
      <div className="flex items-center justify-between p-4">
        <div>
          <h2 className="text-lg font-bold tracking-tight">Design Patterns</h2>
          <p className="text-xs text-muted-foreground mt-1">
            Interactive Learning Guide
          </p>
        </div>
        <ThemeToggle />
      </div>
      <Separator />
      <ScrollArea className="flex-1">
        <nav className="flex flex-col gap-1 p-3">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted"
              }`
            }
          >
            <Home className="h-4 w-4" />
            Home
          </NavLink>
          <NavLink
            to="/introduction"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted"
              }`
            }
          >
            <BookOpen className="h-4 w-4" />
            Introduction
          </NavLink>

          <Separator className="my-2" />
          <p className="px-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Patterns
          </p>

          {patterns.map((pattern) => {
            const Icon = iconMap[pattern.icon];
            return (
              <NavLink
                key={pattern.id}
                to={pattern.route}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-muted"
                  }`
                }
              >
                {Icon && <Icon className="h-4 w-4" />}
                {pattern.name}
              </NavLink>
            );
          })}
        </nav>
      </ScrollArea>
    </aside>
  );
}
