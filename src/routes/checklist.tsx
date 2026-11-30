import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, CheckCircle2, User, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Stepper } from "@/components/fc/Stepper";
import { PageTitle } from "@/components/fc/Shell";
import { NeedRequest } from "@/components/fc/NeedRequest";
import { useDemo, type Status } from "@/lib/demo-store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/checklist")({
  head: () => ({
    meta: [
      { title: "Your checklist · FaydaLink" },
      { name: "description", content: "Your personal onboarding checklist with owners, time estimates and status." },
      { property: "og:title", content: "Your checklist · FaydaLink" },
      { property: "og:description", content: "Stage 2: personal onboarding checklist." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ChecklistPage,
});

const STATUSES: Status[] = ["Not started", "In progress", "Done"];

function ChecklistPage() {
  const { steps, form, doneCount, daysElapsed, setStepStatus } = useDemo();
  if (!steps.length) return <div><Stepper /><NeedRequest /></div>;
  const pct = Math.round((doneCount / steps.length) * 100);

  return (
    <div>
      <Stepper />
      <div className="mx-auto max-w-5xl px-4 py-8">
        <PageTitle eyebrow="Stage 2 · Checklist" title={`Checklist for ${form.name}`} sub="Everything required to go live, visible from day one. Owners and estimated effort are shown for every requirement." />
        <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto]">
          <div className="rounded-lg border bg-card p-5">
            <div className="flex items-baseline justify-between"><span className="font-semibold">{doneCount} of {steps.length} steps done</span><span className="font-display text-2xl font-bold text-primary">{pct}%</span></div>
            <Progress value={pct} className="mt-3 h-3" aria-label="Checklist progress" />
          </div>
          <div className="flex items-center gap-3 rounded-lg bg-primary p-5 text-primary-foreground">
            <CalendarDays className="size-8 shrink-0" />
            <div><p className="text-xs uppercase tracking-wider opacity-80">Days elapsed</p><p className="font-display text-3xl font-bold" data-testid="days-elapsed">{daysElapsed}</p></div>
          </div>
        </div>
        <ol className="mt-6 space-y-3">
          {steps.map((s) => (
            <li key={s.id} className={cn("rounded-lg border bg-card p-5 transition-colors", s.status === "Done" && "border-primary/30 bg-accent/40")}>
              <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                <div className="flex min-w-0 gap-4">
                  <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-md text-sm font-bold", s.status === "Done" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>
                    {s.status === "Done" ? <CheckCircle2 className="size-5" /> : s.id}
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold">{s.title}</p>
                    <p className="mt-0.5 text-sm text-muted-foreground"><span className="font-medium text-foreground">Why this matters:</span> {s.why}</p>
                    <div className="mt-2 flex flex-wrap gap-2 text-xs">
                      <span className="inline-flex items-center gap-1 rounded-md bg-muted px-2.5 py-1">{s.owner === "ID team" ? <Users className="size-3" /> : <User className="size-3" />}{s.owner}</span>
                      <span className="rounded-md bg-muted px-2.5 py-1">≈ {s.estimate}</span>
                      {s.quizKey && s.status === "Done" && <span className="rounded-md bg-accent px-2.5 py-1 text-primary">Ready from quiz</span>}
                    </div>
                  </div>
                </div>
                <div className="flex w-fit max-w-full shrink-0 gap-1 rounded-md bg-muted p-1" role="radiogroup" aria-label={`Status of ${s.title}`}>
                  {STATUSES.map((st) => (
                    <Button variant="ghost" size="sm" key={st} role="radio" aria-checked={s.status === st} onClick={() => setStepStatus(s.id, st)}
                      className={cn("rounded-md px-3 py-1 text-xs font-medium", s.status === st ? (st === "Done" ? "bg-primary text-primary-foreground" : st === "In progress" ? "bg-warning text-warning-foreground" : "bg-card shadow-xs") : "text-muted-foreground")}>
                      {st}
                    </Button>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex justify-end"><Button asChild size="lg" className="rounded-md"><Link to="/build">Continue to build and test</Link></Button></div>
      </div>
    </div>
  );
}
