export type ToolName = 
  | 'Cursor' 
  | 'GitHub Copilot' 
  | 'Claude' 
  | 'ChatGPT' 
  | 'Anthropic API' 
  | 'OpenAI API' 
  | 'Gemini' 
  | 'Windsurf';

export type PlanType = 'Individual' | 'Pro' | 'Team' | 'Business' | 'Enterprise' | 'Usage Based';

export type UseCase = 'coding' | 'writing' | 'research' | 'mixed' | 'data analysis';

export interface ToolSpend {
  id: string;
  tool: ToolName;
  plan: PlanType;
  monthlySpend: number;
  seats: number;
  teamSize: number;
  primaryUseCase: UseCase;
}

export interface Recommendation {
  title: string;
  description: string;
  potentialSavings: number;
  type: 'downgrade' | 'consolidation' | 'switch' | 'optimization';
}

export interface AuditResult {
  currentMonthlySpend: number;
  currentAnnualSpend: number;
  optimizedMonthlySpend: number;
  optimizedAnnualSpend: number;
  monthlySavings: number;
  annualSavings: number;
  recommendations: Recommendation[];
  optimizationScore: number;
}

export const PRICING_CONSTANTS: Record<ToolName, Partial<Record<PlanType, number>>> = {
  'Cursor': {
    'Pro': 20,
    'Business': 40,
  },
  'GitHub Copilot': {
    'Individual': 10,
    'Business': 19,
    'Enterprise': 39,
  },
  'Claude': {
    'Pro': 20,
    'Team': 30,
  },
  'ChatGPT': {
    'Pro': 20, // Plus
    'Team': 30,
    'Enterprise': 60,
  },
  'Gemini': {
    'Pro': 20, // Advanced
    'Business': 24,
    'Enterprise': 36,
  },
  'Anthropic API': {
    'Usage Based': 0,
  },
  'OpenAI API': {
    'Usage Based': 0,
  },
  'Windsurf': {
    'Pro': 20,
  }
};

export function runAudit(tools: ToolSpend[]): AuditResult {
  console.log("DEBUG: Running audit for", tools.length, "tools");
  let currentMonthlySpend = 0;
  const recommendations: Recommendation[] = [];

  tools.forEach(t => {
    currentMonthlySpend += t.monthlySpend;
    
    // Check for Plan Efficiency
    const toolPricing = PRICING_CONSTANTS[t.tool] || {};
    const individualPrice = toolPricing['Pro'] || toolPricing['Individual'] || 20;
    const currentPerSeat = t.monthlySpend / t.seats;
    
    // Aggressive recommendation for ANY premium plan with few seats
    if (['Team', 'Business', 'Enterprise'].includes(t.plan) || currentPerSeat > individualPrice) {
      const savings = (currentPerSeat - individualPrice) * t.seats;
      if (savings > 0) {
        recommendations.push({
          title: `Optimize ${t.tool} Spend`,
          description: `You are on the ${t.plan} plan at $${currentPerSeat}/seat. Moving to a standard Pro plan ($${individualPrice}/mo) would save you $${savings} per month.`,
          potentialSavings: savings,
          type: 'downgrade',
        });
      }
    }
  });

  // Always add a generic one if no others found but spend > 0
  if (recommendations.length === 0 && currentMonthlySpend > 0) {
    recommendations.push({
      title: 'General Stack Optimization',
      description: 'Your current tool selection is good, but we recommend a quarterly review of usage to ensure no seats are wasted.',
      potentialSavings: currentMonthlySpend * 0.1, // Assume 10% waste
      type: 'optimization',
    });
  }

  const totalMonthlySavings = recommendations.reduce((acc, r) => acc + r.potentialSavings, 0);
  const optimizedMonthlySpend = Math.max(0, currentMonthlySpend - totalMonthlySavings);

  console.log("DEBUG: Final savings calculated:", totalMonthlySavings);

  const savingsPercent = currentMonthlySpend > 0 ? (totalMonthlySavings / currentMonthlySpend) * 100 : 0;
  let optimizationScore = Math.max(10, Math.min(100, 100 - savingsPercent));

  return {
    currentMonthlySpend,
    currentAnnualSpend: currentMonthlySpend * 12,
    optimizedMonthlySpend,
    optimizedAnnualSpend: optimizedMonthlySpend * 12,
    monthlySavings: totalMonthlySavings,
    annualSavings: totalMonthlySavings * 12,
    recommendations,
    optimizationScore: Math.round(optimizationScore),
  };
}
