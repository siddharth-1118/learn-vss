"use client";

import React, { useState } from 'react';
import { Check, Copy, Play, Terminal } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  output?: string;
  showOutput?: boolean;
}

const VSS_KEYWORDS = new Set([
  'make', 'keep', 'becomes', 'set', 'say', 'ask', 'when', 'orwhen', 'otherwise',
  'finish', 'repeat', 'through', 'to', 'step', 'each', 'in', 'not', 'during',
  'leave', 'skip', 'task', 'needs', 'send', 'give', 'grab', 'include', 'start',
  'await', 'parallel', 'lock', 'attempt', 'rescue', 'choose', 'case', 'shape',
  'extends', 'implements', 'blueprint', 'choices', 'struct', 'map', 'list',
  'yes', 'no', 'true', 'false', 'empty', 'and', 'or', 'above', 'below',
  'at_least', 'at_most', 'same_as', 'not_same_as', 'size', 'of', 'item', 'field', 'portion', 'rear',
]);

function highlightLine(line: string): React.ReactNode {
  const trimmed = line.trimStart();
  if (trimmed.startsWith('note ') || trimmed === 'note' || trimmed.startsWith('#')) {
    return <span className="text-slate-400 italic">{line}</span>;
  }

  const tokens = line.split(/("(?:[^"\\]|\\.)*"|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g);
  return tokens.map((tok, i) => {
    if (!tok) return null;
    if (tok.startsWith('"') && tok.endsWith('"')) {
      return <span key={i} className="text-emerald-300">{tok}</span>;
    }
    if (/^\d+(?:\.\d+)?$/.test(tok)) {
      return <span key={i} className="text-amber-300">{tok}</span>;
    }
    if (VSS_KEYWORDS.has(tok)) {
      return <span key={i} className="text-cyan-300 font-semibold">{tok}</span>;
    }
    return <span key={i} className="text-slate-100">{tok}</span>;
  });
}

export function CodeBlock({
  code,
  language = 'vss',
  filename,
  output,
  showOutput = true,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [isExecuting, setIsExecuting] = useState(false);
  const [hasExecuted, setHasExecuted] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleRun = () => {
    setIsExecuting(true);
    setTimeout(() => {
      setIsExecuting(false);
      setHasExecuted(true);
    }, 280);
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#080d1a] text-slate-100 shadow-xl shadow-black/25 overflow-hidden font-mono text-sm my-4">
      {/* Header bar */}
      <div className="flex items-center justify-between gap-2 px-4 py-2.5 bg-[#0d1426] border-b border-slate-800/90 text-xs">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
          </div>
          {filename && (
            <span className="font-mono font-medium text-slate-300 truncate text-xs">
              {filename}
            </span>
          )}
          <span className="px-2 py-0.5 rounded-md text-[10px] uppercase font-bold tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 shrink-0">
            {language}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {output && (
            <button
              type="button"
              onClick={handleRun}
              disabled={isExecuting}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/30 transition text-[11px] font-sans font-semibold disabled:opacity-50"
              title="Simulate script output"
            >
              <Play className={`w-3 h-3 ${isExecuting ? 'animate-pulse' : ''}`} />
              <span>{isExecuting ? 'Running...' : hasExecuted ? 'Run Again' : 'Simulate Run'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/80 transition text-[11px] font-sans font-medium"
            title="Copy code"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-emerald-400" />
                <span className="text-emerald-300 font-semibold">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code body */}
      <div className="p-4 sm:p-5 overflow-x-auto">
        <pre className="font-mono text-[13px] leading-6 whitespace-pre">
          <code>
            {code.split('\n').map((line, idx) => (
              <div key={idx} className="flex">
                <span className="pr-4 text-slate-600 select-none text-right w-9 shrink-0 font-normal">
                  {idx + 1}
                </span>
                <span className="flex-1">{highlightLine(line)}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>

      {/* Output panel */}
      {showOutput && output && (
        <div className="border-t border-slate-800 bg-[#050811] px-4 py-3 text-xs">
          <div className="flex items-center justify-between text-slate-400 mb-2 text-[11px] font-sans font-semibold">
            <span className="flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-emerald-400" />
              <span>Output</span>
            </span>
            {hasExecuted && (
              <span className="text-emerald-400 font-mono text-[10px]">Exited 0</span>
            )}
          </div>
          <pre className="text-emerald-300 font-mono text-xs whitespace-pre-wrap bg-slate-900/70 p-3 rounded-xl border border-slate-800/80">
            {output}
          </pre>
        </div>
      )}
    </div>
  );
}
