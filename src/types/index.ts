import { ToolSpend, AuditResult } from '../lib/audit-engine';

export interface AuditRecord {
  id: string;
  company_name: string;
  email: string;
  tools: ToolSpend[];
  result: AuditResult;
  created_at: string;
}

export interface LeadRecord {
  id: string;
  email: string;
  company: string;
  role: string;
  created_at: string;
}
