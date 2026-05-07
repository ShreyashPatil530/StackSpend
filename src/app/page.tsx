import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  ArrowRight, 
  BarChart3, 
  ShieldCheck, 
  Zap, 
  TrendingDown, 
  Search, 
  Layers 
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#050505] text-white selection:bg-indigo-500/30">
      <main className="flex-1 pt-32">
        {/* Hero Section */}
        <section className="container mx-auto px-4 text-center space-y-8 mb-32">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider animate-in">
            <Zap className="w-3 h-3 fill-current" />
            AI Cost Optimization for Startups
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight max-w-4xl mx-auto leading-[1.1] animate-in" style={{ animationDelay: '0.1s' }}>
            Stop overpaying for <span className="text-indigo-500">AI tools.</span>
          </h1>
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto animate-in" style={{ animationDelay: '0.2s' }}>
            StackSpend audits your AI subscriptions and identifies redundant plans, unused seats, and cheaper alternatives. Save up to 40% on your AI bill in minutes.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in" style={{ animationDelay: '0.3s' }}>
            <Link href="/audit">
              <Button size="lg" className="bg-indigo-600 text-white hover:bg-indigo-700 h-12 px-8 rounded-full text-base font-semibold">
                Start Free Audit <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <p className="text-sm text-white/40">No credit card required. Private & Secure.</p>
          </div>

          {/* Social Proof */}
          <div className="pt-16 opacity-40 grayscale flex flex-wrap justify-center items-center gap-12 md:gap-24 animate-in" style={{ animationDelay: '0.4s' }}>
            <span className="font-bold text-2xl tracking-tighter">VERCEL</span>
            <span className="font-bold text-2xl tracking-tighter">STRIPE</span>
            <span className="font-bold text-2xl tracking-tighter">RAMP</span>
            <span className="font-bold text-2xl tracking-tighter">NOTION</span>
            <span className="font-bold text-2xl tracking-tighter">LINEAR</span>
          </div>
        </section>

        {/* Feature Grid */}
        <section id="features" className="container mx-auto px-4 py-24 border-t border-white/5">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Everything you need to optimize.</h2>
            <p className="text-white/60">Our deterministic engine finds what others miss.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Search className="w-6 h-6 text-indigo-500" />,
                title: "Deep Discovery",
                desc: "Identify every hidden AI subscription across your entire organization."
              },
              {
                icon: <TrendingDown className="w-6 h-6 text-indigo-500" />,
                title: "Cost Reduction",
                desc: "Automatically find redundant seats and suggest downgrades to individual plans."
              },
              {
                icon: <Layers className="w-6 h-6 text-indigo-500" />,
                title: "Stack Consolidation",
                desc: "See where Cursor can replace Copilot, or where ChatGPT Pro is unnecessary."
              },
              {
                icon: <BarChart3 className="w-6 h-6 text-indigo-500" />,
                title: "ROI Analytics",
                desc: "Calculate yearly savings and per-employee AI spend with precision."
              },
              {
                icon: <ShieldCheck className="w-6 h-6 text-indigo-500" />,
                title: "Security Audits",
                desc: "Verify which tools comply with your data privacy standards."
              },
              {
                icon: <Zap className="w-6 h-6 text-indigo-500" />,
                title: "AI Summaries",
                desc: "Get a personalized executive summary of your savings potential."
              }
            ].map((f, i) => (
              <Card key={i} className="bg-white/[0.02] border-white/10 hover:border-indigo-500/50 transition-all group">
                <CardContent className="p-8 space-y-4">
                  <div className="p-3 bg-white/5 rounded-xl w-fit group-hover:bg-indigo-500/10 transition-colors">
                    {f.icon}
                  </div>
                  <h3 className="text-xl font-semibold">{f.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 bg-black">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center font-bold italic text-white text-xs">S</div>
            <span className="font-bold">StackSpend</span>
          </div>
          <div className="text-sm text-white/40">
            © 2024 StackSpend AI. Built for the modern startup.
          </div>
          <div className="flex gap-6 text-sm text-white/40">
            <Link href="#" className="hover:text-white transition-colors">Twitter</Link>
            <Link href="#" className="hover:text-white transition-colors">GitHub</Link>
            <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
