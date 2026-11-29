import { Link, useRouterState } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useDemo } from "@/lib/demo-store";
import { cn } from "@/lib/utils";

const STAGES = [
  { label: "Request", to: "/request" as const },
  { label: "Checklist", to: "/checklist" as const },
  { label: "Build", to: "/build" as const, tab: "kit" },
  { label: "Self-check", to: "/build" as const, tab: "selfcheck" },
  { label: "Go-live", to: "/go-live" as const },
];

export function Stepper() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const { buildTab, setBuildTab, steps, submittedForReview, approved } = useDemo();
  let current = STAGES.findIndex((s) => s.to === path);
  if (path === "/build") current = buildTab === "selfcheck" ? 3 : 2;
  const reached = approved ? 5 : submittedForReview ? 4 : steps.length ? 3 : 0;

  return (
    <nav aria-label="Onboarding stages" className="mx-auto w-full max-w-5xl px-4 pt-6">
      <ol className="grid grid-cols-5 gap-1 sm:gap-2">
        {STAGES.map((s, i) => {
          const done = i < current || (i < reached && i !== current);
          const active = i === current;
          const locked = i > Math.max(reached, current) && i > 0;
          return (
            <li key={s.label} className="min-w-0">
              <Link
                to={s.to}
                disabled={locked}
                onClick={() => s.tab && setBuildTab(s.tab)}
                className={cn("group flex flex-col items-center gap-1.5 text-center", locked && "pointer-events-none opacity-50")}
              >
                <span className="flex w-full items-center">
                  <span className={cn("h-0.5 flex-1", i === 0 ? "bg-transparent" : done || active ? "bg-primary" : "bg-border")} />
                  <span
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-semibold transition-colors",
                      active && "border-primary bg-primary text-primary-foreground shadow-glow",
                      done && !active && "border-primary bg-accent text-primary",
                      !done && !active && "border-border bg-card text-muted-foreground",
                    )}
                  >
                    {done && !active ? <Check className="size-4" /> : i + 1}
                  </span>
                  <span className={cn("h-0.5 flex-1", i === 4 ? "bg-transparent" : done ? "bg-primary" : "bg-border")} />
                </span>
                <span className={cn("truncate text-[11px] font-medium sm:text-xs", active ? "text-primary" : "text-muted-foreground")}>{s.label}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
