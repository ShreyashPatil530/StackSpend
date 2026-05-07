import { describe, it, expect } from 'vitest';
import { runAudit, ToolSpend } from '../lib/audit-engine';

describe('Audit Engine', () => {
  it('should identify redundancy between Cursor and Claude Pro', () => {
    const tools: ToolSpend[] = [
      {
        id: '1',
        tool: 'Cursor',
        plan: 'Pro',
        monthlySpend: 20,
        seats: 1,
        teamSize: 1,
        primaryUseCase: 'coding'
      },
      {
        id: '2',
        tool: 'Claude',
        plan: 'Pro',
        monthlySpend: 20,
        seats: 1,
        teamSize: 1,
        primaryUseCase: 'coding'
      }
    ];

    const result = runAudit(tools);
    expect(result.monthlySavings).toBe(20);
    expect(result.recommendations[0].title).toContain('Consolidate Claude Pro');
  });

  it('should recommend downgrading small teams on Business plans', () => {
    const tools: ToolSpend[] = [
      {
        id: '1',
        tool: 'GitHub Copilot',
        plan: 'Business',
        monthlySpend: 19,
        seats: 1,
        teamSize: 1,
        primaryUseCase: 'coding'
      }
    ];

    const result = runAudit(tools);
    expect(result.monthlySavings).toBe(9); // 19 - 10 = 9
    expect(result.recommendations[0].title).toContain('Downgrade GitHub Copilot');
  });

  it('should handle empty stacks gracefully', () => {
    const result = runAudit([]);
    expect(result.currentMonthlySpend).toBe(0);
    expect(result.monthlySavings).toBe(0);
    expect(result.optimizationScore).toBe(100);
  });
});
