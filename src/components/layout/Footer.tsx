import React from 'react';
import Link from 'next/link';
import { ExternalLink, User } from 'lucide-react';
import { VSS_CREATOR } from '@/lib/vss-data';

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/60 text-muted-foreground text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-10">
          {/* Brand & Creator Card */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-400 to-indigo-500 p-0.5">
                <div className="w-full h-full bg-slate-950 rounded-[6px] flex items-center justify-center font-mono font-bold text-cyan-400 text-xs">
                  VSS
                </div>
              </div>
              <span className="font-bold text-foreground text-base tracking-tight">
                VSS Programming Language
              </span>
            </div>
            <p className="text-muted-foreground leading-relaxed text-xs max-w-sm">
              Very Simple Syntax — A readable, general-purpose programming language compiled in C11 with ARC memory management and native OS worker-thread concurrency.
            </p>
            <div className="p-4 rounded-2xl bg-background border border-border text-foreground/90 space-y-1.5">
              <div className="flex items-center gap-1.5 font-semibold text-cyan-600 dark:text-cyan-300">
                <User className="w-3.5 h-3.5" />
                <span>Created &amp; Invented by {VSS_CREATOR.name}</span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                Lead Compiler Architect &amp; Author of the VSS language specification and stack-based VM.
              </p>
              <div className="pt-1 flex items-center flex-wrap gap-3 text-[11px]">
                <Link href="/creator" className="text-cyan-600 dark:text-cyan-300 hover:underline font-medium">
                  Creator Profile
                </Link>
                <a
                  href={VSS_CREATOR.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
                >
                  <span>Source Repo</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
                <a
                  href={VSS_CREATOR.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Documentation */}
          <div>
            <h4 className="font-semibold text-foreground uppercase tracking-wider text-[11px] mb-3">
              Documentation
            </h4>
            <ul className="space-y-2.5 text-muted-foreground">
              <li><Link href="/getting-started" className="hover:text-cyan-500 transition">Getting Started</Link></li>
              <li><Link href="/install" className="hover:text-cyan-500 transition">Installation Guide</Link></li>
              <li><Link href="/language" className="hover:text-cyan-500 transition">Grammar Specification</Link></li>
              <li><Link href="/cheatsheet" className="hover:text-cyan-500 transition">30-Min Cheat Sheet</Link></li>
              <li><Link href="/docs" className="hover:text-cyan-500 transition">Documentation Hub</Link></li>
              <li><Link href="/docs/v3-1" className="hover:text-cyan-500 transition">Concurrency Specs</Link></li>
            </ul>
          </div>

          {/* Learning & Modules */}
          <div>
            <h4 className="font-semibold text-foreground uppercase tracking-wider text-[11px] mb-3">
              Learning &amp; Modules
            </h4>
            <ul className="space-y-2.5 text-muted-foreground">
              <li><Link href="/learn" className="hover:text-cyan-500 transition">VSS Academy</Link></li>
              <li><Link href="/learn/from-scratch" className="hover:text-cyan-500 transition">Start from Zero</Link></li>
              <li><Link href="/programs" className="hover:text-cyan-500 transition">Programs Library</Link></li>
              <li><Link href="/dsa" className="hover:text-cyan-500 transition">Data Structures &amp; DSA</Link></li>
              <li><Link href="/web-development" className="hover:text-cyan-500 transition">Web Servers &amp; APIs</Link></li>
              <li><Link href="/roadmap/learning" className="hover:text-cyan-500 transition">Learning Roadmap</Link></li>
            </ul>
          </div>

          {/* Ecosystem */}
          <div>
            <h4 className="font-semibold text-foreground uppercase tracking-wider text-[11px] mb-3">
              Ecosystem
            </h4>
            <ul className="space-y-2.5 text-muted-foreground">
              <li><Link href="/deploy" className="hover:text-cyan-500 transition">Cloud Playground</Link></li>
              <li><Link href="/capabilities" className="hover:text-cyan-500 transition">Python Parity Matrix</Link></li>
              <li><Link href="/install" className="hover:text-cyan-500 transition">WinGet: {VSS_CREATOR.wingetPackage}</Link></li>
              <li>
                <a
                  href={VSS_CREATOR.vscodeExtUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-500 transition inline-flex items-center gap-1"
                >
                  <span>VS Code Extension</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </li>
              <li>
                <a
                  href={VSS_CREATOR.releasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-500 transition inline-flex items-center gap-1"
                >
                  <span>GitHub Releases</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </li>
              <li><Link href="/about" className="hover:text-cyan-500 transition">About VSS</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} VSS Programming Language. Created by{' '}
            <strong className="text-foreground font-semibold">{VSS_CREATOR.name}</strong>. MIT License.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/sitemap.xml" className="hover:text-foreground transition">Sitemap</Link>
            <Link href="/robots.txt" className="hover:text-foreground transition">Robots.txt</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
