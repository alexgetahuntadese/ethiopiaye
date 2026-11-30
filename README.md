# FaydaLink

Build a clickable web prototype called "FaydaConnect Demo": a self-service onboarding portal that helps an institution (bank, wallet provider, government agency) connect to a national digital ID system in days instead of weeks. Inspired by Singapore Myinfo's approach of publishing the full checklist up front. This is an independent concept demo, not an official product. Show a small "Concept demo, sample data" badge in the footer. Use fictional sample data only.



DESIGN

Clean, modern, trustworthy fintech look. Deep teal and white, rounded cards, clear typography, mobile friendly. English UI.



PAGES



1. Landing page

- Headline: "Connect to the national ID system in days, not weeks."

- Three stat cards: "14 days today", "Goal: under 7 days", "150+ institutions connected".

- Button: "Start onboarding".



2. Request form (stage 1)

- Fields: institution name, type (Bank, Wallet provider, Government agency, Other), core system used, expected daily checks (dropdown), security contact email.

- Short readiness quiz (5 yes/no questions: has security policy, has test environment, has designated technical lead, uses API gateway, completed legal agreement).



3. Personal checklist (stage 2)

- Generated from the answers. Show 8 to 10 steps, each with: title, owner (Institution / ID team), estimated time, status (Not started / In progress / Done), and a short "why this matters" line.

- Progress bar at the top and a "Days elapsed" counter.

- Steps the quiz marked ready start as Done.



4. Build and test (stages 3 and 4)

- Tabs: "Connector kit", "Test area", "Self-check".

- Connector kit: pick a language (Java, Python, Node) and show a sample code snippet plus a download button (fake).

- Test area: a table of 10 test cases (verify identity, failed match, timeout, etc.) with a "Run test" button that returns Pass or Fail with sample results.

- Self-check: a validator that lists missing items (for example "Security contact not verified", "Test case 7 failing") and blocks the "Submit for review" button until everything passes.



5. Assistant (floating chat button on every page)

- Chat panel that answers sample questions from a small built-in FAQ (use 10 fictional Q&As about onboarding).

- Every answer shows a "Source: Checklist step X" line.

- If the question is not in the FAQ, show "I'm not sure. Send to an engineer?" with a button that adds it to an escalation list.



6. Go-live page (stage 5)

- Review summary and an "Approved, go live" confirmation screen with the total days taken compared with 14.



7. Team dashboard (separate tab: "Team view")

- Table of 6 fictional institutions with their stage, days in the current stage, and a "Stuck" flag if over 3 days.

- Bar chart of average days per stage.

- Four metric cards: average days to go-live vs 14, share complete the first time, questions per partner, average answer time.

- List of escalated questions.



BEHAVIOUR

- Use local state only. No backend and no login required.

- Seed sample institutions and data so every screen looks real.

- Smooth stage navigation with a stepper at the top (Request, Checklist, Build, Self-check, Go-live).

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://ethiopiaye.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/935fef1e-3eed-43b5-af8a-6592e49986c5).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
