import { useState, useRef, useEffect } from "react";
import { MessageCircle, Send, X, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDemo } from "@/lib/demo-store";

const FAQ = [
  { q: "How long does onboarding take?", k: ["how long", "duration", "days", "take"], a: "Most institutions go live in 5 to 7 days when the readiness items are in place. The national average today is 14 days.", step: 10 },
  { q: "What is the data-sharing agreement?", k: ["agreement", "legal", "contract", "sign"], a: "It is a standard template defining what data you may request and how long you may keep it. You can sign it digitally in under an hour.", step: 1 },
  { q: "What should my security policy include?", k: ["security policy", "policy"], a: "Access control, encryption at rest and in transit, incident response, and a data-retention schedule. A 2-page summary is enough.", step: 2 },
  { q: "How do I get sandbox credentials?", k: ["sandbox", "credential", "api key", "client id"], a: "The ID team issues a client ID and test certificate within one working day of your technical lead being named.", step: 5 },
  { q: "Why do you need mTLS?", k: ["mtls", "tls", "certificate", "gateway"], a: "Mutual TLS proves the call comes from your servers. Configure it on your API gateway using the certificate in the connector kit.", step: 7 },
  { q: "Which languages does the connector kit support?", k: ["language", "java", "python", "node", "sdk", "kit"], a: "Java, Python and Node.js. Each kit includes retries, timeouts and idempotency built in.", step: 8 },
  { q: "Why is test case 7 failing?", k: ["test 7", "case 7", "idempotency", "failing", "fail"], a: "Test 7 checks retries. Add an Idempotency-Key header to every verification request, then run it again.", step: 9 },
  { q: "Who is the security contact?", k: ["security contact", "contact", "verify email"], a: "A person we can reach 24/7 if your keys leak. We send them a one-time code to verify the address.", step: 4 },
  { q: "What test IDs can I use?", k: ["test id", "fictional", "sample id", "test data"], a: "Use the 20 fictional IDs in the sandbox guide, for example 1000-0000-0001. Never use real people's IDs in testing.", step: 6 },
  { q: "What happens at the production review?", k: ["review", "production", "go live", "go-live", "approve"], a: "The ID team checks your self-check report and test logs, then switches your credentials to production, usually same day.", step: 10 },
];

type Msg = { from: "bot" | "user"; text: string; source?: number; unknown?: string; escalated?: boolean };

function answer(text: string) {
  const t = text.toLowerCase();
  let best: (typeof FAQ)[number] | undefined;
  let score = 0;
  for (const f of FAQ) {
    const s = f.k.filter((k) => t.includes(k)).reduce((a, k) => a + k.length, 0);
    if (s > score) { score = s; best = f; }
  }
  return best;
}

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: "Hi! I can answer common onboarding questions. Try one below or type your own." }]);
  const { escalate } = useDemo();
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => end.current?.scrollIntoView({ behavior: "smooth" }), [msgs, open]);

  const ask = (q: string) => {
    if (!q.trim()) return;
    const hit = answer(q);
    setMsgs((m) => [...m, { from: "user", text: q }, hit ? { from: "bot", text: hit.a, source: hit.step } : { from: "bot", text: "I'm not sure. Send to an engineer?", unknown: q }]);
    setInput("");
  };

  return (
    <>
      {open && (
        <div className="fixed inset-x-3 bottom-24 z-50 flex max-h-[70vh] flex-col overflow-hidden rounded-3xl border bg-card shadow-elegant sm:inset-x-auto sm:right-6 sm:w-96" role="dialog" aria-label="Onboarding assistant">
          <div className="flex items-center justify-between bg-primary px-4 py-3 text-primary-foreground">
            <div className="flex items-center gap-2 font-semibold"><Bot className="size-5" /> Onboarding assistant</div>
            <button onClick={() => setOpen(false)} aria-label="Close assistant"><X className="size-5" /></button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {msgs.map((m, i) => (
              <div key={i} className={m.from === "user" ? "flex justify-end" : "flex"}>
                <div className={m.from === "user" ? "max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-3 py-2 text-sm text-primary-foreground" : "max-w-[85%] rounded-2xl rounded-bl-sm bg-muted px-3 py-2 text-sm"}>
                  <p>{m.text}</p>
                  {m.source && <p className="mt-1.5 text-xs font-medium text-primary">Source: Checklist step {m.source}</p>}
                  {m.unknown && (
                    <Button size="sm" className="mt-2" disabled={m.escalated} onClick={() => { escalate(m.unknown!); setMsgs((all) => all.map((x, j) => (j === i ? { ...x, escalated: true } : x))); }}>
                      {m.escalated ? "Sent to engineers ✓" : "Send to an engineer"}
                    </Button>
                  )}
                </div>
              </div>
            ))}
            {msgs.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {FAQ.slice(0, 5).map((f) => (
                  <button key={f.q} onClick={() => ask(f.q)} className="rounded-full border bg-background px-3 py-1 text-xs hover:border-primary hover:text-primary">{f.q}</button>
                ))}
              </div>
            )}
            <div ref={end} />
          </div>
          <form className="flex gap-2 border-t p-3" onSubmit={(e) => { e.preventDefault(); ask(input); }}>
            <Input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask a question…" aria-label="Your question" />
            <Button type="submit" size="icon" aria-label="Send"><Send className="size-4" /></Button>
          </form>
        </div>
      )}
      <button onClick={() => setOpen((o) => !o)} aria-label="Open assistant" className="fixed bottom-6 right-6 z-50 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-elegant transition-transform hover:scale-105">
        {open ? <X className="size-6" /> : <MessageCircle className="size-6" />}
      </button>
    </>
  );
}
