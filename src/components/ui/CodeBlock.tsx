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
  'await', 'async', 'yield', 'parallel', 'lock', 'attempt', 'rescue', 'always',
  'raise', 'choose', 'case', 'shape', 'extends', 'implements', 'blueprint',
  'choices', 'struct', 'map', 'list', 'yes', 'no', 'true', 'false', 'empty',
  'and', 'or', 'above', 'below', 'at_least', 'at_most', 'same_as', 'not_same_as',
  'size', 'of', 'item', 'field', 'portion', 'onward', 'rear', 'gather',
]);

function highlightLine(line: string): React.ReactNode {
  const trimmed = line.trimStart();
  if (trimmed.startsWith('note ') || trimmed === 'note' || trimmed.startsWith('#')) {
    return <span className="text-[#85858b]">{line}</span>;
  }

  const tokens = line.split(/("(?:[^"\\]|\\.)*"|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g);
  return tokens.map((tok, i) => {
    if (!tok) return null;
    if (tok.startsWith('"') && tok.endsWith('"')) {
      return <span key={i} className="text-[#4cc38a]">{tok}</span>;
    }
    if (/^\d+(?:\.\d+)?$/.test(tok)) {
      return <span key={i} className="text-[#d4a373]">{tok}</span>;
    }
    if (VSS_KEYWORDS.has(tok)) {
      return <span key={i} className="text-[#e5a045] font-medium">{tok}</span>;
    }
    return <span key={i} className="text-[#ededed]">{tok}</span>;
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
    }, 200);
  };

  return (
    <div className="rounded-xl border border-border bg-[#141415] text-[#ededed] overflow-hidden font-mono text-sm my-4">
      <div className="flex items-center justify-between gap-2 px-4 py-2.5 bg-[#0f0f10] border-b border-white/[0.08] text-xs">
        <div className="flex items-center gap-2.5 min-w-0">
          {filename && (
            <span className="font-mono font-medium text-[#ededed] truncate text-xs">
              {filename}
            </span>
          )}
          <span className="text-xs text-[#85858b] shrink-0">
            {language}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {output && (
            <button
              type="button"
              onClick={handleRun}
              disabled={isExecuting}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#232325] hover:bg-[#2c2c30] text-[#ededed] transition-colors text-xs font-sans font-medium disabled:opacity-50"
              title="Run example"
            >
              <Play className="w-3 h-3 stroke-[1.5] text-[#e5a045]" />
              <span>{isExecuting ? 'Running' : hasExecuted ? 'Run again' : 'Run'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#232325] hover:bg-[#2c2c30] text-[#a1a1a6] hover:text-[#ededed] transition-colors text-xs font-sans font-medium"
            title="Copy code"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 stroke-[1.5] text-[#4cc38a]" />
                <span className="text-[#4cc38a]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 stroke-[1.5]" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="p-4 overflow-x-auto">
        <pre className="font-mono text-[13px] leading-6 whitespace-pre">
          <code>
            {code.split('\n').map((line, idx) => (
              <div key={idx} className="flex">
                <span className="pr-4 text-[#85858b] select-none text-right w-9 shrink-0 font-normal tabular-nums text-xs">
                  {idx + 1}
                </span>
                <span className="flex-1">{highlightLine(line)}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>

      {showOutput && output && (
        <div className="border-t border-white/[0.08] bg-[#0f0f10] px-4 py-3 text-xs">
          <div className="flex items-center justify-between text-[#85858b] mb-2 text-xs font-sans">
            <span className="flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 stroke-[1.5] text-[#e5a045]" />
              <span>Output</span>
            </span>
            {hasExecuted && (
              <span className="text-[#4cc38a] font-mono text-xs">Exited 0</span>
            )}
          </div>
          <pre className="text-[#4cc38a] font-mono text-xs whitespace-pre-wrap bg-[#141415] p-3 rounded-lg border border-white/[0.08]">
            {output}
          </pre>
        </div>
      )}
    </div>
  );
}
