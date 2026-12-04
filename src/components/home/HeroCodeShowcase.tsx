"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Box, Check, Code2, Copy, Cpu, Database, Globe, Play, Terminal } from "lucide-react";

interface ShowcaseTab {
  id: string;
  label: string;
  filename: string;
  icon: React.ComponentType<{ className?: string }>;
  code: string;
  output: string;
}

const SHOWCASE_TABS: ShowcaseTab[] = [
  {
    id: "comprehensions",
    label: "Comprehensions",
    filename: "comprehensions.vss",
    icon: Code2,
    code: `note Filter & transform collections in plain English
make scores becomes [ 65, 88, 92, 74, 99 ]
make honors becomes [ s * 1.05 each s in scores when s at_least 85 ]
make gradebook becomes map [ "top_{s}" : s each s in honors ]

when 92 in scores and 50 not in scores
  scores item 0 becomes 70
  say "Honors count: " + size of honors
  say "Top entry: " + gradebook field "top_92.4"
finish`,
    output: `Honors count: 3
Top entry: 92.4`,
  },
  {
    id: "concurrency",
    label: "Concurrency",
    filename: "parallel_workers.vss",
    icon: Cpu,
    code: `note Dispatch parallel tasks across native OS threads
make counter becomes atomic_create(0)

task process_batch needs id
  atomic_add(counter, id * 10)
  send id * 10
finish

make job becomes start process_batch(4)
parallel item in [ 1, 2, 3 ]
  atomic_add(counter, item)
finish

say "Job result: " + await job
say "Atomic total: " + atomic_get(counter)`,
    output: `Job result: 40
Atomic total: 46`,
  },
  {
    id: "data-ai",
    label: "Data & AI",
    filename: "analytics.vss",
    icon: Database,
    code: `note Tabular DataFrames + Autograd differentiation
grab dataframe
grab autograd

make csv becomes "name,score,grade\\nAlice,95,A\\nBob,82,B\\nCarol,91,A"
make df becomes dataframe.from_csv(csv)
make honors becomes df.filter("grade", "A")

make x becomes autograd.scalar(3.0)
make y becomes x.mul(x).add(x)
y.backward()

say "Honors rows: " + honors.count()
say "dy/dx at x=3: " + x.grad()`,
    output: `Honors rows: 2
dy/dx at x=3: 7.0`,
  },
  {
    id: "web-sql",
    label: "Web & SQL",
    filename: "api_service.vss",
    icon: Globe,
    code: `note Built-in HTTP server + native SQLite 3 storage
grab webserver
grab database

make db becomes database.open("campus.db")
db.execute("CREATE TABLE IF NOT EXISTS events (id INT, title TEXT)")

make server becomes WebServer()
server.init()

task health
  send webserver.json_response(200, map [ "status": "ok", "vm": "v3.4.0" ])
finish

server.get("/api/health", health)
say "Listening on http://localhost:8080"`,
    output: `[VSS Bytecode] Route registered: GET /api/health
Listening on http://localhost:8080`,
  },
  {
    id: "prism-3d",
    label: "Prism 3D",
    filename: "prism_render.vss",
    icon: Box,
    code: `note Pure-VSS 3D renderer, Z-buffer, VFX & MP4 export
grab "packages/prism"

make ren becomes prism.Renderer3D(96, 64, 75)
make torus becomes prism.mesh_torus(1.25, 0.42, 12, 8)
ren.clear_depth()
ren.render_mesh_lit(torus, 0, 0, 4.8, 0.5, 0.9, 0.2, [0, 0, 0], [0, 0, 0], [0.5, 0.9, -1.0], 24, 0.75)
prism.fx_bloom(ren.fb, 195, 0.28)
prism.encode_mp4([ren.fb], 12, "render.mp4")`,
    output: `Rendered 96x64 lit 3D frame -> render.mp4`,
  },
];

const INSTALL_COMMANDS = [
  { id: "windows", label: "WinGet", cmd: "winget install VSS.VSS" },
  {
    id: "unix",
    label: "Linux / macOS",
    cmd: "git clone https://github.com/siddharth-1118/vss-language.git && cd vss-language/vss && make",
  },
];

export function HeroCodeShowcase() {
  const [activeTabId, setActiveTabId] = useState<string>(SHOWCASE_TABS[0].id);
  const [installOs, setInstallOs] = useState<string>("windows");
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedInstall, setCopiedInstall] = useState(false);
  const [showOutput, setShowOutput] = useState(true);

  const activeTab = SHOWCASE_TABS.find((t) => t.id === activeTabId) || SHOWCASE_TABS[0];
  const activeInstall = INSTALL_COMMANDS.find((c) => c.id === installOs) || INSTALL_COMMANDS[0];

  const copyCode = () => {
    navigator.clipboard.writeText(activeTab.code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  const copyInstall = () => {
    navigator.clipboard.writeText(activeInstall.cmd);
    setCopiedInstall(true);
    setTimeout(() => setCopiedInstall(false), 1800);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      const next = SHOWCASE_TABS[(idx + 1) % SHOWCASE_TABS.length];
      setActiveTabId(next.id);
    } else if (e.key === "ArrowLeft") {
      const prev = SHOWCASE_TABS[(idx - 1 + SHOWCASE_TABS.length) % SHOWCASE_TABS.length];
      setActiveTabId(prev.id);
    }
  };

  return (
    <div className="space-y-3">
      {/* Workbench Window */}
      <div className="rounded-xl border border-border bg-[#19191b] text-[#ededed] overflow-hidden">
        {/* Tab Bar */}
        <div
          className="flex items-center justify-between gap-2 px-3 py-2 bg-[#0f0f10] border-b border-white/[0.08]"
          role="tablist"
          aria-label="VSS code examples"
        >
          <div className="flex items-center gap-1 overflow-x-auto">
            {SHOWCASE_TABS.map((tab, idx) => {
              const Icon = tab.icon;
              const isActive = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveTabId(tab.id);
                    setShowOutput(true);
                  }}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? "bg-[#232325] text-[#ededed] border border-white/[0.08]"
                      : "text-[#85858b] hover:text-[#ededed] border border-transparent"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 stroke-[1.5]" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setShowOutput((v) => !v)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#232325] hover:bg-[#2c2c30] text-[#ededed] text-xs transition-colors"
            >
              <Play className="w-3 h-3 stroke-[1.5] text-[#e5a045]" />
              <span>{showOutput ? "Hide" : "Run"}</span>
            </button>
            <button
              type="button"
              onClick={copyCode}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#232325] hover:bg-[#2c2c30] text-[#a1a1a6] hover:text-[#ededed] text-xs transition-colors"
              aria-label="Copy source code"
            >
              {copiedCode ? (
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

        {/* Code Body */}
        <div className="p-4 overflow-x-auto font-mono text-[13px] leading-relaxed bg-[#141415]">
          <pre className="whitespace-pre text-[#ededed]">
            {activeTab.code.split("\n").map((line, i) => (
              <div key={i} className="flex">
                <span className="select-none w-7 pr-3 text-right text-[#85858b] tabular-nums text-xs">
                  {i + 1}
                </span>
                <span className={line.trim().startsWith("note ") ? "text-[#85858b]" : "text-[#ededed]"}>
                  {line}
                </span>
              </div>
            ))}
          </pre>
        </div>

        {/* Output Drawer */}
        {showOutput && (
          <div className="bg-[#0f0f10] border-t border-white/[0.08] px-4 py-3 font-mono text-xs">
            <div className="flex items-center justify-between text-[#85858b] mb-1.5">
              <span className="inline-flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 stroke-[1.5] text-[#e5a045]" />
                <span>vss run {activeTab.filename}</span>
              </span>
              <Link href="/deploy" className="text-[#e5a045] hover:underline">
                Open playground
              </Link>
            </div>
            <pre className="whitespace-pre-wrap text-[#4cc38a]">{activeTab.output}</pre>
          </div>
        )}
      </div>

      {/* Compact Install Strip */}
      <div className="rounded-lg border border-border bg-card px-3 py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          {INSTALL_COMMANDS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setInstallOs(item.id)}
              className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${
                installOs === item.id
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 min-w-0 flex-1 justify-end">
          <code className="font-mono text-xs text-foreground truncate">{activeInstall.cmd}</code>
          <button
            type="button"
            onClick={copyInstall}
            className="p-1.5 rounded bg-muted text-muted-foreground hover:text-foreground transition-colors shrink-0"
            aria-label="Copy install command"
          >
            {copiedInstall ? (
              <Check className="w-3.5 h-3.5 stroke-[1.5] text-[#4cc38a]" />
            ) : (
              <Copy className="w-3.5 h-3.5 stroke-[1.5]" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
