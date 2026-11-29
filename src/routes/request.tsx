import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Stepper } from "@/components/fc/Stepper";
import { PageTitle } from "@/components/fc/Shell";
import { QUIZ, useDemo, type QuizKey } from "@/lib/demo-store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/request")({
  head: () => ({
    meta: [
      { title: "Request access · FaydaConnect Demo" },
      { name: "description", content: "Tell us about your institution and take the readiness quiz." },
      { property: "og:title", content: "Request access · FaydaConnect Demo" },
      { property: "og:description", content: "Stage 1: institution details and readiness quiz." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RequestPage,
});

const SAMPLE = { name: "Entoto Savings Bank", type: "Bank", coreSystem: "Temenos T24", dailyChecks: "1,000 – 10,000", email: "security@entoto-bank.example" };

function RequestPage() {
  const demo = useDemo();
  const nav = useNavigate();
  const [f, setF] = useState(demo.form.name ? demo.form : { name: "", type: "", coreSystem: "", dailyChecks: "", email: "" });
  const [q, setQ] = useState<Partial<Record<QuizKey, boolean>>>(demo.steps.length ? demo.quiz : {});
  const complete = f.name && f.type && f.coreSystem && f.dailyChecks && /\S+@\S+\.\S+/.test(f.email) && QUIZ.every((x) => q[x.key] !== undefined);

  return (
    <div>
      <Stepper />
      <div className="mx-auto max-w-3xl px-4 py-8">
        <PageTitle eyebrow="Stage 1 · Request" title="Tell us about your institution" sub="Takes about 3 minutes. Your answers build a checklist tailored to you." />
        <button type="button" onClick={() => { setF(SAMPLE); setQ({ security: true, testEnv: true, techLead: true, gateway: false, legal: false }); }} className="mb-4 text-sm font-medium text-primary underline-offset-4 hover:underline">Fill with sample data</button>
        <form
          className="space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            if (!complete) return;
            demo.submitRequest(f, q as Record<QuizKey, boolean>);
            nav({ to: "/checklist" });
          }}
        >
          <section className="grid gap-4 rounded-3xl border bg-card p-6 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2"><Label htmlFor="name">Institution name</Label><Input id="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="e.g. Entoto Savings Bank" /></div>
            <div className="space-y-2"><Label>Institution type</Label>
              <Select value={f.type} onValueChange={(v) => setF({ ...f, type: v })}><SelectTrigger aria-label="Institution type"><SelectValue placeholder="Choose type" /></SelectTrigger>
                <SelectContent>{["Bank", "Wallet provider", "Government agency", "Other"].map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent></Select>
            </div>
            <div className="space-y-2"><Label htmlFor="core">Core system used</Label><Input id="core" value={f.coreSystem} onChange={(e) => setF({ ...f, coreSystem: e.target.value })} placeholder="e.g. Temenos T24, Flexcube" /></div>
            <div className="space-y-2"><Label>Expected daily checks</Label>
              <Select value={f.dailyChecks} onValueChange={(v) => setF({ ...f, dailyChecks: v })}><SelectTrigger aria-label="Expected daily checks"><SelectValue placeholder="Choose volume" /></SelectTrigger>
                <SelectContent>{["Under 1,000", "1,000 – 10,000", "10,000 – 100,000", "Over 100,000"].map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent></Select>
            </div>
            <div className="space-y-2"><Label htmlFor="email">Security contact email</Label><Input id="email" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} placeholder="security@yourbank.example" /></div>
          </section>
          <section className="rounded-3xl border bg-card p-6">
            <h2 className="font-display text-lg font-semibold">Readiness quiz</h2>
            <p className="text-sm text-muted-foreground">Items you already have start as Done on your checklist.</p>
            <ul className="mt-4 divide-y">
              {QUIZ.map((item, i) => (
                <li key={item.key} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3">
                  <span className="min-w-0 text-sm"><span className="mr-2 font-semibold text-primary">{i + 1}.</span>{item.label}</span>
                  <div className="flex shrink-0 gap-1 rounded-full bg-muted p-1" role="radiogroup" aria-label={item.label}>
                    {[true, false].map((v) => (
                      <button key={String(v)} type="button" role="radio" aria-checked={q[item.key] === v} onClick={() => setQ({ ...q, [item.key]: v })}
                        className={cn("rounded-full px-4 py-1 text-sm font-medium", q[item.key] === v ? (v ? "bg-primary text-primary-foreground" : "bg-card text-foreground shadow-xs") : "text-muted-foreground")}>
                        {v ? "Yes" : "No"}
                      </button>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <Button type="submit" size="lg" className="w-full rounded-full sm:w-auto" disabled={!complete}>Generate my checklist</Button>
        </form>
      </div>
    </div>
  );
}
