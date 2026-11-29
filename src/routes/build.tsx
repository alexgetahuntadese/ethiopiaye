import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AlertCircle, CheckCircle2, Download, Play, XCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Stepper } from "@/components/fc/Stepper";
import { PageTitle } from "@/components/fc/Shell";
import { NeedRequest } from "@/components/fc/NeedRequest";
import { TEST_CASES, useDemo } from "@/lib/demo-store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/build")({
  head: () => ({
    meta: [
      { title: "Build and test · FaydaConnect Demo" },
      { name: "description", content: "Connector kits, sandbox test cases and a self-check before review." },
      { property: "og:title", content: "Build and test · FaydaConnect Demo" },
      { property: "og:description", content: "Stages 3 and 4: build, test and self-check." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BuildPage,
});

const SNIPPETS: Record<string, string> = {
  Java: `FaydaClient client = FaydaClient.builder()
    .clientId(System.getenv("FAYDA_CLIENT_ID"))
    .certificate(Path.of("certs/sandbox.p12"))
    .timeout(Duration.ofSeconds(5))
    .build();

VerifyResult r = client.verify(VerifyRequest.builder()
    .idNumber("1000-0000-0001")
    .dateOfBirth("1990-01-15")
    .idempotencyKey(UUID.randomUUID().toString())
    .build());

System.out.println(r.isMatch() ? "Verified" : "No match");`,
  Python: `from fayda_connect import FaydaClient

client = FaydaClient(
    client_id=os.environ["FAYDA_CLIENT_ID"],
    cert="certs/sandbox.pem",
    timeout=5,
)

result = client.verify(
    id_number="1000-0000-0001",
    date_of_birth="1990-01-15",
    idempotency_key=str(uuid.uuid4()),
)
print("Verified" if result.match else "No match")`,
  Node: `import { FaydaClient } from "@fayda-demo/connect";

const client = new FaydaClient({
  clientId: process.env.FAYDA_CLIENT_ID,
  cert: "certs/sandbox.pem",
  timeoutMs: 5000,
});

const result = await client.verify({
  idNumber: "1000-0000-0001",
  dateOfBirth: "1990-01-15",
  idempotencyKey: crypto.randomUUID(),
});
console.log(result.match ? "Verified" : "No match");`,
};

function BuildPage() {
  const demo = useDemo();
  const nav = useNavigate();
  const [lang, setLang] = useState("Python");
  if (!demo.steps.length) return <div><Stepper /><NeedRequest /></div>;

  const pendingSteps = demo.steps.filter((s) => s.status !== "Done" && s.id !== 4 && s.id !== 9 && s.id !== 10);
  const issues: { text: string; fix?: { label: string; run: () => void } }[] = [];
  if (!demo.contactVerified) issues.push({ text: `Security contact not verified (${demo.form.email})`, fix: { label: "Send code and verify", run: () => { demo.verifyContact(); toast.success("Security contact verified"); } } });
  TEST_CASES.forEach((t) => {
    const r = demo.tests[t.id];
    if (r?.status === "Fail") issues.push({ text: `Test case ${t.id} failing: ${r.detail}`, fix: { label: "Re-run", run: () => demo.runTest(t.id) } });
  });
  const notRun = TEST_CASES.filter((t) => demo.tests[t.id]?.status === "Not run").length;
  if (notRun) issues.push({ text: `${notRun} test case${notRun > 1 ? "s" : ""} not run yet`, fix: { label: "Open test area", run: () => demo.setBuildTab("tests") } });
  pendingSteps.forEach((s) => issues.push({ text: `Checklist step ${s.id} not done: ${s.title}`, fix: { label: "Mark done", run: () => demo.setStepStatus(s.id, "Done") } }));
  const ready = issues.length === 0;

  const runAll = () => TEST_CASES.forEach((t) => demo.runTest(t.id));

  return (
    <div>
      <Stepper />
      <div className="mx-auto max-w-5xl px-4 py-8">
        <PageTitle eyebrow="Stages 3 & 4 · Build and test" title="Build, test and self-check" sub="Use the sandbox with fictional IDs. Nothing here touches real people's data." />
        <Tabs value={demo.buildTab} onValueChange={demo.setBuildTab}>
          <TabsList className="grid h-auto w-full grid-cols-3 rounded-full p-1 sm:w-auto sm:inline-grid">
            <TabsTrigger value="kit" className="rounded-full">Connector kit</TabsTrigger>
            <TabsTrigger value="tests" className="rounded-full">Test area</TabsTrigger>
            <TabsTrigger value="selfcheck" className="rounded-full">Self-check</TabsTrigger>
          </TabsList>

          <TabsContent value="kit" className="mt-6">
            <div className="rounded-3xl border bg-card p-5">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                <div className="flex gap-1 rounded-full bg-muted p-1 w-fit" role="radiogroup" aria-label="Language">
                  {Object.keys(SNIPPETS).map((l) => (
                    <button key={l} role="radio" aria-checked={lang === l} onClick={() => setLang(l)} className={cn("rounded-full px-4 py-1.5 text-sm font-medium", lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground")}>{l}</button>
                  ))}
                </div>
                <Button variant="outline" className="rounded-full" onClick={() => toast.success(`fayda-connect-${lang.toLowerCase()}-v2.1.zip downloaded (demo)`)}><Download className="size-4" /><span className="hidden sm:inline">Download kit</span></Button>
              </div>
              <pre className="mt-4 overflow-x-auto rounded-2xl bg-code p-5 text-[13px] leading-relaxed text-code-foreground"><code>{SNIPPETS[lang]}</code></pre>
              <p className="mt-3 text-sm text-muted-foreground">Includes retries, 5-second timeouts, idempotency keys and a sandbox certificate.</p>
            </div>
          </TabsContent>

          <TabsContent value="tests" className="mt-6">
            <div className="rounded-3xl border bg-card p-2 sm:p-4">
              <div className="flex items-center justify-between p-3">
                <p className="text-sm text-muted-foreground">{TEST_CASES.filter((t) => demo.tests[t.id]?.status === "Pass").length} of 10 passing</p>
                <Button size="sm" className="rounded-full" onClick={runAll}><Play className="size-4" /> Run all</Button>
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
                              <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold", r?.status === "Pass" ? "bg-accent text-primary" : "bg-destructive/10 text-destructive")}>
                                {r?.status === "Pass" ? <CheckCircle2 className="size-3" /> : <XCircle className="size-3" />}{r?.status}
                              </span>
                              <p className="mt-1 text-xs text-muted-foreground">{r?.detail} · {r?.ms} ms</p>
                            </div>
                          )}
                        </TableCell>
                        <TableCell className="text-right"><Button size="sm" variant="outline" className="rounded-full" onClick={() => demo.runTest(t.id)}>Run test</Button></TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="selfcheck" className="mt-6">
            <div className="rounded-3xl border bg-card p-6">
              <div className="flex items-center gap-3">
                {ready ? <CheckCircle2 className="size-8 text-primary" /> : <AlertCircle className="size-8 text-warning" />}
                <div>
                  <h2 className="font-display text-lg font-semibold">{ready ? "All checks passed" : `${issues.length} item${issues.length > 1 ? "s" : ""} missing`}</h2>
                  <p className="text-sm text-muted-foreground">{ready ? "You're ready to submit for the production review." : "Fix these before submitting for review."}</p>
                </div>
              </div>
              {!ready && (
                <ul className="mt-5 divide-y rounded-2xl border">
                  {issues.map((i) => (
                    <li key={i.text} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-4">
                      <span className="flex min-w-0 items-start gap-2 text-sm"><XCircle className="mt-0.5 size-4 shrink-0 text-destructive" />{i.text}</span>
                      {i.fix && <Button size="sm" variant="outline" className="shrink-0 rounded-full" onClick={i.fix.run}>{i.fix.label}</Button>}
                    </li>
                  ))}
                </ul>
              )}
              <Button size="lg" className="mt-6 rounded-full" disabled={!ready} onClick={() => { demo.setStepStatus(9, "Done"); demo.setSubmitted(true); nav({ to: "/go-live" }); }}>Submit for review</Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
