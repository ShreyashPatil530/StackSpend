import { supabase } from "@/lib/supabase";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingDown, Sparkles, Shield } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const dynamic = 'force-dynamic';

export default async function PublicAuditPage({ params }: { params: { id: string } }) {
  const { data: audit, error } = await supabase
    .from('audits')
    .select('*')
    .eq('id', params.id)
    .single();

  if (error || !audit) {
    notFound();
  }

  const result = audit.result;

  return (
    <div className="min-h-screen bg-[#050505] text-white py-12 px-4">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-16 space-y-4">
          <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center font-bold text-2xl mx-auto mb-6">S</div>
          <h1 className="text-3xl font-bold">AI Spend Audit Report</h1>
          <p className="text-white/40">Company: {audit.company_name || 'Verified Startup'}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-indigo-600/10 border-indigo-500/20">
            <CardContent className="p-8 text-center">
              <p className="text-sm font-medium text-indigo-400 mb-2 uppercase tracking-widest">Annual Savings</p>
              <h2 className="text-5xl font-bold">${result.annualSavings.toLocaleString()}</h2>
            </CardContent>
          </Card>
          <Card className="bg-white/[0.02] border-white/10">
            <CardContent className="p-8 text-center">
              <p className="text-sm font-medium text-white/40 mb-2 uppercase tracking-widest">Efficiency Score</p>
              <h2 className="text-5xl font-bold">{result.optimizationScore}%</h2>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-400" /> Key Optimizations
            </h3>
            <div className="space-y-4">
              {result.recommendations.map((rec: any, i: number) => (
                <div key={i} className="p-6 bg-white/[0.02] border border-white/10 rounded-xl flex justify-between items-center">
                  <div>
                    <h4 className="font-bold">{rec.title}</h4>
                    <p className="text-sm text-white/50">{rec.description}</p>
                  </div>
                  <div className="text-green-500 font-bold">
                    -${rec.potentialSavings}/mo
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Card className="bg-white/5 border-white/10 border-dashed">
            <CardContent className="p-12 text-center space-y-6">
              <Shield className="w-12 h-12 text-indigo-500 mx-auto opacity-50" />
              <div className="space-y-2">
                <h3 className="text-xl font-bold">Want to optimize your own stack?</h3>
                <p className="text-white/40 max-w-sm mx-auto">Join 200+ startups saving thousands on their AI subscriptions.</p>
              </div>
              <Link href="/">
                <Button className="bg-white text-black hover:bg-white/90 px-8 h-12">
                  Get Free Audit
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <footer className="mt-24 text-center text-white/20 text-sm">
          Protected by StackSpend Privacy Guard. No personal data is exposed in public reports.
        </footer>
      </div>
    </div>
  );
}
