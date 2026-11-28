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
  Rocket,
  Search,
  Sparkles,
  Sun,
  X,
  Zap,
  CheckSquare,
  FileText,
  Shield,
  Download,
  BookOpen,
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
      <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* LEFT: Brand + Version Switcher */}
          <div className="flex items-center gap-2.5 min-w-0">
            <Link href="/" className="flex items-center gap-2.5 group shrink-0">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-cyan-400 via-sky-400 to-indigo-500 p-0.5 shadow-md shadow-cyan-500/20 group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-slate-950 rounded-[9px] flex items-center justify-center font-mono font-bold text-cyan-400 text-xs sm:text-sm">
                  VSS
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-foreground text-sm sm:text-base tracking-tight leading-none whitespace-nowrap group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
                  VSS Language
                </span>
                <span className="text-[10px] text-muted-foreground font-mono tracking-wide mt-0.5 hidden sm:inline whitespace-nowrap">
                  Very Simple Syntax
                </span>
              </div>
            </Link>

            {/* Version Dropdown */}
            <div className="relative hidden md:block shrink-0" ref={versionRef}>
              <button
                type="button"
                onClick={() => setIsVersionDropdownOpen(!isVersionDropdownOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-card border border-border hover:border-cyan-500/50 text-xs font-mono text-foreground transition whitespace-nowrap"
                aria-expanded={isVersionDropdownOpen}
                aria-label="Select VSS Version"
              >
                <span className="font-semibold">{activeVersion.version}</span>
                <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 border border-cyan-500/30 uppercase">
                  {activeVersion.status}
                </span>
                <ChevronDown className={`w-3 h-3 text-cyan-500 transition-transform ${isVersionDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isVersionDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-72 rounded-2xl bg-card border border-border shadow-2xl p-2 z-50 font-sans text-xs">
                  <div className="px-3 py-1.5 text-[10px] font-mono text-cyan-600 dark:text-cyan-400 uppercase font-bold border-b border-border mb-1">
                    VSS Releases
                  </div>
                  {VSS_VERSIONS.map((v) => (
                    <Link
                      key={v.version}
                      href={v.docUrl}
                      onClick={() => setIsVersionDropdownOpen(false)}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl hover:bg-muted transition"
                    >
                      <span className="font-mono text-foreground font-semibold truncate">{v.name}</span>
                      <span className="text-[10px] font-bold text-cyan-600 dark:text-cyan-400 shrink-0">{v.status}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* CENTER: Single-Line Navigation */}
          <nav className="hidden lg:flex items-center gap-1 font-sans shrink-0">
            <Link
              href="/learn"
              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-cyan-500 to-sky-400 hover:from-cyan-400 hover:to-sky-300 text-slate-950 transition shadow-sm shadow-cyan-500/20 flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Learn VSS</span>
            </Link>

            <Link
              href="/deploy"
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                pathname === '/deploy'
                  ? 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 border border-cyan-500/30'
                  : 'text-foreground/80 hover:text-foreground hover:bg-muted'
              }`}
            >
              <Rocket className="w-3.5 h-3.5 text-cyan-500" />
              <span>Playground</span>
            </Link>

            <Link
              href="/docs"
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition whitespace-nowrap shrink-0 ${
                pathname.startsWith('/docs')
                  ? 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300'
                  : 'text-foreground/80 hover:text-foreground hover:bg-muted'
              }`}
            >
              Docs
            </Link>

            <Link
              href="/capabilities"
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition whitespace-nowrap shrink-0 ${
                pathname === '/capabilities'
                  ? 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300'
                  : 'text-foreground/80 hover:text-foreground hover:bg-muted'
              }`}
            >
              Capabilities
            </Link>

            <Link
              href="/install"
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition whitespace-nowrap shrink-0 ${
                pathname === '/install'
                  ? 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300'
                  : 'text-foreground/80 hover:text-foreground hover:bg-muted'
              }`}
            >
              Install
            </Link>

            {/* Topics Dropdown */}
            <div className="relative shrink-0" ref={topicsRef}>
              <button
                type="button"
                onClick={() => setIsTopicsDropdownOpen(!isTopicsDropdownOpen)}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition whitespace-nowrap ${
                  isTopicsDropdownOpen || topicLinks.some((t) => pathname === t.href)
                    ? 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300'
                    : 'text-foreground/80 hover:text-foreground hover:bg-muted'
                }`}
                aria-expanded={isTopicsDropdownOpen}
              >
                <span>Modules</span>
                <ChevronDown className={`w-3.5 h-3.5 text-cyan-500 transition-transform ${isTopicsDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isTopicsDropdownOpen && (
                <div className="absolute top-full right-0 mt-2 w-80 rounded-2xl bg-card border border-border shadow-2xl p-2 z-50 font-sans">
                  <div className="px-3 py-1.5 text-[10px] font-mono text-cyan-600 dark:text-cyan-400 uppercase font-bold border-b border-border mb-1">
                    Explore VSS Modules
                  </div>
                  <div className="space-y-0.5 max-h-96 overflow-y-auto">
                    {topicLinks.map((topic) => {
                      const Icon = topic.icon;
                      const isTopicActive = pathname === topic.href;
                      return (
                        <Link
                          key={topic.href}
                          href={topic.href}
                          onClick={() => setIsTopicsDropdownOpen(false)}
                          className={`flex items-start gap-3 p-2.5 rounded-xl transition ${
                            isTopicActive ? 'bg-cyan-500/15 border border-cyan-500/30' : 'hover:bg-muted'
                          }`}
                        >
                          <div className="p-1.5 rounded-lg bg-muted text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-foreground">{topic.name}</div>
                            <p className="text-[11px] text-muted-foreground mt-0.5 leading-snug">
                              {topic.desc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* RIGHT: Search, Theme Toggle, GitHub, Mobile Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl bg-card border border-border hover:border-cyan-500/50 text-muted-foreground hover:text-foreground transition text-xs"
              aria-label="Search documentation"
            >
              <Search className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
              <span className="hidden xl:inline">Search...</span>
              <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-muted rounded border border-border text-muted-foreground">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-xl bg-card border border-border hover:border-cyan-500/50 text-foreground transition"
              aria-label="Toggle color theme"
              title="Toggle light/dark theme"
            >
              {mounted && resolvedTheme === 'light' ? (
                <Moon className="w-4 h-4 text-slate-700" />
              ) : (
                <Sun className="w-4 h-4 text-cyan-400" />
              )}
            </button>

            <a
              href={VSS_CREATOR.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-card border border-border hover:border-cyan-500/50 text-foreground transition text-xs font-medium"
              aria-label="VSS Language GitHub Repository"
              title="View vss-language on GitHub"
            >
              <GithubIcon className="w-4 h-4" />
              <span className="hidden xl:inline font-mono">GitHub</span>
            </a>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-card border border-border hover:border-cyan-500/50 text-foreground transition"
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {isMobileMenuOpen ? <X className="w-4 h-4 text-cyan-500" /> : <Menu className="w-4 h-4 text-cyan-500" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-background/95 backdrop-blur-xl border-b border-border p-4 space-y-2 max-h-[calc(100vh-4rem)] overflow-y-auto font-sans">
            <div className="grid grid-cols-2 gap-2 pb-2">
              <Link
                href="/learn"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-cyan-500 to-sky-400 text-slate-950"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Learn VSS</span>
              </Link>
              <Link
                href="/deploy"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold bg-card border border-border text-foreground"
              >
                <Rocket className="w-3.5 h-3.5 text-cyan-500" />
                <span>Playground</span>
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-1.5 text-xs">
              <Link href="/docs" onClick={() => setIsMobileMenuOpen(false)} className="px-3 py-2 rounded-lg hover:bg-muted text-foreground font-semibold flex items-center gap-2">
                <BookOpen className="w-3.5 h-3.5 text-cyan-500" /> Docs Hub
              </Link>
              <Link href="/install" onClick={() => setIsMobileMenuOpen(false)} className="px-3 py-2 rounded-lg hover:bg-muted text-foreground font-semibold flex items-center gap-2">
                <Download className="w-3.5 h-3.5 text-cyan-500" /> Install CLI
              </Link>
              <Link href="/language" onClick={() => setIsMobileMenuOpen(false)} className="px-3 py-2 rounded-lg hover:bg-muted text-foreground font-semibold flex items-center gap-2">
                <Code className="w-3.5 h-3.5 text-cyan-500" /> Grammar Spec
              </Link>
              <Link href="/what-can-i-build" onClick={() => setIsMobileMenuOpen(false)} className="px-3 py-2 rounded-lg hover:bg-muted text-foreground font-semibold flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-cyan-500" /> Use Cases
              </Link>
            </div>

            <div className="pt-2 border-t border-border text-[10px] font-mono text-muted-foreground uppercase font-bold px-2">
              Modules & Guides
            </div>
            <div className="grid grid-cols-1 gap-1">
              {topicLinks.map((topic) => (
                <Link
                  key={topic.href}
                  href={topic.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-xs font-medium text-foreground/90 hover:bg-muted hover:text-cyan-500 transition"
                >
                  {topic.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
