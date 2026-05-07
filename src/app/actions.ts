"use server";

import { createClient } from "@/lib/supabase-server";
import { AuditResult, ToolSpend } from "@/lib/audit-engine";
import { sendAuditEmail } from "@/lib/email";
import { generateAISummary } from "@/lib/ai-summary";

export async function getAISummaryAction(result: AuditResult, companyName?: string) {
  return await generateAISummary(result, companyName);
}

export async function saveAuditAction(data: {
  companyName: string;
  email: string;
  tools: ToolSpend[];
  result: AuditResult;
}) {
  try {
    const supabase = await createClient();
    console.log("Saving audit for email:", data.email);

    // 1. Save to Supabase
    const { data: audit, error: auditError } = await supabase
      .from('audits')
      .insert({
        company_name: data.companyName,
        email: data.email,
        tools: data.tools,
        result: data.result,
        user_id: null, 
      })
      .select()
      .single();

    if (auditError) {
      console.error('Supabase Insert Error:', auditError);
      return { success: false, error: auditError.message };
    }

    console.log("Audit saved successfully with ID:", audit.id);

    // 2. Send Email (Optional, non-blocking)
    try {
      const shareUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/audit/${audit.id}`;
      await sendAuditEmail(data.email, data.result, shareUrl);
    } catch (e) {
      console.error("Email failed but data was saved:", e);
    }

    return { success: true, id: audit.id };
  } catch (error) {
    console.error('Action failure:', error);
    return { success: false, error: "Failed to save audit" };
  }
}
