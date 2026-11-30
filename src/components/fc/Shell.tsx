import { Link, useRouterState } from '@tanstack/react-router';
import { ArrowUpRight, LayoutDashboard, Route as RouteIcon, Users, ChartNoAxesCombined, Link2, ShieldCheck, ChevronRight, FlaskConical } from 'lucide-react';
import type { ReactNode } from 'react';
import { Assistant } from './Assistant';
import { useDemo } from '@/lib/demo-store';

const NAV = [
  { to: '/' as const, label: 'Overview', icon: LayoutDashboard },
  { to: '/request' as const, label: 'My onboarding', icon: RouteIcon },
  { to: '/team' as const, label: 'Partner pipeline', icon: Users },
  { to: '/pilot' as const, label: 'Pilot scorecard', icon: ChartNoAxesCombined },
];

export function Shell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: s => s.location.pathname });
  const { form } = useDemo();
  const onboarding = ['/request', '/checklist', '/build', '/go-live'].includes(path);
  const page = onboarding ? 'My onboarding' : NAV.find(n => n.to === path)?.label ?? 'Workspace';
  return (
    <div className="min-h-screen bg-background lg:pl-60">
      <aside className="sidebar fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r bg-card lg:flex">
        <Link to="/" className="flex h-24 items-center gap-2.5 px-7"><span className="brand-mark"><Link2 className="size-6" /></span><span className="font-display text-2xl font-bold">Fayda<span className="text-primary">Link</span><span className="mt-0.5 block font-sans text-[10px] font-medium uppercase tracking-widest text-muted-foreground">Partner workspace</span></span></Link>
        <div className="px-5 pb-6 pt-4"><p className="px-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Workspace</p><nav className="mt-3 space-y-1.5" aria-label="Main navigation">{NAV.map(n => <Link key={n.to} to={n.to} className={`flex items-center gap-3 rounded-md px-3 py-3 text-sm font-medium transition-colors ${path === n.to || n.to === '/request' && onboarding ? 'bg-accent text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}><n.icon className="size-[18px]" />{n.label}{n.to === '/team' && <span className="ml-auto rounded bg-muted px-1.5 text-[10px] text-muted-foreground">6</span>}</Link>)}</nav></div>
        <div className="mx-7 border-t pt-6"><p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Environment</p><div className="mt-3 flex items-center gap-2 text-sm"><span className="size-1.5 rounded-full bg-primary" /> Sandbox <span className="ml-auto text-xs text-muted-foreground">Active</span></div><div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground"><ShieldCheck className="size-4" /> Fictional identities only</div></div>
        <div className="mt-auto px-7 pb-6"><div className="border-t pt-5"><p className="text-xs font-semibold">Built for the Fayda ecosystem</p><p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">Challenge 02 · Institution onboarding</p><Link to="/pilot" className="mt-3 flex items-center gap-1 text-xs font-medium text-primary">View the pilot <ArrowUpRight className="size-3" /></Link></div><div className="mt-7 flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-md bg-secondary text-sm font-semibold">ES</span><div className="min-w-0"><p className="truncate text-xs font-semibold">{form.name || 'Partner workspace'}</p><p className="text-[11px] text-muted-foreground">Demo session</p></div></div></div>
      </aside>
      <header className="sticky top-0 z-30 border-b bg-card/95 backdrop-blur">
        <div className="flex h-[68px] items-center justify-between gap-3 px-5 sm:px-8"><div className="hidden items-center gap-2 text-xs text-muted-foreground lg:flex"><span>Workspace</span><ChevronRight className="size-3" /><span className="font-medium text-foreground">{page}</span></div><Link to="/" className="flex items-center gap-2 font-display text-xl font-bold lg:hidden"><span className="brand-mark !size-8"><Link2 className="size-5" /></span>FaydaLink</Link><div className="flex items-center gap-4"><span className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium text-muted-foreground"><FlaskConical className="size-3" />Sandbox</span><span className="hidden text-xs text-muted-foreground sm:inline">Pilot cohort 01</span><span className="flex size-8 items-center justify-center rounded-full bg-secondary text-xs font-semibold">AG</span></div></div>
        <nav aria-label="Mobile navigation" className="grid grid-cols-4 border-t px-2 lg:hidden">{NAV.map(n => <Link key={n.to} to={n.to} className={`flex min-w-0 flex-col items-center gap-1 px-1 py-2.5 text-[10px] ${path === n.to || n.to === '/request' && onboarding ? 'text-primary' : 'text-muted-foreground'}`}><n.icon className="size-4" /><span>{n.label}</span></Link>)}</nav>
      </header>
      <div role="note" className="flex items-center gap-2 border-b border-warning/30 bg-warning/10 px-5 py-2.5 text-xs text-foreground sm:px-8">
        <FlaskConical className="size-4 shrink-0 text-warning-foreground" />
        <p><span className="font-semibold">Independent concept demo.</span> Uses fictional sample data and is not an official Fayda service.</p>
      </div>
      <main className="mx-auto min-h-[calc(100vh-150px)] max-w-[1440px]">{children}</main>
      <footer className="mx-5 flex flex-wrap items-center justify-between gap-3 border-t py-5 text-[11px] text-muted-foreground sm:mx-8"><p>© 2026 FaydaLink · Independent concept, not an official Fayda product.</p><span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-warning" />Concept demo, sample data</span></footer>
      <Assistant />
    </div>
  );
}

export function PageTitle({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return <div className="mb-7"><p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-primary">{eyebrow}</p><h1 className="font-display text-2xl font-bold sm:text-3xl">{title}</h1>{sub && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{sub}</p>}</div>;
}
