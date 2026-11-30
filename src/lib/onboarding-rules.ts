import type { Step, TestResult } from './demo-store';

export const BASELINE_DAYS = 14;
export const PILOT_WEEKS = 12;
export const TARGET_DAYS = 7;
export const isStuck = (days: number) => days > 3;
export function reviewReady(steps: Step[], tests: Record<number, TestResult>, contactVerified: boolean) {
  return steps.length === 10 && contactVerified && steps.every(s => s.id === 9 || s.id === 10 || s.status === 'Done') && Array.from({ length: 10 }, (_, i) => i + 1).every(id => tests[id]?.status === 'Pass');
}
export function testOutcome(id: number, retryRuns: number): 'Pass' | 'Fail' {
  return id === 7 && retryRuns === 0 ? 'Fail' : 'Pass';
}
