"use client";

import React, { useState, useRef, useEffect, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import {
  ChevronDown,
  Code,
  Cpu,
  Database,
  Globe,
  Menu,
  Moon,
  Search,
  Sun,
  X,
  Zap,
  CheckSquare,
  FileText,
  Shield,
} from 'lucide-react';
import { GithubIcon } from '@/components/icons/GithubIcon';
import { SearchModal } from '@/components/search/SearchModal';
import { VSS_CREATOR, VSS_VERSIONS } from '@/lib/vss-data';

export function Navbar() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVersionDropdownOpen, setIsVersionDropdownOpen] = useState(false);
  const [isTopicsDropdownOpen, setIsTopicsDropdownOpen] = useState(false);

  const topicsRef = useRef<HTMLDivElement>(null);
  const versionRef = useRef<HTMLDivElement>(null);

  const activeVersion = VSS_VERSIONS.find((v) => v.status === 'Latest') || VSS_VERSIONS[0];

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (topicsRef.current && !topicsRef.current.contains(event.target as Node)) {
        setIsTopicsDropdownOpen(false);
      }
      if (versionRef.current && !versionRef.current.contains(event.target as Node)) {
        setIsVersionDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const topicLinks = [
    { name: 'Capabilities & Python Parity', href: '/capabilities', icon: Shield, desc: 'DataFrames, Autograd, Comprehensions & DevFusion' },
    { name: 'Programs & Examples', href: '/programs', icon: Code, desc: 'Runnable VSS code examples & patterns' },
    { name: 'Data Structures & Algorithms', href: '/dsa', icon: Cpu, desc: 'Sorting, searching, trees & complexity' },
    { name: 'Web Servers & APIs', href: '/web-development', icon: Globe, desc: 'HTTP routing & JSON responses' },
    { name: 'Database & SQLite', href: '/database', icon: Database, desc: 'Native SQLite integration & queries' },
    { name: 'Concurrency Engine', href: '/concurrency', icon: Zap, desc: 'OS worker threads, channels & atomics' },
    { name: 'Practice Problems', href: '/practice', icon: CheckSquare, desc: 'Hands-on coding challenges' },
    { name: '30-Min Cheat Sheet', href: '/cheatsheet', icon: FileText, desc: 'Fast-track syntax reference' },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          {/* LEFT: Brand + Version Switcher */}
          <div className="flex items-center gap-3 min-w-0">
            <Link href="/" className="flex items-center gap-2.5 shrink-0 hover:opacity-90 transition-opacity">
              <span className="font-mono text-xs font-medium px-2 py-1 rounded bg-muted border border-border text-[var(--accent)] tabular-nums">
                vss&gt;
              </span>
              <span className="font-medium text-foreground text-base tracking-tight whitespace-nowrap">
                VSS
              </span>
            </Link>

            <div className="relative hidden md:block shrink-0" ref={versionRef}>
              <button
                type="button"
                onClick={() => setIsVersionDropdownOpen(!isVersionDropdownOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-card border border-border text-xs font-mono text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap tabular-nums"
                aria-expanded={isVersionDropdownOpen}
                aria-label="Select VSS Version"
              >
                <span>{activeVersion.version}</span>
                <ChevronDown className={`w-3.5 h-3.5 stroke-[1.5] transition-transform ${isVersionDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isVersionDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-72 rounded-lg bg-card border border-border p-1.5 z-50 font-sans text-xs">
                  <div className="px-3 py-1.5 text-xs text-muted-foreground border-b border-border mb-1">
                    Releases
                  </div>
                  {VSS_VERSIONS.map((v) => (
                    <Link
                      key={v.version}
                      href={v.docUrl}
                      onClick={() => setIsVersionDropdownOpen(false)}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-md hover:bg-muted transition-colors"
                    >
                      <span className="font-mono text-foreground truncate tabular-nums">{v.name}</span>
                      <span className="text-xs text-muted-foreground shrink-0">{v.status}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* CENTER: Navigation */}
          <nav className="hidden lg:flex items-center gap-1 font-sans shrink-0 text-sm">
            <Link
              href="/deploy"
              className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
                pathname === '/deploy' ? 'bg-muted text-foreground font-medium' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Playground
            </Link>

            <Link
              href="/docs"
              className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
                pathname.startsWith('/docs') ? 'bg-muted text-foreground font-medium' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Docs
            </Link>

            <Link
              href="/quantumshield"
              className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
                pathname === '/quantumshield' ? 'bg-muted text-foreground font-medium' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              QuantumShield
            </Link>

            <Link
              href="/capabilities"
              className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
                pathname === '/capabilities' ? 'bg-muted text-foreground font-medium' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Capabilities
            </Link>

            <Link
              href="/install"
              className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
                pathname === '/install' ? 'bg-muted text-foreground font-medium' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Install
            </Link>

            <div className="relative shrink-0" ref={topicsRef}>
              <button
                type="button"
                onClick={() => setIsTopicsDropdownOpen(!isTopicsDropdownOpen)}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
                  isTopicsDropdownOpen || topicLinks.some((t) => pathname === t.href)
                    ? 'bg-muted text-foreground font-medium'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                aria-expanded={isTopicsDropdownOpen}
              >
                <span>Modules</span>
                <ChevronDown className={`w-3.5 h-3.5 stroke-[1.5] transition-transform ${isTopicsDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isTopicsDropdownOpen && (
                <div className="absolute top-full right-0 mt-2 w-80 rounded-lg bg-card border border-border p-1.5 z-50 font-sans">
                  <div className="px-3 py-1.5 text-xs text-muted-foreground border-b border-border mb-1">
                    Modules &amp; guides
                  </div>
                  <div className="space-y-0.5 max-h-96 overflow-y-auto">
                    {topicLinks.map((topic) => {
                      const Icon = topic.icon;
                      return (
                        <Link
                          key={topic.href}
                          href={topic.href}
                          onClick={() => setIsTopicsDropdownOpen(false)}
                          className="flex items-start gap-2.5 px-3 py-2 rounded-md hover:bg-muted transition-colors"
                        >
                          <Icon className="w-4 h-4 stroke-[1.5] text-muted-foreground shrink-0 mt-0.5" />
                          <div className="min-w-0">
                            <div className="text-xs font-medium text-foreground">{topic.name}</div>
                            <div className="text-[11px] text-muted-foreground truncate">{topic.desc}</div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* RIGHT: Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center gap-2 px-3 h-8 rounded-md bg-card border border-border text-muted-foreground hover:text-foreground transition-colors text-xs"
            >
              <Search className="w-3.5 h-3.5 stroke-[1.5]" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden sm:inline font-mono text-[11px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground border border-border">
                ⌘K
              </kbd>
            </button>

            <a
              href={VSS_CREATOR.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-3 h-8 rounded-md border border-border text-muted-foreground hover:text-foreground transition-colors text-xs"
              title="GitHub Repository"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>

            <button
              type="button"
              onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
              className="h-8 w-8 rounded-md border border-border text-muted-foreground hover:text-foreground transition-colors flex items-center justify-center"
              aria-label="Toggle theme"
            >
              {mounted && resolvedTheme === 'light' ? (
                <Moon className="w-4 h-4 stroke-[1.5]" />
              ) : (
                <Sun className="w-4 h-4 stroke-[1.5]" />
              )}
            </button>

            <Link
              href="/learn"
              className="hidden sm:inline-flex items-center px-3.5 h-8 rounded-md bg-foreground text-background hover:opacity-90 font-medium text-xs transition-opacity whitespace-nowrap"
            >
              Learn VSS
            </Link>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden h-8 w-8 rounded-md border border-border text-muted-foreground hover:text-foreground flex items-center justify-center"
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <X className="w-4 h-4 stroke-[1.5]" /> : <Menu className="w-4 h-4 stroke-[1.5]" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden bg-background border-b border-border px-4 py-4 space-y-1">
            <Link href="/learn" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-sm font-medium text-foreground bg-muted">
              Learn VSS
            </Link>
            <Link href="/deploy" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-sm text-muted-foreground hover:text-foreground">
              Playground
            </Link>
            <Link href="/docs" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-sm text-muted-foreground hover:text-foreground">
              Docs
            </Link>
            <Link href="/quantumshield" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-sm text-muted-foreground hover:text-foreground">
              QuantumShield
            </Link>
            <Link href="/capabilities" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-sm text-muted-foreground hover:text-foreground">
              Capabilities
            </Link>
            <Link href="/install" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-md text-sm text-muted-foreground hover:text-foreground">
              Install
            </Link>
          </div>
        )}
      </header>

      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
