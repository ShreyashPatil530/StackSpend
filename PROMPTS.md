# AI Prompt Engineering - StackSpend AI

## 1. Audit Summary Prompt
**Model**: `openai/gpt-4.1-mini`
**Target**: Executive summary for the founder.

### The Prompt
```text
You are a senior SaaS financial auditor. Analyze the following AI spend audit for {{companyName}}:

Current Monthly Spend: ${{currentMonthlySpend}}
Optimized Monthly Spend: ${{optimizedMonthlySpend}}
Monthly Savings: ${{monthlySavings}}
Annual Savings: ${{annualSavings}}
Optimization Score: {{optimizationScore}}/100

Recommendations:
{{recommendations}}

Write a 100-word punchy, professional summary for the founder. Focus on the "why" and the immediate action. 
Use a tone that is professional, slightly urgent (if savings are high), and value-driven.
Do not use placeholders. Write the final text.
```

### Reasoning
- **Persona**: "Senior SaaS financial auditor" sets a professional, authoritative tone.
- **Constraints**: "100-word punchy" ensures the summary fits in the dashboard UI.
- **Goal**: "Focus on the why" ensures the user understands the value proposition immediately.

## 2. Fallback Strategy
If the AI API fails (timeout, rate limit, etc.), we fall back to a deterministic template:

> "Audit complete. We identified {{count}} optimizations for your AI stack. By consolidating redundant seats and right-sizing your plans, you can reduce your annual bill by ${{savings}}."

## 3. Future Improvements
- **Multi-language support**: Translating summaries for global startups.
- **Sentiment analysis**: Adjusting the tone based on the severity of the overspending (e.g., "Critical" vs. "Minor Optimization").
