import { reviewReady, testOutcome } from "./onboarding-rules";
import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type Owner = "Institution" | "ID team";
export type Status = "Not started" | "In progress" | "Done";
export type QuizKey = "security" | "testEnv" | "techLead" | "gateway" | "legal";

export interface Step {
  id: number;
  title: string;
  owner: Owner;
  estimate: string;
  why: string;
  status: Status;
  quizKey?: QuizKey;
}

export interface TestResult {
  status: "Not run" | "Pass" | "Fail";
  detail: string;
  ms?: number;
}

export interface Escalation {
  id: number;
  question: string;
  institution: string;
  askedAt: string;
  answer?: string;
}

export interface FormData {
  name: string;
  type: string;
  coreSystem: string;
  dailyChecks: string;
  email: string;
}

export const QUIZ: { key: QuizKey; label: string }[] = [
  { key: "security", label: "Do you have a written information security policy?" },
  { key: "testEnv", label: "Do you have a test (staging) environment ready?" },
  { key: "techLead", label: "Have you designated a technical lead for this integration?" },
  { key: "gateway", label: "Do you route external calls through an API gateway?" },
  { key: "legal", label: "Have you completed the data-sharing legal agreement?" },
];

export const TEST_CASES = [
  { id: 1, name: "Verify identity (exact match)", pass: "200 OK · match=true · score 0.98" },
  { id: 2, name: "Failed match (wrong date of birth)", pass: "200 OK · match=false handled correctly" },
  { id: 3, name: "Unknown ID number", pass: "404 mapped to 'ID not found' message" },
  { id: 4, name: "Request timeout (>5s)", pass: "Client aborted at 5.0s, user shown retry" },
  { id: 5, name: "Invalid OTP", pass: "401 handled, attempts counter shown" },
  { id: 6, name: "Expired access token", pass: "Token refreshed automatically" },
  { id: 7, name: "Retry with idempotency key", pass: "Duplicate request returned cached result", fail: "Duplicate charge risk: Idempotency-Key header missing" },
  { id: 8, name: "Rate limit (429)", pass: "Backoff applied: 1s, 2s, 4s" },
  { id: 9, name: "Consent revoked", pass: "Data purged, 403 respected" },
  { id: 10, name: "mTLS certificate check", pass: "Handshake OK, cert valid until 2027-11-30" },
];

export function buildSteps(quiz: Record<QuizKey, boolean>): Step[] {
  const base: Omit<Step, "status">[] = [
    { id: 1, title: "Sign the data-sharing agreement", owner: "Institution", estimate: "2 days", why: "No live data can flow until the legal basis is in place.", quizKey: "legal" },
    { id: 2, title: "Upload your security policy", owner: "Institution", estimate: "1 day", why: "Proves personal data is protected end to end.", quizKey: "security" },
    { id: 3, title: "Name a technical lead", owner: "Institution", estimate: "2 hours", why: "One accountable person cuts back-and-forth by half.", quizKey: "techLead" },
    { id: 4, title: "Verify the security contact", owner: "ID team", estimate: "4 hours", why: "We need someone reachable if a key leaks or abuse is detected." },
    { id: 5, title: "Issue sandbox credentials", owner: "ID team", estimate: "1 day", why: "Lets you test with fictional IDs without touching real people." },
    { id: 6, title: "Prepare a test environment", owner: "Institution", estimate: "1 day", why: "Keeps experiments away from your live customers.", quizKey: "testEnv" },
    { id: 7, title: "Configure API gateway and mTLS", owner: "Institution", estimate: "1 day", why: "Mutual TLS ensures only your servers can call the ID system.", quizKey: "gateway" },
    { id: 8, title: "Integrate the connector kit", owner: "Institution", estimate: "2 days", why: "Ready-made code avoids the most common integration bugs." },
    { id: 9, title: "Pass all 10 test cases", owner: "Institution", estimate: "1 day", why: "Covers failures and timeouts, not just the happy path." },
    { id: 10, title: "Production readiness review", owner: "ID team", estimate: "1 day", why: "A final check so go-live is a non-event." },
  ];
  return base.map((s) => ({ ...s, status: s.quizKey && quiz[s.quizKey] ? "Done" : "Not started" }));
}

const SEED_ESCALATIONS: Escalation[] = [
  { id: 1, question: "Can we cache verification results for 24 hours?", institution: "Abay Microfinance", askedAt: "Nov 27, 10:12" },
  { id: 2, question: "Do you support IPv6-only egress?", institution: "Tana Wallet", askedAt: "Nov 28, 14:40" },
  { id: 3, question: "Is batch verification available for payroll?", institution: "Entoto Public Services", askedAt: "Nov 29, 09:05" },
];

const emptyQuiz: Record<QuizKey, boolean> = { security: false, testEnv: false, techLead: false, gateway: false, legal: false };

function useDemoState() {
  const [form, setForm] = useState<FormData>({ name: "", type: "", coreSystem: "", dailyChecks: "", email: "" });
  const [quiz, setQuiz] = useState<Record<QuizKey, boolean>>(emptyQuiz);
  const [steps, setSteps] = useState<Step[]>([]);
  const [tests, setTests] = useState<Record<number, TestResult>>(() =>
    Object.fromEntries(TEST_CASES.map((t) => [t.id, { status: "Not run", detail: "" }])),
  );
  const [test7Runs, setTest7Runs] = useState(0);
  const [contactVerified, setContactVerified] = useState(false);
  const [escalations, setEscalations] = useState<Escalation[]>(SEED_ESCALATIONS);
  const [submittedForReview, setSubmitted] = useState(false);
  const [approved, setApproved] = useState(false);
  const [extraDays, setExtraDays] = useState(0);
  const [buildTab, setBuildTab] = useState("kit");

  const submitRequest = (f: FormData, q: Record<QuizKey, boolean>) => {
    reset();
    setForm(f);
    setQuiz(q);
    setSteps(buildSteps(q));
  };

  const setStepStatus = (id: number, status: Status) => {
    setSteps((s) => s.map((x) => (x.id === id ? { ...x, status } : x)));
    if (status !== "Done") { setSubmitted(false); setApproved(false); }
  };

  const runTest = (id: number) => {
    const tc = TEST_CASES.find((t) => t.id === id);
    if (!tc) return;
    let fail = false;
    if (id === 7) {
      fail = testOutcome(id, test7Runs) === "Fail";
      setTest7Runs((n) => n + 1);
    }
    setTests((t) => ({
      ...t,
      [id]: { status: fail ? "Fail" : "Pass", detail: fail ? (tc.fail ?? "") : tc.pass, ms: 120 + ((id * 137) % 600) },
    }));
  };

  const verifyContact = () => {
    setContactVerified(true);
    setStepStatus(4, "Done");
  };

  const escalate = (question: string) =>
    setEscalations((e) => [
      { id: Date.now(), question, institution: form.name || "Your institution", askedAt: "Just now" },
      ...e,
    ]);

  const readyForReview = reviewReady(steps, tests, contactVerified);
  const submitForReview = () => { if (!readyForReview) return; setStepStatus(9, "Done"); setSubmitted(true); };
  const approve = () => { if (!readyForReview || !submittedForReview) return; setStepStatus(10, "Done"); setApproved(true); };
  const answerEscalation = (id: number, answer: string) => {
    if (!answer.trim()) return;
    setEscalations(e => e.map(x => x.id === id ? { ...x, answer: answer.trim() } : x));
  };
  const loadSample = () => submitRequest({ name: "Entoto Savings Bank", type: "Bank", coreSystem: "Temenos T24", dailyChecks: "1,000 – 10,000", email: "security@entoto-bank.example" }, { security: true, testEnv: true, techLead: true, gateway: false, legal: false });

  const doneCount = steps.filter((s) => s.status === "Done").length;
  const allTestsPass = TEST_CASES.every((t) => tests[t.id]?.status === "Pass");
  // Simulated calendar: starts at day 1 and grows as work is completed.
  const daysElapsed = steps.length === 0 ? 0 : 1 + Math.round(doneCount * 0.5) + (allTestsPass ? 1 : 0) + extraDays;

  const reset = () => {
    setForm({ name: "", type: "", coreSystem: "", dailyChecks: "", email: "" });
    setQuiz(emptyQuiz);
    setSteps([]);
    setTests(Object.fromEntries(TEST_CASES.map((t) => [t.id, { status: "Not run", detail: "" }])));
    setTest7Runs(0);
    setContactVerified(false);
    setSubmitted(false);
    setApproved(false);
    setExtraDays(0);
    setBuildTab("kit");
  };

  return {
    form, quiz, steps, tests, contactVerified, escalations, submittedForReview, approved, daysElapsed, doneCount, allTestsPass, buildTab,
    readyForReview, submitForReview, approve, answerEscalation, loadSample,
    setBuildTab, submitRequest, setStepStatus, runTest, verifyContact, escalate, setSubmitted, setApproved, setExtraDays, reset,
  };
}

type DemoCtx = ReturnType<typeof useDemoState>;
const Ctx = createContext<DemoCtx | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const state = useDemoState();
  const value = useMemo(() => state, [state]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useDemo() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useDemo must be inside DemoProvider");
  return c;
}
