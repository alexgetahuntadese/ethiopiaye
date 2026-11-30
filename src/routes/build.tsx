import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AlertCircle, CheckCircle2, Download, Play, XCircle, Copy, Code2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Stepper } from "@/components/fc/Stepper";
import { PageTitle } from "@/components/fc/Shell";
import { NeedRequest } from "@/components/fc/NeedRequest";
import { TEST_CASES, useDemo } from "@/lib/demo-store";
import { SNIPPETS } from "@/lib/connector-samples";
import { downloadFile } from "@/lib/download";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/build")({
  head: () => ({
    meta: [
      { title: "Build and test · FaydaLink" },
      { name: "description", content: "Connector kits, sandbox test cases and a self-check before review." },
      { property: "og:title", content: "Build and test · FaydaLink" },
      { property: "og:description", content: "Stages 3 and 4: build, test and self-check." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BuildPage,
});


function BuildPage() {
  const demo = useDemo();
  const nav = useNavigate();
  const [lang, setLang] = useState("Python");
  const [running, setRunning] = useState(false);
  const sample = SNIPPETS[lang];
  if (!demo.steps.length) return <div><Stepper /><NeedRequest /></div>;

  const pendingSteps = demo.steps.filter((s) => s.status !== "Done" && s.id !== 4 && s.id !== 9 && s.id !== 10);
  const issues: { text: string; fix?: { label: string; run: () => void } }[] = [];
  if (!demo.contactVerified) issues.push({ text: `Security contact not verified (${demo.form.email})`, fix: { label: "Verify sample contact", run: () => { demo.verifyContact(); toast.success("Sample security contact marked verified"); } } });
  TEST_CASES.forEach((t) => {
    const r = demo.tests[t.id];
    if (r?.status === "Fail") issues.push({ text: `Test case ${t.id} failing: ${r.detail}`, fix: { label: "Re-run", run: () => demo.runTest(t.id) } });
  });
  const notRun = TEST_CASES.filter((t) => demo.tests[t.id]?.status === "Not run").length;
  if (notRun) issues.push({ text: `${notRun} test case${notRun > 1 ? "s" : ""} not run yet`, fix: { label: "Open test area", run: () => demo.setBuildTab("tests") } });
  pendingSteps.forEach((s) => issues.push({ text: `Checklist step ${s.id} not done: ${s.title}`, fix: { label: "Mark done", run: () => demo.setStepStatus(s.id, "Done") } }));
  const ready = demo.readyForReview;

  const runAll = async () => {
    setRunning(true);
    for (const t of TEST_CASES) { await new Promise(resolve => setTimeout(resolve, 80)); demo.runTest(t.id); }
    setRunning(false);
  };

  return (
    <div>
      <Stepper />
      <div className="mx-auto max-w-5xl px-4 py-8">
        <PageTitle eyebrow="Stages 3 & 4 · Build and test" title="Build, test and self-check" sub="Use the sandbox with fictional IDs. Nothing here touches real people's data." />
        <Tabs value={demo.buildTab} onValueChange={demo.setBuildTab}>
          <TabsList className="grid h-auto w-full grid-cols-3 rounded-md p-1 sm:w-auto sm:inline-grid">
            <TabsTrigger value="kit" className="rounded-md">Connector kit</TabsTrigger>
            <TabsTrigger value="tests" className="rounded-md">Test area</TabsTrigger>
            <TabsTrigger value="selfcheck" className="rounded-md">Self-check</TabsTrigger>
          </TabsList>

          <TabsContent value="kit" className="mt-6">
            <div className="rounded-lg border bg-card p-5">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                <div className="flex gap-1 rounded-md bg-muted p-1 w-fit" role="radiogroup" aria-label="Language">
                  {Object.keys(SNIPPETS).map((l) => (
                    <Button variant="ghost" size="sm" key={l} role="radio" aria-checked={lang === l} onClick={() => setLang(l)} className={cn("rounded-md px-4 py-1.5 text-sm font-medium", lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground")}>{l}</Button>
                  ))}
                </div>
                <Button variant="outline" className="rounded-md" onClick={() => { if (!sample) return; downloadFile(lang === "Java" ? "FaydaLinkSandbox.java" : `faydalink-sandbox.${sample.extension}`, sample.code); }}><Download className="size-4" /><span className="hidden sm:inline">Download sample</span></Button>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground"><span className="flex items-center gap-2"><Code2 className="size-4" />Local sandbox fixture · {lang}</span><Button variant="ghost" size="icon" aria-label="Copy sample code" onClick={async () => { if (!sample) return; try { await navigator.clipboard.writeText(sample.code); toast.success("Sample copied"); } catch { toast.error("Copy unavailable. Download the sample instead."); } }}><Copy /></Button></div>
              <pre className="mt-4 overflow-x-auto rounded-md bg-code p-5 text-[13px] leading-relaxed text-code-foreground"><code>{sample?.code}</code></pre>
              <p className="mt-3 text-sm text-muted-foreground">Local fictional fixtures with duplicate-request caching. Not an official SDK; no live Fayda endpoint or certificates are included.</p>
            </div>
          </TabsContent>

          <TabsContent value="tests" className="mt-6">
            <div className="rounded-lg border bg-card p-2 sm:p-4">
              <div className="flex items-center justify-between p-3">
                <p className="text-sm text-muted-foreground">{TEST_CASES.filter((t) => demo.tests[t.id]?.status === "Pass").length} of 10 passing</p>
                <Button size="sm" className="rounded-md" disabled={running} onClick={runAll}><Play className="size-4" /> {running ? "Running…" : "Run all"}</Button>
              </div>
              <Table>
                <TableHeader><TableRow><TableHead className="w-10">#</TableHead><TableHead>Test case</TableHead><TableHead>Result</TableHead><TableHead className="text-right">Action</TableHead></TableRow></TableHeader>
                <TableBody>
                  {TEST_CASES.map((t) => {
                    const r = demo.tests[t.id];
                    return (
                      <TableRow key={t.id}>
                        <TableCell className="font-medium">{t.id}</TableCell>
                        <TableCell className="min-w-40 font-medium">{t.name}</TableCell>
                        <TableCell className="min-w-48">
                          {r?.status === "Not run" ? <span className="text-sm text-muted-foreground">Not run</span> : (
                            <div>
                              <span className={cn("inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-semibold", r?.status === "Pass" ? "bg-accent text-primary" : "bg-destructive/10 text-destructive")}>
                                {r?.status === "Pass" ? <CheckCircle2 className="size-3" /> : <XCircle className="size-3" />}{r?.status}
                              </span>
                              <p className="mt-1 text-xs text-muted-foreground">{r?.detail} · {r?.ms} ms</p>
                            </div>
                          )}
                        </TableCell>
                        <TableCell className="text-right"><Button size="sm" variant="outline" className="rounded-md" disabled={running} onClick={() => demo.runTest(t.id)}>Run test</Button></TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="selfcheck" className="mt-6">
            <div className="rounded-lg border bg-card p-6">
              <div className="flex items-center gap-3">
                {ready ? <CheckCircle2 className="size-8 text-primary" /> : <AlertCircle className="size-8 text-warning" />}
                <div>
                  <h2 className="font-display text-lg font-semibold">{ready ? "All checks passed" : `${issues.length} item${issues.length > 1 ? "s" : ""} missing`}</h2>
                  <p className="text-sm text-muted-foreground">{ready ? "You're ready to submit for the production review." : "Fix these before submitting for review."}</p>
                </div>
              </div>
              {!ready && (
                <ul className="mt-5 divide-y rounded-md border">
                  {issues.map((i) => (
                    <li key={i.text} className="flex flex-wrap items-center justify-between gap-3 p-4">
                      <span className="flex min-w-0 items-start gap-2 text-sm"><XCircle className="mt-0.5 size-4 shrink-0 text-destructive" />{i.text}</span>
                      {i.fix && <Button size="sm" variant="outline" className="shrink-0 rounded-md" onClick={i.fix.run}>{i.fix.label}</Button>}
                    </li>
                  ))}
                </ul>
              )}
              <Button size="lg" className="mt-6 rounded-md" disabled={!ready} onClick={() => { demo.submitForReview(); nav({ to: "/go-live" }); }}>Submit for review</Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
