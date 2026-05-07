import { Resend } from 'resend';
import { AuditResult } from './audit-engine';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendAuditEmail(email: string, auditResult: AuditResult, shareUrl: string) {
  try {
    const { data, error } = await resend.emails.send({
      from: 'StackSpend <onboarding@resend.dev>',
      to: [email],
      subject: 'Your AI Spend Audit Report - StackSpend',
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #111;">
          <h1 style="color: #000; font-size: 24px;">Your AI Audit is Ready</h1>
          <p>We've completed our analysis of your AI tool spending. Here's a snapshot of what we found:</p>
          
          <div style="background: #f4f4f4; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 0; font-size: 14px; color: #666;">Annual Savings Potential</p>
            <p style="margin: 0; font-size: 32px; font-weight: bold; color: #000;">$${auditResult.annualSavings.toLocaleString()}</p>
          </div>

          <p><strong>Optimization Score:</strong> ${auditResult.optimizationScore}/100</p>
          
          <p>We've identified ${auditResult.recommendations.length} key optimizations that can help you reduce costs without losing productivity.</p>
          
          <a href="${shareUrl}" style="display: inline-block; background: #000; color: #fff; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: bold; margin-top: 10px;">View Full Report</a>
          
          <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;" />
          
          <p style="font-size: 12px; color: #999;">
            StackSpend AI - Helping startups scale efficiently.<br />
            © 2024 StackSpend
          </p>
        </div>
      `,
    });

    if (error) {
      console.error('Error sending email:', error);
      return { success: false, error };
    }

    return { success: true, data };
  } catch (error) {
    console.error('Email service failure:', error);
    return { success: false, error };
  }
}
