import React from 'react';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { VSS_CREATOR } from '@/lib/vss-data';

export function Footer() {
  return (
    <footer className="border-t border-border bg-card text-muted-foreground text-xs">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-10">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-medium px-2 py-0.5 rounded bg-muted border border-border text-[var(--accent)]">
                vss&gt;
              </span>
              <span className="font-medium text-foreground text-sm">
                VSS Programming Language
              </span>
            </div>
            <p className="text-muted-foreground leading-relaxed text-xs max-w-sm">
              Very Simple Syntax — a general-purpose programming language compiled in C11 with ARC memory management and native OS worker-thread concurrency.
            </p>
            <div className="p-4 rounded-lg bg-background border border-border space-y-1.5">
              <div className="font-medium text-foreground">
                Created by {VSS_CREATOR.name}
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Lead compiler architect and author of the VSS specification and stack VM.
              </p>
              <div className="pt-1 flex items-center flex-wrap gap-4 text-xs">
                <Link href="/creator" className="text-[var(--accent)] hover:underline font-medium">
                  Creator profile
                </Link>
                <a
                  href={VSS_CREATOR.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
                >
                  <span>Source repo</span>
                  <ExternalLink className="w-3 h-3 stroke-[1.5]" />
                </a>
                <a
                  href={VSS_CREATOR.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 stroke-[1.5]" />
                </a>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-foreground text-xs mb-3">
              Documentation
            </h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="/getting-started" className="hover:text-foreground transition-colors">Getting started</Link></li>
              <li><Link href="/install" className="hover:text-foreground transition-colors">Installation</Link></li>
              <li><Link href="/language" className="hover:text-foreground transition-colors">Grammar specification</Link></li>
              <li><Link href="/cheatsheet" className="hover:text-foreground transition-colors">30-min cheat sheet</Link></li>
              <li><Link href="/docs" className="hover:text-foreground transition-colors">Documentation hub</Link></li>
              <li><Link href="/docs/v3-1" className="hover:text-foreground transition-colors">Concurrency specs</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-foreground text-xs mb-3">
              Learning &amp; modules
            </h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="/learn" className="hover:text-foreground transition-colors">VSS Academy</Link></li>
              <li><Link href="/learn/from-scratch" className="hover:text-foreground transition-colors">Start from zero</Link></li>
              <li><Link href="/programs" className="hover:text-foreground transition-colors">Programs library</Link></li>
              <li><Link href="/dsa" className="hover:text-foreground transition-colors">Data structures &amp; DSA</Link></li>
              <li><Link href="/web-development" className="hover:text-foreground transition-colors">Web servers &amp; APIs</Link></li>
              <li><Link href="/roadmap/learning" className="hover:text-foreground transition-colors">Learning roadmap</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-foreground text-xs mb-3">
              Ecosystem
            </h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="/deploy" className="hover:text-foreground transition-colors">Cloud playground</Link></li>
              <li><Link href="/quantumshield" className="hover:text-foreground transition-colors">Post-Quantum Cryptography</Link></li>
              <li>
                <a
                  href="https://github.com/siddharth-1118/QuantumShield-Core"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors inline-flex items-center gap-1"
                >
                  <span>QuantumShield GitHub</span>
                  <ExternalLink className="w-3 h-3 stroke-[1.5]" />
                </a>
              </li>
              <li><Link href="/capabilities" className="hover:text-foreground transition-colors">Python parity matrix</Link></li>
              <li><Link href="/install" className="hover:text-foreground transition-colors">WinGet: {VSS_CREATOR.wingetPackage}</Link></li>
              <li>
                <a
                  href={VSS_CREATOR.vscodeExtUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground transition-colors inline-flex items-center gap-1"
                >
                  <span>VS Code extension</span>
                  <ExternalLink className="w-3 h-3 stroke-[1.5]" />
                </a>
              </li>
              <li><Link href="/creator" className="hover:text-foreground transition-colors">Creator &amp; attribution</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-muted-foreground">
          <span>© 2024–2026 {VSS_CREATOR.name}. MIT License.</span>
          <div className="flex items-center gap-4">
            <Link href="/sitemap.xml" className="hover:text-foreground transition-colors">Sitemap</Link>
            <Link href="/robots.txt" className="hover:text-foreground transition-colors">Robots</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
