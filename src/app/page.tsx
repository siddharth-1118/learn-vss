import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Code2,
  Cpu,
  Database,
  Download,
  ExternalLink,
  Globe,
  Layers,
  Rocket,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { GithubIcon } from '@/components/icons/GithubIcon';
import { HeroCodeShowcase } from '@/components/home/HeroCodeShowcase';
import { JsonLd } from '@/components/seo/JsonLd';
import { VSS_CREATOR } from '@/lib/vss-data';

const ARCHITECTURE_PILLARS = [
  {
    icon: Cpu,
    accent: 'text-cyan-500 bg-cyan-500/10 border-cyan-500/20',
    title: 'Pure C11 Stack Bytecode VM',
    desc: 'Compiled from clean C11 with a zero-dependency lexer, AST, semantic checker, bytecode compiler, and portable stack VM.',
  },
  {
    icon: ShieldCheck,
    accent: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    title: 'Deterministic ARC Memory',
    desc: 'Automatic Reference Counting reclaims values immediately upon scope exit — no unpredictable stop-the-world GC pauses.',
  },
  {
    icon: Zap,
    accent: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
    title: 'Native OS Worker Threads',
    desc: 'Spawn concurrent background jobs with start task and await, iterate in parallel, and coordinate safely with channels and atomics.',
  },
  {
    icon: Sparkles,
    accent: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
    title: 'Comprehensions & Membership',
    desc: 'Expressive v3.4 list and map comprehensions with optional when filters, intuitive in / not in checks, and indexed mutation.',
  },
  {
    icon: Layers,
    accent: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    title: 'Python Parity Stdlib & AI',
    desc: 'Includes tabular DataFrames, reverse-mode Autograd DAGs, statistical distributions, vector embeddings, and cryptographic lockfiles.',
  },
  {
    icon: Globe,
    accent: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
    title: 'Built-In Web Server & SQLite',
    desc: 'Ship REST APIs, HTML DOM parsers, SQLite 3 persistent apps, and native WebView desktop interfaces without external toolchains.',
  },
];

export default function HomePage() {
  return (
    <div className="space-y-24 pb-24">
      <JsonLd />

      {/* Hero Section */}
      <section className="relative pt-10 md:pt-16 pb-12 overflow-hidden bg-grid-surface border-b border-border/60">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[360px] bg-gradient-to-tr from-cyan-500/20 via-sky-500/10 to-indigo-500/20 blur-3xl pointer-events-none rounded-full"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            {/* Clickable Release Pill */}
            <Link
              href="/docs"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-card border border-border hover:border-cyan-500/50 text-cyan-600 dark:text-cyan-300 text-xs font-mono font-semibold shadow-sm transition group"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-500" />
              <span>VSS 3.4.0 Released — Comprehensions, DataFrames &amp; Worker Threads</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>

            {/* Primary Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-extrabold tracking-tight text-foreground leading-[1.08]">
              The Power of C with the{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                Simplicity of English
              </span>
            </h1>

            <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              VSS (Very Simple Syntax) is a compiled, general-purpose language designed by{' '}
              <Link href="/creator" className="text-cyan-600 dark:text-cyan-300 font-semibold hover:underline">
                {VSS_CREATOR.name}
              </Link>
              . Read like natural English; execute on a fast C11 stack VM with ARC memory and OS threads.
            </p>

            {/* Hero CTA Row */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                href="/learn"
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-sky-400 hover:from-cyan-400 hover:to-sky-300 text-slate-950 font-bold text-sm transition shadow-lg shadow-cyan-500/20 inline-flex items-center justify-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                <span>Start Learning VSS</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/deploy"
                className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-card border border-border hover:border-cyan-500/50 text-foreground font-semibold text-sm transition inline-flex items-center justify-center gap-2"
              >
                <Rocket className="w-4 h-4 text-cyan-500" />
                <span>Try Cloud Playground</span>
              </Link>

              <a
                href={VSS_CREATOR.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-card border border-border hover:border-cyan-500/50 text-foreground font-semibold text-sm transition inline-flex items-center justify-center gap-2"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub Source</span>
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" />
              </a>
            </div>
          </div>

          {/* Interactive Code + Terminal + Install Switcher */}
          <HeroCodeShowcase />

          {/* Quick Spec Highlights Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
            <div className="rounded-2xl bg-card/80 border border-border px-4 py-3 text-center">
              <div className="font-mono text-lg font-extrabold text-cyan-500">v3.4.0</div>
              <div className="text-xs text-muted-foreground mt-0.5">Latest Release</div>
            </div>
            <div className="rounded-2xl bg-card/80 border border-border px-4 py-3 text-center">
              <div className="font-mono text-lg font-extrabold text-emerald-500">ARC + C11</div>
              <div className="text-xs text-muted-foreground mt-0.5">Deterministic Runtime</div>
            </div>
            <div className="rounded-2xl bg-card/80 border border-border px-4 py-3 text-center">
              <div className="font-mono text-lg font-extrabold text-indigo-400">40+ Modules</div>
              <div className="text-xs text-muted-foreground mt-0.5">Stdlib &amp; AI Packages</div>
            </div>
            <div className="rounded-2xl bg-card/80 border border-border px-4 py-3 text-center">
              <div className="font-mono text-lg font-extrabold text-foreground">Win / Mac / Linux</div>
              <div className="text-xs text-muted-foreground mt-0.5">Native Toolchains</div>
            </div>
          </div>
        </div>
      </section>

      {/* Dual Learning Tracks Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              VSS Academy
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
              Choose Your Learning Track
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base max-w-2xl">
              Whether you are writing your first line of code or coming from Python, C, or Go, start on the path tailored to your experience.
            </p>
          </div>
          <Link
            href="/roadmap/learning"
            className="text-xs font-semibold text-cyan-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1 shrink-0"
          >
            <span>View Full 8-Stage Roadmap</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-card border border-cyan-500/40 p-8 flex flex-col justify-between gap-6 shadow-lg">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 border border-cyan-500/30">
                <BookOpen className="w-3.5 h-3.5" /> Beginner Friendly
              </span>
              <h3 className="text-2xl font-extrabold text-foreground">Start from Absolute Zero</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                No prior programming background needed. Understand what code, variables, conditions, loops, and functions mean in plain English before writing full VSS programs.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/learn/from-scratch"
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-sky-400 hover:from-cyan-400 hover:to-sky-300 text-slate-950 font-bold text-sm transition inline-flex items-center gap-2"
              >
                <span>First Concepts</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/learn/beginner"
                className="px-5 py-3 rounded-xl bg-muted hover:bg-border/60 text-foreground font-semibold text-sm transition"
              >
                12 Beginner Lessons
              </Link>
            </div>
          </div>

          <div className="rounded-3xl bg-card border border-border p-8 flex flex-col justify-between gap-6 shadow-lg">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/15 text-indigo-500 dark:text-indigo-300 border border-indigo-500/30">
                <Zap className="w-3.5 h-3.5" /> Experienced Engineers
              </span>
              <h3 className="text-2xl font-extrabold text-foreground">30-Minute Fast Track</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Already know Python, C, Rust, or Go? Jump straight into the syntax cheat sheet, formal grammar spec, concurrency engine, and DSA implementations.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/cheatsheet"
                className="px-5 py-3 rounded-xl bg-foreground text-background hover:opacity-90 font-bold text-sm transition inline-flex items-center gap-2"
              >
                <span>Syntax Cheat Sheet</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/language"
                className="px-5 py-3 rounded-xl bg-muted hover:bg-border/60 text-foreground font-semibold text-sm transition"
              >
                Grammar Manual
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Bento Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
            Language Architecture
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Why Developers Choose VSS
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto">
            Readable English syntax on top of a rock-solid C11 bytecode runtime and batteries-included standard library.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ARCHITECTURE_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="p-6 rounded-2xl bg-card border border-border hover:border-cyan-500/40 transition shadow-sm space-y-3"
              >
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${pillar.accent}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-foreground">{pillar.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{pillar.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Explore Platform Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href="/capabilities"
            className="p-6 rounded-2xl bg-card border border-border hover:border-cyan-500/50 transition group space-y-2"
          >
            <div className="flex items-center justify-between text-cyan-500">
              <Code2 className="w-5 h-5" />
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </div>
            <h3 className="font-bold text-foreground">Python Parity Matrix</h3>
            <p className="text-xs text-muted-foreground">DataFrames, Autograd, Linear Algebra &amp; Web APIs.</p>
          </Link>

          <Link
            href="/dsa"
            className="p-6 rounded-2xl bg-card border border-border hover:border-cyan-500/50 transition group space-y-2"
          >
            <div className="flex items-center justify-between text-emerald-500">
              <Cpu className="w-5 h-5" />
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </div>
            <h3 className="font-bold text-foreground">Algorithms &amp; DSA</h3>
            <p className="text-xs text-muted-foreground">Sorting, searching, recursion &amp; complexity guides.</p>
          </Link>

          <Link
            href="/database"
            className="p-6 rounded-2xl bg-card border border-border hover:border-cyan-500/50 transition group space-y-2"
          >
            <div className="flex items-center justify-between text-indigo-400">
              <Database className="w-5 h-5" />
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </div>
            <h3 className="font-bold text-foreground">SQLite &amp; Backend</h3>
            <p className="text-xs text-muted-foreground">Native SQL queries, HTTP routers &amp; microservices.</p>
          </Link>

          <Link
            href="/install"
            className="p-6 rounded-2xl bg-card border border-border hover:border-cyan-500/50 transition group space-y-2"
          >
            <div className="flex items-center justify-between text-amber-400">
              <Download className="w-5 h-5" />
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </div>
            <h3 className="font-bold text-foreground">Install VSS CLI</h3>
            <p className="text-xs text-muted-foreground">WinGet, GitHub Releases, Linux &amp; macOS source.</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
