import React from 'react';
import { Mail, Sparkles } from 'lucide-react';

export function Header() {
  return (
    <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm sticky top-0 z-50 shadow-warm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-sunset rounded-xl blur-lg opacity-60 animate-glow-pulse"></div>
              <div className="relative bg-gradient-coral p-3 rounded-xl shadow-deep">
                <Mail className="h-7 w-7 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-sunset bg-clip-text text-transparent">
                AI Craft Mail
              </h1>
              <p className="text-sm text-muted-foreground">
                Intelligent Email Generation & Sending
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground bg-peach/20 px-3 py-1.5 rounded-full">
              <Sparkles className="h-4 w-4 text-primary animate-bounce-subtle" />
              <span className="font-medium">Powered by AI</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}