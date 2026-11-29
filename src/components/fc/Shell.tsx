import { Link } from "@tanstack/react-router";
import { Fingerprint } from "lucide-react";
import type { ReactNode } from "react";
import { Assistant } from "./Assistant";

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-30 border-b bg-card/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
          <Link to="/" className="flex min-w-0 items-center gap-2 font-semibold">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Fingerprint className="size-5" />
            </span>
            <span className="truncate font-display text-lg tracking-tight">FaydaConnect <span className="text-primary">Demo</span></span>
          </Link>
          <nav className="flex shrink-0 items-center gap-1 rounded-full bg-muted p-1 text-sm">
            <Link to="/" activeOptions={{ exact: true }} className="rounded-full px-3 py-1.5 text-muted-foreground" activeProps={{ className: "bg-card text-foreground shadow-xs" }}>Portal</Link>
            <Link to="/team" className="rounded-full px-3 py-1.5 text-muted-foreground" activeProps={{ className: "bg-card text-foreground shadow-xs" }}>Team view</Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t bg-card">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row">
          <p>FaydaConnect Demo · An independent concept, not an official product.</p>
          <span className="rounded-full border border-primary/30 bg-accent px-3 py-1 text-xs font-medium text-primary">Concept demo, sample data</span>
        </div>
      </footer>
      <Assistant />
    </div>
  );
}

export function PageTitle({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mb-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary">{eyebrow}</p>
      <h1 className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
      {sub && <p className="mt-2 max-w-2xl text-muted-foreground">{sub}</p>}
    </div>
  );
}
