"use client";

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { Search, X, ArrowRight } from 'lucide-react';
import { SEARCH_INDEX } from '@/lib/vss-data';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    if (!query.trim()) {
      return SEARCH_INDEX.slice(0, 6);
    }
    const q = query.toLowerCase();
    return SEARCH_INDEX.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 bg-slate-950/75 backdrop-blur-md p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search VSS documentation"
    >
      <div
        className="w-full max-w-2xl bg-card border border-border rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center px-4 border-b border-border">
          <Search className="w-4 h-4 text-cyan-500 shrink-0 mr-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search VSS v3.4 docs, comprehensions, install, concurrency..."
            className="w-full py-3.5 bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none text-sm font-sans"
            autoFocus
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-3 space-y-1.5 font-sans">
          <div className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider px-2 pb-1">
            {query.trim() ? `Matches (${results.length})` : 'Quick Jump'}
          </div>

          {results.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground text-sm">
              No documentation matches found for &quot;{query}&quot;
            </div>
          ) : (
            results.map((item) => (
              <Link
                key={item.id}
                href={item.url}
                onClick={onClose}
                className="flex items-center justify-between gap-3 p-3 rounded-xl hover:bg-muted border border-transparent hover:border-border transition group"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 shrink-0">
                      {item.category}
                    </span>
                    <span className="font-semibold text-sm text-foreground group-hover:text-cyan-500 transition truncate">
                      {item.title}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-1">
                    {item.description}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-cyan-500 shrink-0 transition" />
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
