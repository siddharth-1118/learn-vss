import React from "react";
import Link from "next/link";
import { BookOpen, Zap, Code2, Terminal, ArrowRight, Cpu, Layers } from "lucide-react";
import { VSS_CREATOR } from "@/lib/vss-data";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = {
 title: "VSS Documentation Hub — v3.4 Specs, Grammar & Architecture",
 description:
    "Official documentation hub for VSS (Very Simple Syntax) created by Vooka Sai Siddharth. Guides for VSS 3.4, Concurrency, Grammar Spec, Python Parity, and Installation.",
};

export default function DocsPortalPage() {
 return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 font-sans">
      <JsonLd />

      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 text-xs font-semibold rounded-full bg-[var(--accent-soft)] text-[var(--accent)] dark:text-[var(--accent)] border border-[var(--accent)]/40">
          <BookOpen className="w-3.5 h-3.5" /> Documentation Hub
        </div>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground">
 VSS Documentation &amp; Guides
        </h1>
        <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
 Technical documentation, release specifications, standard library guides, and compiler architecture references for VSS by{' '}
          <Link href="/creator" className="text-[var(--accent)] dark:text-[var(--accent)] font-semibold hover:underline">
            {VSS_CREATOR.name}
          </Link>.
        </p>
      </div>

      {/* Primary Version Specs */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-foreground">Language Releases &amp; Core Specs</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* VSS 3.4 Latest */}
          <div className="bg-card border-2 border-[var(--accent)]/40 rounded-xl p-8 space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <span className="px-3 py-1 text-xs font-bold rounded-full bg-[var(--accent-soft)] text-[var(--accent)] dark:text-[var(--accent)] border border-[var(--accent)]/40">
 LATEST • v3.4.0
                  </span>
                  <h3 className="text-2xl font-semibold text-foreground mt-3">VSS 3.4.0 Python Parity &amp; AI</h3>
                  <p className="text-xs text-muted-foreground font-mono mt-1">
 Comprehensions, Membership, DataFrames &amp; Autograd
                  </p>
                </div>
                <Layers className="w-8 h-8 text-[var(--accent)] shrink-0" />
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed">
 Adds list and map comprehensions, <code className="font-mono text-[var(--accent)] dark:text-[var(--accent)]">in</code> / <code className="font-mono text-[var(--accent)] dark:text-[var(--accent)]">not in</code> membership operators, indexed item assignment, tabular DataFrames, reverse-mode Autograd, vector embeddings, and cryptographic lockfiles.
              </p>
            </div>

            <Link
 href="/capabilities"
 className="inline-flex items-center justify-center w-full px-4 py-3 rounded-xl bg-foreground text-background hover:opacity-90 font-bold text-sm transition"
            >
 Explore VSS 3.4 Capabilities <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>

          {/* VSS 3.1 Concurrency */}
          <div className="bg-card border border-border rounded-xl p-8 space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <span className="px-3 py-1 text-xs font-bold rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/30">
 STABLE ENGINE
                  </span>
                  <h3 className="text-2xl font-semibold text-foreground mt-3">Concurrency &amp; Worker Threads</h3>
                  <p className="text-xs text-muted-foreground font-mono mt-1">OS Thread Pools, Channels &amp; Atomics</p>
                </div>
                <Zap className="w-8 h-8 text-emerald-500 shrink-0" />
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed">
 Native OS thread pool dispatching, <code className="font-mono text-[var(--accent)] dark:text-[var(--accent)]">start task</code>, <code className="font-mono text-[var(--accent)] dark:text-[var(--accent)]">await</code>, thread-safe channels, mutexes, lock-free atomics, and parallel iteration.
              </p>
            </div>

            <Link
 href="/docs/v3-1"
 className="inline-flex items-center justify-center w-full px-4 py-3 rounded-xl bg-muted hover:bg-border text-foreground font-bold text-sm transition"
            >
 Read Concurrency Specs <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Reference Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link href="/getting-started" className="p-6 rounded-xl bg-card border border-border hover:border-[var(--accent)]/40 transition space-y-2">
          <Terminal className="w-5 h-5 text-[var(--accent)]" />
          <h3 className="font-bold text-foreground">Getting Started</h3>
          <p className="text-xs text-muted-foreground">Write and run your first script in 5 minutes.</p>
        </Link>

        <Link href="/install" className="p-6 rounded-xl bg-card border border-border hover:border-[var(--accent)]/40 transition space-y-2">
          <Cpu className="w-5 h-5 text-emerald-500" />
          <h3 className="font-bold text-foreground">Installation</h3>
          <p className="text-xs text-muted-foreground">WinGet, release binaries, or C11 source builds.</p>
        </Link>

        <Link href="/language" className="p-6 rounded-xl bg-card border border-border hover:border-[var(--accent)]/40 transition space-y-2">
          <Code2 className="w-5 h-5 text-[var(--accent)]" />
          <h3 className="font-bold text-foreground">Grammar Manual</h3>
          <p className="text-xs text-muted-foreground">Formal grammar summary and core keywords.</p>
        </Link>

        <Link href="/cheatsheet" className="p-6 rounded-xl bg-card border border-border hover:border-[var(--accent)]/40 transition space-y-2">
          <Zap className="w-5 h-5 text-amber-400" />
          <h3 className="font-bold text-foreground">Syntax Cheat Sheet</h3>
          <p className="text-xs text-muted-foreground">30-minute fast track for experienced devs.</p>
        </Link>
      </div>
    </div>
  );
}
