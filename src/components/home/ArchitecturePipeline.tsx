"use client";

import React, { useState } from "react";

interface PipelineStage {
  id: string;
  step: string;
  name: string;
  file: string;
  summary: string;
  artifactTitle: string;
  artifactBody: string;
}

const STAGES: PipelineStage[] = [
  {
    id: "lexer",
    step: "01",
    name: "Lexer",
    file: "vss/src/lexer.c",
    summary: "Single-pass scanner with line/column tracking, hex/binary/octal/scientific numbers, and UTF-8 escapes.",
    artifactTitle: "Token stream",
    artifactBody: `TOKEN_MAKE      "make"
TOKEN_IDENT     "x"
TOKEN_BECOMES   "becomes"
TOKEN_NUMBER    "0xFF"      -> 255
TOKEN_NEWLINE   "\\n"`,
  },
  {
    id: "parser",
    step: "02",
    name: "Parser & AST",
    file: "vss/src/parser.c",
    summary: "Recursive-descent parser producing typed AST nodes for comprehensions, destructuring, and typed rescue blocks.",
    artifactTitle: "AST statement",
    artifactBody: `VSS_STMT_MAKE {
  name: "x",
  initializer: VSS_EXPR_NUMBER(255.0)
}`,
  },
  {
    id: "semantic",
    step: "03",
    name: "Semantic pass",
    file: "vss/src/semantic.c",
    summary: "Validates optional type annotations, class inheritance graphs, and interface method shapes before codegen.",
    artifactTitle: "Checks",
    artifactBody: `[pass 1] register enums, interfaces, classes
[pass 2] verify interface method arity
[pass 3] infer_type & types_compatible()`,
  },
  {
    id: "vm",
    step: "04",
    name: "Bytecode & VM",
    file: "vss/src/vm.c",
    summary: "Executes `.vssc` chunks with ARC reference counting, cycle-detecting GC, dynamic C FFI, and cooperative async.",
    artifactTitle: "Bytecode chunk",
    artifactBody: `0000  OP_CONSTANT      0 (255)
0002  OP_DEFINE_GLOBAL 1 ("x")
0004  OP_RETURN`,
  },
];

export function ArchitecturePipeline() {
  const [activeId, setActiveId] = useState<string>("lexer");
  const active = STAGES.find((s) => s.id === activeId) || STAGES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3" role="tablist" aria-label="Compiler stages">
        {STAGES.map((stage) => {
          const isActive = stage.id === activeId;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(stage.id)}
              className={`text-left p-5 rounded-xl border transition-colors ${
                isActive
                  ? "bg-card border-[var(--accent)]"
                  : "bg-card/60 border-border hover:bg-card"
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono tabular-nums mb-2">
                <span className={isActive ? "text-[var(--accent)]" : "text-muted-foreground"}>
                  {stage.step}
                </span>
                <span className="text-muted-foreground">{stage.file}</span>
              </div>
              <div className="text-base font-medium text-foreground">{stage.name}</div>
              <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                {stage.summary}
              </p>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-5 rounded-xl border border-border bg-[#141415] text-[#ededed] overflow-hidden">
        <div className="px-4 py-2.5 bg-[#0f0f10] border-b border-white/[0.08] flex items-center justify-between text-xs font-mono">
          <span className="text-[#ededed]">{active.artifactTitle}</span>
          <span className="text-[#85858b]">{active.file}</span>
        </div>
        <pre className="p-4 font-mono text-xs leading-relaxed text-[#a1a1a6] overflow-x-auto whitespace-pre">
          {active.artifactBody}
        </pre>
      </div>
    </div>
  );
}
