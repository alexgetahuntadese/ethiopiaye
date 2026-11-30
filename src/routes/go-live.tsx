import { createFileRoute, Link } from "@tanstack/react-router";
import { PartyPopper, CheckCircle2, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Stepper } from "@/components/fc/Stepper";
import { PageTitle } from "@/components/fc/Shell";
import { NeedRequest } from "@/components/fc/NeedRequest";
import { useDemo } from "@/lib/demo-store";
import { downloadFile } from "@/lib/download";

export const Route = createFileRoute("/go-live")({
  head: () => ({
    meta: [
      { title: "Go live · FaydaConnect Demo" },
      { name: "description", content: "Final review summary and go-live confirmation." },
      { property: "og:title", content: "Go live · FaydaConnect Demo" },
      { property: "og:description", content: "Stage 5: review and go live." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GoLivePage,
});

function GoLivePage() {
  const d = useDemo();
  if (!d.steps.length) return <div><Stepper /><NeedRequest /></div>;
  const total = d.daysElapsed + 1;
  const saved = 14 - total;
  const downloadReport = () => downloadFile(
    "faydalink-sample-approval-report.json",
    JSON.stringify({
      reportType: "FaydaLink concept demo approval report",
      sampleData: true,
      institution: { name: d.form.name, type: d.form.type, coreSystem: d.form.coreSystem, expectedDailyChecks: d.form.dailyChecks, securityContact: d.form.email },
      outcome: "Approved, go live",
      daysElapsed: total,
      comparisonBaselineDays: 14,
      daysFasterThanBaseline: Math.max(0, saved),
      checklist: d.steps.map(({ id, title, owner, status }) => ({ id, title, owner, status })),
      tests: Object.entries(d.tests).map(([id, result]) => ({ id: Number(id), ...result })),
      note: "Fictional sample data. This report is not an official Fayda approval or production credential."
    }, null, 2),
    "application/json",
  );

  if (d.approved) {
    return (
      <div>
        <Stepper />
        <div className="mx-auto max-w-2xl px-4 py-12 text-center">
          <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-glow"><PartyPopper className="size-10" /></div>
          <h1 className="mt-6 font-display text-3xl font-bold">Approved, go live!</h1>
          <p className="mt-2 text-muted-foreground">{d.form.name} is now connected to the national ID system in production.</p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="rounded-3xl bg-primary p-6 text-primary-foreground"><p className="text-sm opacity-80">Your total</p><p className="font-display text-5xl font-bold">{total}</p><p className="text-sm opacity-80">days</p></div>
            <div className="rounded-3xl border bg-card p-6"><p className="text-sm text-muted-foreground">National average</p><p className="font-display text-5xl font-bold text-muted-foreground">14</p><p className="text-sm text-muted-foreground">days</p></div>
          </div>
          <p className="mt-6 font-semibold text-primary">{saved > 0 ? `${saved} days faster than average.` : "Right on the national average."}</p>
          <div className="mx-auto mt-6 h-3 max-w-md overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(100, (total / 14) * 100)}%` }} /></div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button variant="outline" onClick={downloadReport}><Download />Download sample approval report</Button>
            <Button asChild variant="outline" className="rounded-full"><Link to="/team">See team view</Link></Button>
            <Button className="rounded-full" onClick={d.reset} asChild><Link to="/">Start a new demo</Link></Button>
          </div>
        </div>
      </div>
    );
  }

  const summary = [
    ["Institution", d.form.name], ["Type", d.form.type], ["Core system", d.form.coreSystem], ["Expected daily checks", d.form.dailyChecks],
    ["Security contact", `${d.form.email}${d.contactVerified ? " (verified)" : ""}`], ["Checklist", `${d.doneCount} of ${d.steps.length} steps done`],
    ["Test cases", d.allTestsPass ? "10 of 10 passing" : "Not all passing"], ["Days elapsed", String(d.daysElapsed)],
  ];
  return (
    <div>
      <Stepper />
      <div className="mx-auto max-w-3xl px-4 py-8">
        <PageTitle eyebrow="Stage 5 · Go-live" title="Production review" sub={d.submittedForReview ? "The ID team is reviewing your self-check report and test logs." : "Finish the self-check and submit for review first."} />
        <dl className="divide-y rounded-3xl border bg-card">
          {summary.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-3 px-5 py-3 text-sm"><dt className="text-muted-foreground">{k}</dt><dd className="font-medium break-words">{v}</dd></div>
          ))}
        </dl>
        {d.submittedForReview ? (
          <div className="mt-6 flex items-center gap-3 rounded-3xl bg-accent p-5 text-sm"><CheckCircle2 className="size-5 shrink-0 text-primary" />Self-check passed with no open items. Reviewer: Hana T., ID team (fictional).</div>
        ) : null}
        <Button size="lg" className="mt-6 rounded-full" disabled={!d.submittedForReview} onClick={d.approve}>Approve and go live</Button>
      </div>
    </div>
  );
}
