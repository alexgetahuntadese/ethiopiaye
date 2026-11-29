import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, Clock, MessageSquare, Repeat, Timer } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PageTitle } from "@/components/fc/Shell";
import { useDemo } from "@/lib/demo-store";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Team view · FaydaConnect Demo" },
      { name: "description", content: "Onboarding pipeline, stuck partners, stage timings and escalated questions." },
      { property: "og:title", content: "Team view · FaydaConnect Demo" },
      { property: "og:description", content: "Internal dashboard for the ID onboarding team." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TeamPage,
});

const INSTITUTIONS = [
  { name: "Entoto Savings Bank", type: "Bank", stage: "Build", days: 2 },
  { name: "Tana Wallet", type: "Wallet provider", stage: "Self-check", days: 5 },
  { name: "Abay Microfinance", type: "Bank", stage: "Checklist", days: 4 },
  { name: "Ministry of Civil Service", type: "Government agency", stage: "Request", days: 1 },
  { name: "Lalibela Pay", type: "Wallet provider", stage: "Go-live", days: 1 },
  { name: "Simien Cooperative Bank", type: "Bank", stage: "Build", days: 3 },
];

const STAGE_AVG = [
  { stage: "Request", days: 0.8 }, { stage: "Checklist", days: 2.1 }, { stage: "Build", days: 2.6 }, { stage: "Self-check", days: 1.2 }, { stage: "Go-live", days: 0.7 },
];

const METRICS = [
  { icon: Clock, label: "Avg. days to go-live", value: "7.4", sub: "vs 14 national baseline" },
  { icon: Repeat, label: "Complete first time", value: "68%", sub: "passed review without rework" },
  { icon: MessageSquare, label: "Questions per partner", value: "4.2", sub: "71% answered by assistant" },
  { icon: Timer, label: "Avg. answer time", value: "38 min", sub: "for escalated questions" },
];

function TeamPage() {
  const { escalations } = useDemo();
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <PageTitle eyebrow="Team view" title="Onboarding pipeline" sub="Sample data for six fictional institutions." />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {METRICS.map((m) => (
          <div key={m.label} className="rounded-3xl border bg-card p-5">
            <m.icon className="size-5 text-primary" />
            <p className="mt-3 font-display text-3xl font-bold">{m.value}</p>
            <p className="text-sm font-medium">{m.label}</p>
            <p className="text-xs text-muted-foreground">{m.sub}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="rounded-3xl border bg-card p-2 sm:p-4">
          <h2 className="p-3 font-semibold">Institutions</h2>
          <Table>
            <TableHeader><TableRow><TableHead>Institution</TableHead><TableHead>Stage</TableHead><TableHead className="text-right">Days in stage</TableHead><TableHead>Flag</TableHead></TableRow></TableHeader>
            <TableBody>
              {INSTITUTIONS.map((i) => (
                <TableRow key={i.name}>
                  <TableCell><p className="font-medium">{i.name}</p><p className="text-xs text-muted-foreground">{i.type}</p></TableCell>
                  <TableCell><span className="rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-primary">{i.stage}</span></TableCell>
                  <TableCell className="text-right font-medium">{i.days}</TableCell>
                  <TableCell>{i.days > 3 && <span className="inline-flex items-center gap-1 rounded-full bg-destructive/10 px-2.5 py-1 text-xs font-semibold text-destructive"><AlertTriangle className="size-3" />Stuck</span>}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="rounded-3xl border bg-card p-5">
          <h2 className="font-semibold">Average days per stage</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={STAGE_AVG} margin={{ left: -20 }}>
                <CartesianGrid vertical={false} stroke="var(--border)" />
                <XAxis dataKey="stage" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                <Tooltip cursor={{ fill: "var(--muted)" }} />
                <Bar dataKey="days" fill="var(--primary)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div className="mt-6 rounded-3xl border bg-card p-5">
        <h2 className="font-semibold">Escalated questions <span className="ml-1 rounded-full bg-muted px-2 py-0.5 text-xs">{escalations.length}</span></h2>
        <ul className="mt-3 divide-y">
          {escalations.map((e) => (
            <li key={e.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 py-3">
              <div className="min-w-0"><p className="font-medium">{e.question}</p><p className="text-xs text-muted-foreground">{e.institution}</p></div>
              <span className="shrink-0 text-xs text-muted-foreground">{e.askedAt}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
