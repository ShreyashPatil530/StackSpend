"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Mail, ArrowRight, Loader2 } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Check your email for the login link!");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-4">
      <Card className="w-full max-w-md bg-white/[0.02] border-white/10 shadow-2xl">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-bold tracking-tight text-white">Sign In</CardTitle>
          <CardDescription className="text-white/40">
            Enter your email to receive a magic link.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Input
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
            <Button 
              className="w-full bg-white text-black hover:bg-white/90" 
              type="submit" 
              disabled={loading}
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Send Magic Link <ArrowRight className="ml-2 w-4 h-4" /></>}
            </Button>
            {process.env.NODE_ENV === 'development' && (
              <div className="pt-4 border-t border-white/5">
                <Button 
                  type="button"
                  variant="outline"
                  className="w-full border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/10"
                  onClick={() => window.location.href = '/audit'}
                >
                  Skip Login (Dev Mode)
                </Button>
              </div>
            )}
            {message && (
              <p className="text-center text-sm text-indigo-400 animate-in">{message}</p>
            )}
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
