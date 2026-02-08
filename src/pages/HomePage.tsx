import { Link } from "react-router";
import { patterns, categoryColors, iconMap } from "@/data/patterns";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-3">
        <h1 className="text-4xl font-bold tracking-tight">
          JavaScript Design Patterns
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Learn the most important design patterns through interactive examples.
          Click any card below to explore a pattern with a live demo.
        </p>
        <Link
          to="/introduction"
          className="inline-block text-primary underline underline-offset-4 text-sm hover:text-primary/80"
        >
          New to design patterns? Start with the Introduction
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {patterns.map((pattern) => {
          const Icon = iconMap[pattern.icon];
          return (
            <Link key={pattern.id} to={pattern.route}>
              <Card className="h-full transition-all hover:shadow-md hover:border-primary/40 cursor-pointer">
                <CardHeader>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      {Icon && (
                        <Icon className="h-5 w-5 text-muted-foreground" />
                      )}
                      <CardTitle className="text-base">
                        {pattern.name}
                      </CardTitle>
                    </div>
                    <Badge
                      variant="outline"
                      className={`text-xs ${categoryColors[pattern.category]}`}
                    >
                      {pattern.category}
                    </Badge>
                  </div>
                  <CardDescription className="text-sm">
                    {pattern.description}
                  </CardDescription>
                  <p className="text-xs text-primary mt-2 font-medium">
                    Demo: {pattern.demoTitle}
                  </p>
                </CardHeader>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
