# AI Tool Pricing Data

This document contains the current pricing structures for popular AI tools as of May 2024. This data is used by the StackSpend audit engine to calculate potential savings.

## 1. Coding Assistants

### Cursor
- **Pro**: $20/user/month (Individual)
- **Business**: $40/user/month (Team features, SSO, admin tools)

### GitHub Copilot
- **Individual**: $10/month or $100/year
- **Business**: $19/user/month
- **Enterprise**: $39/user/month (Custom models, fine-tuning)

## 2. General Purpose LLMs

### Claude (Anthropic)
- **Pro**: $20/month
- **Team**: $30/user/month (Min 5 users)

### ChatGPT (OpenAI)
- **Plus**: $20/month
- **Team**: $25/user/month (Annual) or $30/user/month (Monthly)
- **Enterprise**: Contact Sales (~$60/user/month estimate)

### Gemini (Google)
- **Advanced**: $20/month
- **Business**: $24/user/month
- **Enterprise**: $36/user/month

## 3. API Usage (Rough Estimates)

### OpenAI API (GPT-4o)
- Input: $5.00 / 1M tokens
- Output: $15.00 / 1M tokens

### Anthropic API (Claude 3.5 Sonnet)
- Input: $3.00 / 1M tokens
- Output: $15.00 / 1M tokens

## Audit Logic Rules

1. **The "Single User Team" Trap**: If a company has 1-2 users on a "Team" plan (e.g., Claude Team), they are overpaying. Most team plans have a minimum seat count or higher per-user cost for features a 2-person team doesn't need.
2. **The "Redundant Pro" Trap**: If a user has Cursor Pro ($20) AND Claude Pro ($20), they are often overpaying. Cursor Pro includes Claude 3.5 Sonnet access.
3. **The "Ghost Seat" Trap**: Companies often pay for seats based on total employee count rather than active developer count.
4. **The "API vs Subscription" Calculation**: For lightweight users, API-based tools (like typing into a wrapper) can be 90% cheaper than a $20/mo subscription.
