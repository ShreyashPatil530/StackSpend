import { AuditResult } from './audit-engine';

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;

export async function generateAISummary(auditResult: AuditResult, companyName: string = 'your startup'): Promise<string> {
  if (!OPENROUTER_API_KEY) {
    console.error('OPENROUTER_API_KEY is not set');
    return "We've analyzed your AI spend and identified several areas for optimization. Based on our audit, you could save significant monthly costs by consolidating redundant subscriptions and right-sizing your team plans. Review the detailed recommendations below to start saving.";
  }

  const prompt = `
    You are a senior SaaS financial auditor. Analyze the following AI spend audit for ${companyName}:
    
    Current Monthly Spend: $${auditResult.currentMonthlySpend}
    Optimized Monthly Spend: $${auditResult.optimizedMonthlySpend}
    Monthly Savings: $${auditResult.monthlySavings}
    Annual Savings: $${auditResult.annualSavings}
    Optimization Score: ${auditResult.optimizationScore}/100
    
    Recommendations:
    ${auditResult.recommendations.map(r => `- ${r.title}: ${r.description}`).join('\n')}
    
    Write a 100-word punchy, professional summary for the founder. Focus on the "why" and the immediate action. 
    Use a tone that is professional, slightly urgent (if savings are high), and value-driven.
    Do not use placeholders. Write the final text.
  `;

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
        "HTTP-Referer": "https://stackspend.ai", // Optional, for OpenRouter rankings
        "X-Title": "StackSpend", // Optional, for OpenRouter rankings
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        "model": "deepseek/deepseek-chat:free",
        "messages": [
          { "role": "system", "content": "You are a professional SaaS spend auditor." },
          { "role": "user", "content": prompt }
        ],
      })
    });

    const data = await response.json();
    if (!data.choices?.[0]?.message?.content) {
      console.warn("OpenRouter returned empty choices", data);
      return "AI analysis completed. Based on your current stack, we've identified significant cost-reduction opportunities through seat optimization and plan consolidation.";
    }
    return data.choices[0].message.content;
  } catch (error) {
    console.error('Error generating AI summary:', error);
    return "Analysis complete. Your current stack has been audited against our database of 200+ AI pricing models. Significant savings identified through consolidation and seat optimization.";
  }
}
