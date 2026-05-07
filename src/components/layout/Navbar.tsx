"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { User } from "@supabase/supabase-js";

export function Navbar() {
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <header className="fixed top-0 w-full z-50 border-b border-white/5 bg-black/50 backdrop-blur-xl">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold italic text-white">S</div>
          <span className="text-xl font-bold tracking-tight text-white">StackSpend</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/60">
          <Link href="/#features" className="hover:text-white transition-colors">Features</Link>
          <Link href="/#how-it-works" className="hover:text-white transition-colors">How it Works</Link>
        </nav>
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <span className="text-xs text-white/40 hidden lg:inline-block">{user.email}</span>
              <Button variant="ghost" onClick={handleSignOut} className="text-white/80 hover:text-white">Sign Out</Button>
              <Link href="/audit">
                <Button className="bg-white text-black hover:bg-white/90">Dashboard</Button>
              </Link>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" className="text-white/80 hover:text-white">Sign In</Button>
              </Link>
              <Link href="/audit">
                <Button className="bg-white text-black hover:bg-white/90">
                  {pathname.includes('/audit') ? 'New Audit' : 'Get Started'}
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
