# Testing Suite - StackSpend AI

## Overview
We use **Vitest** for unit and integration testing. Our primary focus is the `audit-engine.ts` to ensure financial accuracy.

## Test Cases

### 1. The Redundancy Rule (Cursor + Claude)
- **Input**: User has Cursor Pro ($20) and Claude Pro ($20).
- **Expected**: Recommendation to cancel Claude Pro with $20 savings.

### 2. The Small Team Downgrade
- **Input**: 1 user on a GitHub Copilot Business plan ($19).
- **Expected**: Recommendation to downgrade to Individual ($10) with $9 savings.

### 3. API vs Subscription Logic
- **Input**: User with $0 spend (Empty stack).
- **Expected**: Score of 100, zero savings, empty recommendations.

### 4. Large Team Consolidation
- **Input**: 50 users on various tools.
- **Expected**: Accurate aggregate math for monthly and annual totals.

## Running Tests
```bash
npm test
```

## AI Fallback Handling
We test that the UI gracefully handles `null` or `error` responses from the `generateAISummary` function by providing a static fallback message.
