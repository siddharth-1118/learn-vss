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
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRun = () => {
    setIsExecuting(true);
    setTimeout(() => {
      setIsExecuting(false);
      setHasExecuted(true);
    }, 400);
  };

  return (
    <div className="rounded-2xl border border-border bg-card shadow-sm shadow-border/20 overflow-hidden font-mono text-sm my-4">
      {/* Header bar */}
      <div className="flex items-center justify-between px-5 py-3 bg-background/50 border-b border-border/50 text-xs text-muted-foreground">
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1.5">
            <div className="w-2 h-2 rounded-full bg-cyan-400/50" />
            <div className="w-2 h-2 rounded-full bg-amber-500/50" />
            <div className="w-2 h-2 rounded-full bg-emerald-500/50" />
          </div>
          {filename && (
            <span className="font-sans font-medium text-foreground ml-2">
              {filename}
            </span>
          )}
          <span className="px-1.5 py-0.5 rounded text-[0.75px] uppercase font-bold bg-border text-cyan-300 border border-border">
            {language}
          </span>
        </div>

        <div className="flex items-center space-x-2">
          {output && (
            <button
              onClick={handleRun}
              disabled={isExecuting}
              className="flex items-center space-x-1 px-2.5 py-1.5 rounded bg-cyan-400/10 hover:bg-cyan-400/20 text-cyan-300 border border-cyan-400/30 transition rounded-md text-[10px] font-semibold disabled:opacity-50"
              title="Run VSS script output simulator"
            >
              <Play className={`w-3 h-3 ${isExecuting ? 'animate-spin' : ''}`} />
              <span>{isExecuting ? 'Running...' : 'Simulate Run'}</span>
            </button>
          )}

          <button
            onClick={handleCopy}
            className="flex items-center space-x-1 px-2.5 py-1.5 rounded bg-border hover:bg-border/70 text-muted-foreground transition rounded-md"
            title="Copy code"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-emerald-400" />
                <span className="text-emerald-400 font-semibold text-[10px]">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span className="text-[10px]">Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code body */}
      <div className="p-6 overflow-x-auto">
        <pre className="font-mono whitespace-pre-wrap">
          <code className="text-slate-200">
            {code.split('\n').map((line, idx) => (
              <div key={idx} className="flex items-baseline">
                <span className="pr-2 text-slate-500 select-none text-right w-8 font-normal">
                  {idx + 1}
                </span>
                <span className="flex-1">{line}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>

      {/* Simulated Execution Output */}
      {showOutput && output && (hasExecuted || true) && (
        <div className="border-t border-border/40 bg-card/60 p-4 text-xs">
          <div className="flex items-center space-x-2 text-muted-foreground mb-1.5 text-[10px] font-semibold">
            <Terminal className="w-3 h-3 text-emerald-400" />
            <span>Output Window:</span>
          </div>
          <pre className="text-emerald-400 font-mono whitespace-pre-wrap bg-border p-2.5 rounded border border-border">
            {output}
          </pre>
        </div>
      )}
    </div>
  );
}