import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Target, Building2, ListChecks, Code2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FaydaConnect Demo · Connect to the national ID in days" },
      { name: "description", content: "Self-service onboarding portal concept for institutions connecting to a national digital ID system." },
      { property: "og:title", content: "FaydaConnect Demo" },
      { property: "og:description", content: "Connect to the national ID system in days, not weeks." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const stats = [
  { icon: Clock, value: "14 days", label: "average onboarding today" },
  { icon: Target, value: "Under 7 days", label: "our goal with self-service" },
  { icon: Building2, value: "150+", label: "institutions connected" },
];

const how = [
  { icon: ListChecks, t: "Full checklist up front", d: "Every requirement published on day one. No surprises in week two." },
  { icon: Code2, t: "Connector kits and sandbox", d: "Sample code in Java, Python and Node, plus 10 ready-made test cases." },
  { icon: ShieldCheck, t: "Self-check before review", d: "Catch missing items yourself, so review passes the first time." },
];

function Index() {
  return (
    <div>
      <section className="bg-hero text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <p className="inline-block rounded-full border border-primary-foreground/30 px-3 py-1 text-xs font-medium">For banks, wallet providers and government agencies</p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">Connect to the national ID system in days, not weeks.</h1>
          <p className="mt-5 max-w-xl text-lg text-primary-foreground/80">Answer five questions, get your personal checklist, test in the sandbox and go live, all in one place.</p>
          <Button asChild size="lg" variant="secondary" className="mt-8 h-12 rounded-full px-7 text-base">
            <Link to="/request">Start onboarding <ArrowRight className="size-4" /></Link>
          </Button>
        </div>
      </section>
      <section className="mx-auto -mt-10 grid max-w-6xl gap-4 px-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.value} className="rounded-3xl border bg-card p-6 shadow-elegant">
            <s.icon className="size-6 text-primary" />
            <p className="mt-4 font-display text-3xl font-bold">{s.value}</p>
            <p className="text-sm text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-2xl font-bold">How it works</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {how.map((h, i) => (
            <div key={h.t} className="rounded-3xl bg-muted p-6">
              <div className="flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-2xl bg-card text-primary"><h.icon className="size-5" /></span><span className="text-sm font-semibold text-primary">Step {i + 1}</span></div>
              <p className="mt-4 font-semibold">{h.t}</p>
              <p className="mt-1 text-sm text-muted-foreground">{h.d}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
