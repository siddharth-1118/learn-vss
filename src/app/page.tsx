import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Code2,
  Cpu,
  Database,
  Download,
  Globe,
  Layers,
  ShieldCheck,
  Terminal,
  Zap,
} from 'lucide-react';
import { HeroCodeShowcase } from '@/components/home/HeroCodeShowcase';
import { ArchitecturePipeline } from '@/components/home/ArchitecturePipeline';
import { QuantumShieldSection } from '@/components/home/QuantumShieldSection';
import { JsonLd } from '@/components/seo/JsonLd';
import { VSS_CREATOR } from '@/lib/vss-data';

const ARCHITECTURE_PILLARS = [
  {
    icon: Cpu,
    title: 'Pure C11 stack bytecode VM',
    desc: 'Compiled from C11 with a zero-dependency lexer, AST, semantic checker, bytecode compiler, and portable stack VM.',
  },
  {
    icon: ShieldCheck,
    title: 'Deterministic ARC + cycle GC',
    desc: 'Reference counting reclaims values immediately upon scope exit, backed by a trial-decrement cycle collector.',
  },
  {
    icon: Zap,
    title: 'Async coroutines and OS threads',
    desc: 'Run cooperative async_gather loops or spawn parallel background tasks across hardware cores with channels and atomics.',
  },
  {
    icon: Code2,
    title: 'Comprehensions and slicing',
    desc: 'Expressive v3.4 list and map comprehensions with when filters, portion/rear slicing, and typed rescue blocks.',
  },
  {
    icon: Layers,
    title: 'Python parity stdlib and Prism 3D',
    desc: 'Ships with DataFrames, Autograd, HTML DOM parsing, lockfile resolution, and the Prism 3D/VFX/MP4 media engine.',
  },
  {
    icon: Globe,
    title: 'Built-in web server, LSP, and SQLite',
    desc: 'Build REST APIs, connect editors via vss lsp, and query embedded SQLite databases without external toolchains.',
  },
];

export default function HomePage() {
  return (
    <div className="pb-24">
      <JsonLd />

      {/* HERO: Asymmetric Workbench Split */}
      <section className="border-b border-border bg-background">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-12 pb-16 lg:pt-20 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <Link
                href="/quantumshield"
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card hover:bg-muted border border-border text-xs font-mono text-[var(--accent)] transition-colors"
              >
                <span>NEW · QuantumShield PQC Inside</span>
                <ArrowRight className="w-3 h-3 stroke-[1.5]" />
              </Link>

              <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-muted-foreground tabular-nums">
                <span className="text-[var(--accent)]">v3.4.0</span>
                <span>·</span>
                <span>C11 Stack VM</span>
                <span>·</span>
                <span>REPL &amp; LSP</span>
                <span>·</span>
                <span>MIT</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-medium tracking-[-0.03em] text-foreground leading-[1.06]">
                The power of C with the simplicity of English
              </h1>

              <p className="text-muted-foreground text-base sm:text-lg max-w-[34rem] leading-relaxed">
                VSS (Very Simple Syntax) is a compiled, general-purpose language designed by{' '}
                <Link href="/creator" className="text-foreground underline decoration-border underline-offset-4 hover:decoration-[var(--accent)]">
                  {VSS_CREATOR.name}
                </Link>
                . Write readable programs that run on a C11 stack VM with ARC memory, OS threads, and native C FFI.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/learn"
                  className="h-11 px-5 rounded-lg bg-foreground text-background hover:opacity-90 font-medium text-sm transition-opacity inline-flex items-center gap-2"
                >
                  <BookOpen className="w-4 h-4 stroke-[1.5]" />
                  <span>Start learning VSS</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.5]" />
                </Link>

                <Link
                  href="/deploy"
                  className="h-11 px-5 rounded-lg bg-card border border-border hover:bg-muted text-foreground font-medium text-sm transition-colors inline-flex items-center gap-2"
                >
                  <Terminal className="w-4 h-4 stroke-[1.5] text-muted-foreground" />
                  <span>Cloud playground</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroCodeShowcase />
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE COMPILER PIPELINE */}
      <section className="border-b border-border bg-card/40">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-1.5">
              <div className="text-xs font-mono text-[var(--accent)]">Compiler internals</div>
              <h2 className="text-2xl sm:text-3xl font-medium text-foreground tracking-tight">
                From source text to bytecode VM
              </h2>
            </div>
            <Link href="/docs" className="text-xs font-medium text-[var(--accent)] hover:underline inline-flex items-center gap-1">
              <span>Read language docs</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" />
            </Link>
          </div>
          <ArchitecturePipeline />
        </div>
      </section>

      {/* QUANTUMSHIELD-CORE PQC SECTION (before VSS Academy) */}
      <QuantumShieldSection />

      {/* DUAL LEARNING TRACKS */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-20 border-b border-border">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <span className="text-xs font-mono text-[var(--accent)]">
              VSS Academy
            </span>
            <h2 className="text-2xl sm:text-3xl font-medium text-foreground tracking-tight">
              Choose your learning track
            </h2>
            <p className="text-muted-foreground text-sm max-w-2xl">
              Whether you are writing your first line of code or coming from Python, C, or Go, start on the path tailored to your experience.
            </p>
          </div>
          <Link
            href="/roadmap/learning"
            className="text-xs font-medium text-[var(--accent)] hover:underline inline-flex items-center gap-1 shrink-0"
          >
            <span>View 8-stage roadmap</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl bg-card border border-border p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-2.5">
              <div className="text-xs font-mono text-[var(--accent)]">Track 01 · Beginner</div>
              <h3 className="text-xl font-medium text-foreground">Start from absolute zero</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                No prior programming background needed. Understand what code, variables, conditions, loops, and functions mean in plain English before writing full VSS programs.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/learn/from-scratch"
                className="h-10 px-4 rounded-lg bg-foreground text-background hover:opacity-90 font-medium text-sm transition-opacity inline-flex items-center gap-2"
              >
                <span>First concepts</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5]" />
              </Link>
              <Link
                href="/learn/beginner"
                className="h-10 px-4 rounded-lg bg-muted hover:opacity-90 text-foreground font-medium text-sm transition-opacity inline-flex items-center"
              >
                12 beginner lessons
              </Link>
            </div>
          </div>

          <div className="rounded-xl bg-card border border-border p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-2.5">
              <div className="text-xs font-mono text-muted-foreground">Track 02 · Experienced engineers</div>
              <h3 className="text-xl font-medium text-foreground">30-minute fast track</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Already know Python, C, Rust, or Go? Jump straight into the syntax cheat sheet, formal grammar spec, concurrency engine, and DSA implementations.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/cheatsheet"
                className="h-10 px-4 rounded-lg bg-muted hover:opacity-90 text-foreground border border-border font-medium text-sm transition-opacity inline-flex items-center gap-2"
              >
                <span>Syntax cheat sheet</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5]" />
              </Link>
              <Link
                href="/language"
                className="h-10 px-4 rounded-lg bg-background hover:bg-muted text-foreground border border-border font-medium text-sm transition-colors inline-flex items-center"
              >
                Grammar manual
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ARCHITECTURE CAPABILITIES INDEX (Asymmetric 5/7 split) */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-20 border-b border-border">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-4">
            <div className="text-xs font-mono text-[var(--accent)]">Runtime &amp; stdlib</div>
            <h2 className="text-2xl sm:text-3xl font-medium text-foreground tracking-tight leading-snug">
              Built for systems, web backends, and media
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Every VSS program runs on a portable C11 runtime with an interactive REPL, an LSP server, lockfile dependency resolution, and native binary buffer primitives.
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-border border-t border-b border-border">
            {ARCHITECTURE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="py-5 flex items-start gap-4">
                  <Icon className="w-4 h-4 stroke-[1.5] text-muted-foreground shrink-0 mt-1" />
                  <div className="space-y-1">
                    <h3 className="text-sm font-medium text-foreground">{pillar.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{pillar.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* EXPLORE PLATFORM DIRECTORY */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href="/capabilities"
            className="p-5 rounded-xl bg-card border border-border hover:bg-muted transition-colors group space-y-2"
          >
            <div className="flex items-center justify-between text-muted-foreground">
              <Code2 className="w-4 h-4 stroke-[1.5]" />
              <ArrowRight className="w-4 h-4 stroke-[1.5] group-hover:translate-x-0.5 transition-transform" />
            </div>
            <h3 className="text-sm font-medium text-foreground">Python parity matrix</h3>
            <p className="text-xs text-muted-foreground">DataFrames, Autograd, Linear Algebra &amp; Web APIs.</p>
          </Link>

          <Link
            href="/dsa"
            className="p-5 rounded-xl bg-card border border-border hover:bg-muted transition-colors group space-y-2"
          >
            <div className="flex items-center justify-between text-muted-foreground">
              <Cpu className="w-4 h-4 stroke-[1.5]" />
              <ArrowRight className="w-4 h-4 stroke-[1.5] group-hover:translate-x-0.5 transition-transform" />
            </div>
            <h3 className="text-sm font-medium text-foreground">Algorithms &amp; DSA</h3>
            <p className="text-xs text-muted-foreground">Sorting, searching, recursion &amp; complexity guides.</p>
          </Link>

          <Link
            href="/database"
            className="p-5 rounded-xl bg-card border border-border hover:bg-muted transition-colors group space-y-2"
          >
            <div className="flex items-center justify-between text-muted-foreground">
              <Database className="w-4 h-4 stroke-[1.5]" />
              <ArrowRight className="w-4 h-4 stroke-[1.5] group-hover:translate-x-0.5 transition-transform" />
            </div>
            <h3 className="text-sm font-medium text-foreground">SQLite &amp; backend</h3>
            <p className="text-xs text-muted-foreground">Native SQL queries, HTTP routers &amp; microservices.</p>
          </Link>

          <Link
            href="/install"
            className="p-5 rounded-xl bg-card border border-border hover:bg-muted transition-colors group space-y-2"
          >
            <div className="flex items-center justify-between text-muted-foreground">
              <Download className="w-4 h-4 stroke-[1.5]" />
              <ArrowRight className="w-4 h-4 stroke-[1.5] group-hover:translate-x-0.5 transition-transform" />
            </div>
            <h3 className="text-sm font-medium text-foreground">Install VSS CLI</h3>
            <p className="text-xs text-muted-foreground">WinGet, GitHub Releases, Linux &amp; macOS source.</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
