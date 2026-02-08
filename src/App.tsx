import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router";
import { Layout } from "@/components/layout/Layout";
import HomePage from "@/pages/HomePage";

const IntroductionPage = lazy(() => import("@/pages/IntroductionPage"));
const ModulePatternPage = lazy(() => import("@/pages/patterns/ModulePatternPage"));
const PrototypePatternPage = lazy(() => import("@/pages/patterns/PrototypePatternPage"));
const ObserverPatternPage = lazy(() => import("@/pages/patterns/ObserverPatternPage"));
const SingletonPatternPage = lazy(() => import("@/pages/patterns/SingletonPatternPage"));
const MvcPatternPage = lazy(() => import("@/pages/patterns/MvcPatternPage"));
const MvpPatternPage = lazy(() => import("@/pages/patterns/MvpPatternPage"));
const MvvmPatternPage = lazy(() => import("@/pages/patterns/MvvmPatternPage"));

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-20 space-y-4">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-muted-foreground">Page not found</p>
      <Link to="/" className="text-primary underline underline-offset-4 text-sm hover:text-primary/80">
        Back to Home
      </Link>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Suspense>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="introduction" element={<IntroductionPage />} />
            <Route path="module" element={<ModulePatternPage />} />
            <Route path="prototype" element={<PrototypePatternPage />} />
            <Route path="observer" element={<ObserverPatternPage />} />
            <Route path="singleton" element={<SingletonPatternPage />} />
            <Route path="mvc" element={<MvcPatternPage />} />
            <Route path="mvp" element={<MvpPatternPage />} />
            <Route path="mvvm" element={<MvvmPatternPage />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
