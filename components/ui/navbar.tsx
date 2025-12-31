'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';

import { Sparkles, Menu, X, Github, LogOut, User } from 'lucide-react';
import { useState } from 'react';
import { useSession, signOut } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { data: session, isPending } = useSession();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut();
    router.refresh();
  };

  return (
    <nav className="fixed top-0 w-full z-50 shadow bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-500">
              CertAI
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/templates" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Templates
            </Link>
            <Link href="/generate/bulk" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Bulk Generate
            </Link>
            <Link href="/import" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Import
            </Link>

            <div className="w-px h-4 bg-border mx-2" />



            {isPending ? (
              <div className="w-20 h-8 bg-muted animate-pulse rounded-md" />
            ) : session ? (
              <div className="flex items-center gap-4">
                <Link href="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                   Dashboard
                </Link>
                <div className="w-px h-4 bg-border" />
                <div className="flex items-center gap-2">
                   <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary border border-primary/20">
                      {session.user.name.charAt(0)}
                   </div>
                   <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground" onClick={handleSignOut}>
                      Sign Out
                   </Button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/sign-in">
                  <Button variant="ghost" className="text-muted-foreground hover:text-foreground hover:bg-muted">
                    Log In
                  </Button>
                </Link>
                <Link href="/sign-up">
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground border-0 shadow-lg shadow-primary/20">
                    Get Started
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-slate-400 hover:text-white hover:bg-white/5"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden border-t border-white/10 bg-slate-950 px-4 py-4 space-y-4">
          <Link href="/templates" className="block text-sm font-medium text-slate-300 hover:text-white">
            Templates
          </Link>
          <Link href="/generate/bulk" className="block text-sm font-medium text-slate-300 hover:text-white">
            Bulk Generate
          </Link>
          <Link href="/import" className="block text-sm font-medium text-slate-300 hover:text-white">
            Custom Import
          </Link>
          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
             <Button className="w-full bg-blue-600 text-white">Get Started</Button>
             <Button variant="outline" className="w-full border-slate-700 text-slate-300">Log In</Button>
          </div>
        </div>
      )}
    </nav>
  );
}
