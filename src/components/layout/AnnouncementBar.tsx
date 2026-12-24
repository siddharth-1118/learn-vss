"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, X } from 'lucide-react';

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="relative z-50 w-full border-b border-border bg-card text-xs">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-9 flex items-center justify-center gap-2 text-muted-foreground">
        <ShieldCheck className="w-3.5 h-3.5 stroke-[1.5] text-[var(--accent)] shrink-0" />
        <Link
          href="/quantumshield"
          className="hover:text-foreground transition-colors inline-flex items-center gap-1.5 truncate"
        >
          <span className="font-mono text-[var(--accent)]">NEW:</span>
          <span className="truncate">QuantumShield-Core is live — Post-Quantum Cryptography in VSS</span>
          <ArrowRight className="w-3.5 h-3.5 stroke-[1.5] text-[var(--accent)] shrink-0" />
        </Link>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss announcement"
          className="absolute right-3 p-1 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-3.5 h-3.5 stroke-[1.5]" />
        </button>
      </div>
    </div>
  );
}
