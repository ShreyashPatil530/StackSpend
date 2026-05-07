import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ToolSpend, AuditResult } from './audit-engine';

interface AuditState {
  tools: ToolSpend[];
  result: AuditResult | null;
  addTool: (tool: ToolSpend) => void;
  removeTool: (id: string) => void;
  setResult: (result: AuditResult) => void;
  reset: () => void;
}

export const useAuditStore = create<AuditState>()(
  persist(
    (set) => ({
      tools: [],
      result: null,
      addTool: (tool) => set((state) => ({ tools: [...state.tools, tool] })),
      removeTool: (id) => set((state) => ({ tools: state.tools.filter((t) => t.id !== id) })),
      setResult: (result) => set({ result }),
      reset: () => set({ tools: [], result: null }),
    }),
    {
      name: 'stack-spend-storage',
    }
  )
);
