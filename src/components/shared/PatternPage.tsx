import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { categoryColors } from "@/data/patterns";

interface PatternPageProps {
  title: string;
  category: "Creational" | "Structural" | "Behavioral" | "Architectural";
  difficulty: "Beginner" | "Intermediate";
  description: string;
  keyPoints: string[];
  children: ReactNode;
}

export function PatternPage({
  title,
  category,
  difficulty,
  description,
  keyPoints,
  children,
}: PatternPageProps) {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
          <Badge variant="outline" className={categoryColors[category]}>
            {category}
          </Badge>
          <Badge variant={difficulty === "Beginner" ? "secondary" : "default"}>
            {difficulty}
          </Badge>
        </div>
        <p className="text-muted-foreground text-lg">{description}</p>
      </div>

      <Accordion type="single" collapsible defaultValue="key-points">
        <AccordionItem value="key-points">
          <AccordionTrigger className="text-base font-semibold">
            Key Points to Remember
          </AccordionTrigger>
          <AccordionContent>
            <ul className="space-y-2 ml-1">
              {keyPoints.map((point, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <div>{children}</div>
    </div>
  );
}
