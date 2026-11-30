export const PARTNERS = [
  { name: 'Entoto Savings Bank', type: 'Bank', initials: 'ES', stage: 'Build', days: 2, progress: 60, owner: 'Hana T.' },
  { name: 'Tana Wallet', type: 'Wallet provider', initials: 'TW', stage: 'Self-check', days: 5, progress: 80, owner: 'Dawit M.' },
  { name: 'Abay Microfinance', type: 'Bank', initials: 'AM', stage: 'Checklist', days: 4, progress: 30, owner: 'Hana T.' },
  { name: 'Entoto Public Services', type: 'Government agency', initials: 'EP', stage: 'Request', days: 1, progress: 10, owner: 'Sara B.' },
  { name: 'Lalibela Pay', type: 'Wallet provider', initials: 'LP', stage: 'Go-live', days: 1, progress: 95, owner: 'Sara B.' },
  { name: 'Simien Cooperative Bank', type: 'Bank', initials: 'SC', stage: 'Build', days: 3, progress: 55, owner: 'Dawit M.' },
];
export const STAGE_AVG = [
  { stage: 'Request', days: 0.8, baseline: 2 }, { stage: 'Checklist', days: 2.1, baseline: 4 },
  { stage: 'Build', days: 2.6, baseline: 5 }, { stage: 'Self-check', days: 1.2, baseline: 2 }, { stage: 'Go-live', days: 0.7, baseline: 1 },
];
export const WEEKLY = [
  { week: 1, partners: 2, days: 10.2, firstTime: 50, questions: 6.5, minutes: 82 },
  { week: 2, partners: 3, days: 9.1, firstTime: 57, questions: 5.8, minutes: 64 },
  { week: 3, partners: 4, days: 8.3, firstTime: 62, questions: 4.9, minutes: 51 },
  { week: 4, partners: 6, days: 7.4, firstTime: 68, questions: 4.2, minutes: 38 },
];
