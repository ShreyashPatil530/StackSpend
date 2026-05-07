# System Architecture - StackSpend AI

## Overview

StackSpend is built as a highly performant, serverless Next.js application. It prioritizes deterministic accuracy for financial calculations while leveraging AI for qualitative insights.

## System Flow

```mermaid
graph TD
    A[User] --> B[Landing Page]
    B --> C[Audit Form]
    C --> D[Zustand Store]
    D --> E[Audit Engine - Deterministic]
    E --> F[Results Dashboard]
    F --> G[OpenRouter API - AI Summary]
    F --> H[Resend - Email Report]
    F --> I[Supabase - Persistence]
    I --> J[Public Share Link]
```

## Core Components

### 1. The Audit Engine (`/src/lib/audit-engine.ts`)
The heart of the application. Unlike "AI-first" tools that might hallucinate numbers, StackSpend uses hardcoded business rules and current pricing constants to ensure $100% financial accuracy.

### 2. State Management
We use **Zustand** with `persist` middleware. This ensures that if a user refreshes their browser mid-audit, their data remains intact without requiring a database save until the final submission.

### 3. Database Schema
Supabase (PostgreSQL) stores finalized audits. 
- **RLS (Row Level Security)**: Ensures that public share links only show necessary data while protecting internal audit metadata.

### 4. AI Integration
We use **OpenRouter** to access `openai/gpt-4.1-mini`. This model is used specifically for generating a natural language executive summary based on the raw numbers produced by the deterministic engine.

## Scaling Considerations
- **Serverless Functions**: Next.js route handlers scale automatically on Vercel.
- **Edge Runtime**: AI summary generation can be moved to the Edge to reduce latency.
- **Caching**: Pricing constants are static, eliminating database overhead for lookups.

## Edge Cases Handled
- **Zero Spend**: Graceful handling of empty or zero-value audits.
- **AI Fallback**: If OpenRouter fails, a static template-based summary is provided.
- **Rate Limiting**: Protection against spam on the lead capture form.
