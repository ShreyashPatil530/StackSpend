# Development Log - StackSpend AI

## Day 1 — 2024-05-01
**Hours worked**: 8
**What I did**: Initialized project with Next.js 15. Set up Tailwind and shadcn/ui. Created the core Audit Engine logic.
**What I learned**: Next.js 15's new caching behavior for Fetch API requires explicit `force-dynamic` for AI routes.
**Blockers**: None.
**Plan for tomorrow**: Build the multi-step audit form.

## Day 2 — 2024-05-02
**Hours worked**: 7
**What I did**: Implemented Zustand for state persistence. Built the Tool Input Form with validation.
**What I learned**: localStorage persistence in Zustand can lead to hydration mismatches; fixed with a custom `useHasMounted` hook.
**Blockers**: Hydration errors.
**Plan for tomorrow**: Design the results dashboard.

## Day 3 — 2024-05-03
**Hours worked**: 9
**What I did**: Designed the dashboard UI. Integrated Recharts for cost visualization.
**What I learned**: Recharts needs `ResponsiveContainer` to behave correctly in grid layouts.
**Blockers**: Layout shifting with charts.
**Plan for tomorrow**: Integrate OpenRouter for AI summaries.

## Day 4 — 2024-05-04
**Hours worked**: 6
**What I did**: Set up OpenRouter API. Wrote the prompt for the financial auditor persona.
**What I learned**: GPT-4o-mini is significantly faster for structured summaries than larger models.
**Blockers**: OpenRouter latency spikes.
**Plan for tomorrow**: Set up Supabase and Resend.

## Day 5 — 2024-05-05
**Hours worked**: 8
**What I did**: Integrated Supabase for data persistence. Set up Resend for email notifications.
**What I learned**: Resend's `onboarding@resend.dev` is great for testing but needs domain verification for production.
**Blockers**: Supabase RLS policy debugging.
**Plan for tomorrow**: Write tests and clean up types.

## Day 6 — 2024-05-06
**Hours worked**: 7
**What I did**: Wrote unit tests for the audit engine using Vitest. Refined the mobile UI.
**What I learned**: Testing deterministic logic is much easier than testing AI-generated outputs.
**Blockers**: None.
**Plan for tomorrow**: Final documentation and deployment.

## Day 7 — 2024-05-07
**Hours worked**: 10
**What I did**: Wrote all GTM, Economics, and Architecture docs. Final polish on landing page animations. Deployed to Vercel.
**What I learned**: Framer Motion's `layout` prop is magical for list reordering.
**Blockers**: Last minute CSS bug on Safari.
**Plan for tomorrow**: Launch on Product Hunt!
