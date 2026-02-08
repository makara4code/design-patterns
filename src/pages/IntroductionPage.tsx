import { Link } from "react-router";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, Lightbulb, Code2, ArrowRight } from "lucide-react";

export default function IntroductionPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">
          What are Design Patterns?
        </h1>
        <p className="text-muted-foreground text-lg">
          Think of design patterns like <strong>recipes in a cookbook</strong>.
          Just as a chef follows a proven recipe instead of experimenting every
          time, developers use design patterns — proven solutions to common
          problems that appear again and again in software.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader>
            <MessageSquare className="h-8 w-8 text-blue-500 mb-2" />
            <CardTitle className="text-base">Speak the Same Language</CardTitle>
            <CardDescription>
              When you say "Observer Pattern", every developer knows exactly what
              you mean. Patterns give teams a shared vocabulary.
            </CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <Lightbulb className="h-8 w-8 text-yellow-500 mb-2" />
            <CardTitle className="text-base">
              Don't Reinvent the Wheel
            </CardTitle>
            <CardDescription>
              These solutions have been tested by thousands of developers over
              decades. Why solve a problem that's already been solved well?
            </CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <Code2 className="h-8 w-8 text-green-500 mb-2" />
            <CardTitle className="text-base">Write Better Code</CardTitle>
            <CardDescription>
              Patterns help you write code that's easier to understand, maintain,
              and extend. Your future self will thank you.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-3">Pattern Categories</h2>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="creational">
            <AccordionTrigger>
              <div className="flex items-center gap-2">
                <Badge
                  variant="outline"
                  className="bg-blue-100 text-blue-800"
                >
                  Creational
                </Badge>
                How objects are created
              </div>
            </AccordionTrigger>
            <AccordionContent className="space-y-2 text-sm text-muted-foreground">
              <p>
                Creational patterns control <strong>how objects are born</strong>
                . Instead of using <code>new</code> everywhere, these patterns
                give you smarter ways to create objects.
              </p>
              <ul className="ml-4 space-y-1 list-disc">
                <li>
                  <strong>Singleton</strong> — Only one instance exists, ever.
                  Like having one principal in a school.
                </li>
                <li>
                  <strong>Prototype</strong> — Create new objects by copying
                  existing ones, like photocopying a document.
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="structural">
            <AccordionTrigger>
              <div className="flex items-center gap-2">
                <Badge
                  variant="outline"
                  className="bg-green-100 text-green-800"
                >
                  Structural
                </Badge>
                How objects are organized
              </div>
            </AccordionTrigger>
            <AccordionContent className="space-y-2 text-sm text-muted-foreground">
              <p>
                Structural patterns deal with{" "}
                <strong>how pieces fit together</strong>. They help you compose
                objects into larger structures while keeping things flexible.
              </p>
              <ul className="ml-4 space-y-1 list-disc">
                <li>
                  <strong>Module</strong> — Bundle related code together and
                  hide the internals. Like a vending machine — you use the
                  buttons, not the gears inside.
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="behavioral">
            <AccordionTrigger>
              <div className="flex items-center gap-2">
                <Badge
                  variant="outline"
                  className="bg-orange-100 text-orange-800"
                >
                  Behavioral
                </Badge>
                How objects communicate
              </div>
            </AccordionTrigger>
            <AccordionContent className="space-y-2 text-sm text-muted-foreground">
              <p>
                Behavioral patterns are about{" "}
                <strong>how objects talk to each other</strong>. They define
                clear communication channels so objects aren't tangled together.
              </p>
              <ul className="ml-4 space-y-1 list-disc">
                <li>
                  <strong>Observer</strong> — One object broadcasts updates,
                  many objects listen. Like subscribing to a YouTube channel.
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="architectural">
            <AccordionTrigger>
              <div className="flex items-center gap-2">
                <Badge
                  variant="outline"
                  className="bg-purple-100 text-purple-800"
                >
                  Architectural
                </Badge>
                How the whole app is structured
              </div>
            </AccordionTrigger>
            <AccordionContent className="space-y-2 text-sm text-muted-foreground">
              <p>
                Architectural patterns define{" "}
                <strong>the big-picture structure</strong> of your application.
                They decide which part of the code handles data, which handles
                UI, and which handles logic.
              </p>
              <ul className="ml-4 space-y-1 list-disc">
                <li>
                  <strong>MVC</strong> — Model (data) + View (UI) + Controller
                  (logic). Classic separation.
                </li>
                <li>
                  <strong>MVP</strong> — Like MVC, but the Presenter controls
                  everything. The View is "dumb".
                </li>
                <li>
                  <strong>MVVM</strong> — ViewModel transforms data for the
                  View. This is how React actually works!
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      <div className="rounded-lg border bg-muted/50 p-6">
        <h2 className="text-lg font-semibold mb-2">How to Use This App</h2>
        <ol className="space-y-2 text-sm text-muted-foreground list-decimal ml-4">
          <li>
            Navigate through each pattern using the sidebar (or the cards on the
            home page).
          </li>
          <li>Read the explanation and key points at the top of each page.</li>
          <li>
            Interact with the live demo to see the pattern in action — click
            buttons, change values, and watch what happens.
          </li>
          <li>
            Check the event log to understand what's happening behind the
            scenes.
          </li>
          <li>
            Toggle "Show Code" to see the actual implementation of each pattern.
          </li>
        </ol>
      </div>

      <div className="flex justify-center">
        <Link
          to="/module"
          className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          Start Learning: Module Pattern
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
