"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { ToolName, PlanType, UseCase, ToolSpend, runAudit } from "@/lib/audit-engine";
import { useAuditStore } from "@/lib/store";
import { Plus, Trash2, ArrowRight, Save, Info } from "lucide-react";
import { v4 as uuidv4 } from "uuid";
import { motion, AnimatePresence } from "framer-motion";

export default function AuditPage() {
  const router = useRouter();
  const { tools, addTool, removeTool, setResult } = useAuditStore();
  
  const [formData, setFormData] = useState<{
    tool: ToolName | "";
    plan: PlanType | "";
    monthlySpend: string;
    seats: string;
    primaryUseCase: UseCase | "";
  }>({
    tool: "",
    plan: "",
    monthlySpend: "",
    seats: "1",
    primaryUseCase: "",
  });

  const handleAddTool = () => {
    if (!formData.tool || !formData.plan || !formData.monthlySpend || !formData.primaryUseCase) {
      alert("Please fill in all fields (Tool, Plan, Spend, and Use Case) before adding.");
      return;
    }

    const newTool: ToolSpend = {
      id: uuidv4(),
      tool: formData.tool as ToolName,
      plan: formData.plan as PlanType,
      monthlySpend: parseFloat(formData.monthlySpend),
      seats: parseInt(formData.seats),
      teamSize: parseInt(formData.seats), // Simplifying for MVP
      primaryUseCase: formData.primaryUseCase as UseCase,
    };

    addTool(newTool);
    setFormData({
      tool: "",
      plan: "",
      monthlySpend: "",
      seats: "1",
      primaryUseCase: "",
    });
  };

  const handleCalculate = () => {
    if (tools.length === 0) return;
    const auditResult = runAudit(tools);
    setResult(auditResult);
    router.push("/audit/results");
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white py-12 px-4 md:py-24">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-12 space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">Audit your stack.</h1>
          <p className="text-white/60">Add the AI tools your team uses to identify savings opportunities.</p>
        </div>

        <div className="grid md:grid-cols-[1fr_350px] gap-8">
          <div className="space-y-6">
            <Card className="bg-white/[0.02] border-white/10 shadow-2xl">
              <CardHeader>
                <CardTitle className="text-xl">Add Tool</CardTitle>
                <CardDescription>Enter details for a subscription or API usage.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>AI Tool</Label>
                    <Select value={formData.tool} onValueChange={(val) => setFormData({...formData, tool: val as ToolName})}>
                      <SelectTrigger className="bg-white/5 border-white/10">
                        <SelectValue placeholder="Select tool" />
                      </SelectTrigger>
                      <SelectContent>
                        {['Cursor', 'GitHub Copilot', 'Claude', 'ChatGPT', 'Anthropic API', 'OpenAI API', 'Gemini', 'Windsurf'].map(t => (
                          <SelectItem key={t} value={t}>{t}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Plan</Label>
                    <Select value={formData.plan} onValueChange={(val) => setFormData({...formData, plan: val as PlanType})}>
                      <SelectTrigger className="bg-white/5 border-white/10">
                        <SelectValue placeholder="Select plan" />
                      </SelectTrigger>
                      <SelectContent>
                        {['Individual', 'Pro', 'Team', 'Business', 'Enterprise', 'Usage Based'].map(p => (
                          <SelectItem key={p} value={p}>{p}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Monthly Spend ($)</Label>
                    <Input 
                      type="number" 
                      placeholder="20" 
                      className="bg-white/5 border-white/10" 
                      value={formData.monthlySpend}
                      onChange={(e) => setFormData({...formData, monthlySpend: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Active Seats</Label>
                    <Input 
                      type="number" 
                      placeholder="1" 
                      className="bg-white/5 border-white/10" 
                      value={formData.seats}
                      onChange={(e) => setFormData({...formData, seats: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Primary Use Case</Label>
                  <Select value={formData.primaryUseCase} onValueChange={(val) => setFormData({...formData, primaryUseCase: val as UseCase})}>
                    <SelectTrigger className="bg-white/5 border-white/10">
                      <SelectValue placeholder="What is this used for?" />
                    </SelectTrigger>
                    <SelectContent>
                      {['coding', 'writing', 'research', 'mixed', 'data analysis'].map(u => (
                        <SelectItem key={u} value={u}>{u.charAt(0).toUpperCase() + u.slice(1)}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  onClick={handleAddTool}
                  className="w-full bg-white text-black hover:bg-white/90"
                >
                  <Plus className="w-4 h-4 mr-2" /> Add to Audit
                </Button>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                Your Stack <span className="text-sm font-normal text-white/40">({tools.length} tools)</span>
              </h3>
              <AnimatePresence>
                {tools.length === 0 ? (
                  <div className="p-12 border border-dashed border-white/10 rounded-xl text-center text-white/30 italic">
                    No tools added yet.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {tools.map((t) => (
                      <motion.div
                        key={t.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                      >
                        <Card className="bg-white/[0.01] border-white/5 group hover:border-white/20 transition-colors">
                          <CardContent className="p-4 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 bg-white/5 rounded flex items-center justify-center font-bold text-indigo-400">
                                {t.tool[0]}
                              </div>
                              <div>
                                <p className="font-medium">{t.tool}</p>
                                <p className="text-xs text-white/40">{t.plan} • {t.seats} seat{t.seats > 1 ? 's' : ''}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-4">
                              <p className="font-bold">${t.monthlySpend}/mo</p>
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="opacity-0 group-hover:opacity-100 text-white/20 hover:text-red-500 transition-all"
                                onClick={() => removeTool(t.id)}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="space-y-6">
            <Card className="bg-indigo-600/10 border-indigo-500/20 sticky top-24">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Info className="w-4 h-4 text-indigo-400" /> Audit Ready
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-white/60">
                  We'll analyze your stack against current pricing data and identify potential savings.
                </p>
                <div className="p-4 bg-black/40 rounded-lg space-y-2 border border-white/5">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/40">Tool Count:</span>
                    <span className="font-medium">{tools.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/40">Monthly Spend:</span>
                    <span className="font-medium">${tools.reduce((acc, t) => acc + t.monthlySpend, 0)}</span>
                  </div>
                </div>
                <Button 
                  className="w-full bg-indigo-600 text-white hover:bg-indigo-700 h-12"
                  disabled={tools.length === 0}
                  onClick={handleCalculate}
                >
                  Run Full Audit <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
