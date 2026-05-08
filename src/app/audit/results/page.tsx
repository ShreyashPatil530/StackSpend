"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useAuditStore } from "@/lib/store";
import { 
  TrendingDown, 
  ArrowUpRight, 
  CheckCircle2, 
  AlertCircle, 
  Share2, 
  Sparkles,
  Download,
  Mail
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from "recharts";
import { motion } from "framer-motion";
import { getAISummaryAction, saveAuditAction } from "@/app/actions";

export default function ResultsPage() {
  const router = useRouter();
  const { tools, result } = useAuditStore();
  const [aiSummary, setAiSummary] = useState<string>("Analyzing your stack with AI...");
  const [loadingAI, setLoadingAI] = useState(true);
  const [email, setEmail] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const handleSaveReport = async () => {
    if (!email || !result) return;
    setIsSaving(true);
    const res = await saveAuditAction({
      companyName: "Your Startup",
      email,
      tools,
      result,
    });
    
    setIsSaving(false);
    
    if (res.success) {
      alert("✅ Data saved to Supabase successfully! Check your dashboard now.");
    } else {
      console.error("Save error:", res.error);
      alert(`❌ Error: ${res.error || "Failed to save data"}. Check your terminal logs.`);
    }
  };
  useEffect(() => {
    if (!result) {
      router.push("/audit");
      return;
    }

    const fetchSummary = async () => {
      try {
        const summary = await getAISummaryAction(result);
        setAiSummary(summary);
      } catch (err) {
        setAiSummary("Unable to generate AI summary at this time.");
      } finally {
        setLoadingAI(false);
      }
    };

    fetchSummary();
  }, [result, router]);

  const [isSharing, setIsSharing] = useState(false);

  const handleExport = () => {
    window.print();
  };

  const handleShare = async () => {
    if (isSharing || !result) return;
    setIsSharing(true);

    const shareData = {
      title: 'StackSpend AI Audit Report',
      text: `We found $${result.annualSavings.toLocaleString()} in annual savings on our AI stack!`,
      url: window.location.href,
    };

    try {
      // Check if navigator.share is actually supported and permitted
      if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
        await navigator.share(shareData);
      } else {
        throw new Error("Share not supported");
      }
    } catch (err) {
      // Fallback to clipboard for desktop or if share fails
      await navigator.clipboard.writeText(window.location.href);
      alert("Report link copied to clipboard!");
    } finally {
      setIsSharing(false);
    }
  };

  if (!result) return null;

  const chartData = [
    { name: 'Current', amount: result.currentMonthlySpend, fill: '#6366f1' },
    { name: 'Optimized', amount: result.optimizedMonthlySpend, fill: '#10b981' },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white py-12 px-4 md:py-24">
      <div className="container mx-auto max-w-5xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Audit Results</h1>
            <p className="text-white/40 mt-2">Optimization report for your AI stack.</p>
          </div>
          <div className="flex gap-3 no-print">
            <Button 
              variant="outline" 
              className="border-white/10 text-white/60 hover:text-white"
              onClick={handleExport}
            >
              <Download className="w-4 h-4 mr-2" /> Export PDF
            </Button>
            <Button 
              className="bg-indigo-600 text-white hover:bg-indigo-700"
              onClick={handleShare}
            >
              <Share2 className="w-4 h-4 mr-2" /> Share Report
            </Button>
          </div>
        </div>

        {/* Savings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-indigo-600/10 border-indigo-500/20">
            <CardContent className="p-6">
              <p className="text-sm font-medium text-indigo-400 mb-1">Annual Savings Potential</p>
              <h2 className="text-4xl font-bold">${result.annualSavings.toLocaleString()}</h2>
              <p className="text-xs text-white/40 mt-2 flex items-center">
                <TrendingDown className="w-3 h-3 mr-1 text-green-500" /> 
                {Math.round((result.monthlySavings / result.currentMonthlySpend) * 100)}% reduction in AI bill
              </p>
            </CardContent>
          </Card>
          <Card className="bg-white/[0.02] border-white/10">
            <CardContent className="p-6">
              <p className="text-sm font-medium text-white/40 mb-1">Current Stack Cost</p>
              <h2 className="text-4xl font-bold text-white/60">${result.currentMonthlySpend}/mo</h2>
              <p className="text-xs text-white/20 mt-2 italic">Based on {tools.length} tools</p>
            </CardContent>
          </Card>
          <Card className="bg-white/[0.02] border-white/10">
            <CardContent className="p-6">
              <p className="text-sm font-medium text-white/40 mb-1">Optimization Score</p>
              <h2 className="text-4xl font-bold">{result.optimizationScore}/100</h2>
              <div className="w-full bg-white/5 h-1.5 rounded-full mt-4 overflow-hidden">
                <div 
                  className="h-full bg-indigo-500 rounded-full" 
                  style={{ width: `${result.optimizationScore}%` }}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-[1fr_400px] gap-8">
          <div className="space-y-8">
            {/* AI Summary */}
            <Card className="bg-gradient-to-br from-indigo-900/20 to-black border-indigo-500/20">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-400" /> Executive Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className={`text-white/80 leading-relaxed ${loadingAI ? 'animate-pulse text-white/40' : ''}`}>
                  {aiSummary}
                </p>
              </CardContent>
            </Card>

            {/* Recommendations */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold">Key Recommendations</h3>
              <div className="space-y-4">
                {result.recommendations.map((rec, i) => (
                  <Card key={i} className="bg-white/[0.02] border-white/10 overflow-hidden group">
                    <div className="flex h-full">
                      <div className="w-1 bg-indigo-600" />
                      <div className="p-6 flex-1 flex justify-between items-center">
                        <div className="space-y-1">
                          <h4 className="font-bold text-white">{rec.title}</h4>
                          <p className="text-sm text-white/50">{rec.description}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-green-500 font-bold">-${rec.potentialSavings}/mo</p>
                          <p className="text-[10px] text-white/20 uppercase tracking-wider">{rec.type}</p>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-8">
            {/* Chart */}
            <Card className="bg-white/[0.02] border-white/10">
              <CardHeader>
                <CardTitle className="text-base">Cost Comparison</CardTitle>
              </CardHeader>
              <CardContent className="w-full">
                <div className="h-[250px] w-full min-h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                    <XAxis 
                      dataKey="name" 
                      stroke="#ffffff20" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false}
                    />
                    <YAxis 
                      stroke="#ffffff20" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false}
                      tickFormatter={(value) => `$${value}`}
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '8px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Call to Action */}
            {result.monthlySavings > 500 && (
              <Card className="bg-indigo-600 border-none shadow-[0_0_50px_rgba(79,70,229,0.3)]">
                <CardHeader>
                  <CardTitle className="text-white">Professional Optimization</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-white/80 text-sm">
                    You're losing over $6,000/year to AI inefficiencies. Our human experts can help you implement these changes and more.
                  </p>
                  <Button className="w-full bg-white text-indigo-600 hover:bg-white/90">
                    Talk to an Expert
                  </Button>
                </CardContent>
              </Card>
            )}

            <div className="p-6 bg-white/[0.02] border border-white/5 rounded-xl space-y-4">
              <h4 className="font-medium text-sm">Save your results</h4>
              <p className="text-xs text-white/40">We'll send a detailed breakdown and shareable link to your email.</p>
              <div className="space-y-2">
                <input 
                  type="email" 
                  placeholder="name@company.com" 
                  className="w-full bg-black border border-white/10 rounded-md px-3 py-2 text-sm focus:border-indigo-500 outline-none transition-colors text-white"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Button 
                  className="w-full bg-white text-black hover:bg-white/90 text-xs py-2 h-auto"
                  onClick={handleSaveReport}
                  disabled={isSaving || !email}
                >
                  {isSaving ? "Sending..." : <><Mail className="w-3 h-3 mr-2" /> Send Report</>}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
