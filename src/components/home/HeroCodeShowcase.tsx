"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Copy, Cpu, Database, Globe, Layers, Play, Sparkles, Terminal } from "lucide-react";

interface ShowcaseTab {
  id: string;
  label: string;
  filename: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
  code: string;
  output: string;
}

const SHOWCASE_TABS: ShowcaseTab[] = [
  {
    id: "comprehensions",
    label: "v3.4 Comprehensions",
    filename: "comprehensions.vss",
    badge: "VSS 3.4 Syntax",
    icon: Sparkles,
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
    label: "OS Worker Threads",
    filename: "parallel_workers.vss",
    badge: "Concurrency",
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
    label: "DataFrames & AI",
    filename: "analytics.vss",
    badge: "Data Science",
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
    label: "Web Server & SQL",
    filename: "api_service.vss",
    badge: "Zero-Dep Backend",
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
say "Listening cleanly on http://localhost:8080"`,
    output: `[VSS Bytecode] Route registered: GET /api/health
Listening cleanly on http://localhost:8080`,
  },
];

const INSTALL_COMMANDS = [
  { id: "windows", label: "Windows (WinGet)", cmd: "winget install VSS.VSS" },
  { id: "unix", label: "Linux / macOS", cmd: "git clone https://github.com/siddharth-1118/vss-language.git && cd vss-language/vss && make VERSION=3.4.0 BUILD_TYPE=Release" },
];

export function HeroCodeShowcase() {
  const [activeTabId, setActiveTabId] = useState<string>(SHOWCASE_TABS[0].id);
  const [installOs, setInstallOs] = useState<string>("windows");
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedInstall, setCopiedInstall] = useState(false);
  const [simulatedRunCount, setSimulatedRunCount] = useState(0);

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

  return (
    <div className="space-y-4">
      {/* Interactive Tabbed Code Terminal */}
      <div className="rounded-3xl border border-slate-800 bg-[#080d1a] text-slate-100 shadow-2xl shadow-cyan-950/30 overflow-hidden">
        {/* Top Bar with Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-[#0c1324] border-b border-slate-800">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {SHOWCASE_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTabId(tab.id);
                    setSimulatedRunCount(0);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition whitespace-nowrap ${
                    isActive
                      ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/40 shadow-sm"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/70 border border-transparent"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline-flex px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
              {activeTab.badge}
            </span>
            <button
              type="button"
              onClick={copyCode}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs transition"
              title="Copy snippet"
            >
              {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedCode ? "Copied" : "Copy"}</span>
            </button>
            <button
              type="button"
              onClick={() => setSimulatedRunCount((c) => c + 1)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition"
            >
              <Play className="w-3 h-3" />
              <span>Run</span>
            </button>
          </div>
        </div>

        {/* Code + Output Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
          <div className="lg:col-span-8 p-4 sm:p-5 overflow-x-auto">
            <div className="text-[11px] font-mono text-slate-500 mb-3 flex items-center justify-between">
              <span>{activeTab.filename}</span>
              <span>Bytecode VM</span>
            </div>
            <pre className="font-mono text-[13px] leading-6 whitespace-pre text-slate-100">
              <code>
                {activeTab.code.split("\n").map((line, i) => (
                  <div key={i} className="flex">
                    <span className="pr-4 w-8 text-right select-none text-slate-600 shrink-0">
                      {i + 1}
                    </span>
                    <span className="flex-1">{line}</span>
                  </div>
                ))}
              </code>
            </pre>
          </div>

          <div className="lg:col-span-4 bg-[#050912] p-4 sm:p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Terminal Output</span>
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  {simulatedRunCount > 0 ? `Run #${simulatedRunCount} OK` : "Exit 0"}
                </span>
              </div>
              <pre className="font-mono text-xs leading-6 text-emerald-300 whitespace-pre-wrap bg-slate-900/60 border border-slate-800/80 rounded-xl p-3.5">
                {activeTab.output}
              </pre>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-800/80 text-xs">
              <span className="text-slate-400">Want to edit &amp; test?</span>
              <Link
                href="/deploy"
                className="inline-flex items-center gap-1 font-semibold text-cyan-400 hover:text-cyan-300 transition"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Open Cloud Playground</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Install Bar */}
      <div className="rounded-2xl border border-border bg-card p-3 sm:px-4 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
            Quick Install
          </span>
          <div className="inline-flex rounded-lg bg-muted p-0.5 border border-border">
            {INSTALL_COMMANDS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setInstallOs(item.id)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition ${
                  installOs === item.id
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 min-w-0 flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2">
          <code className="font-mono text-xs text-cyan-300 truncate">{activeInstall.cmd}</code>
          <button
            type="button"
            onClick={copyInstall}
            className="text-slate-400 hover:text-white transition shrink-0 p-1 rounded"
            aria-label="Copy install command"
            title="Copy install command"
          >
            {copiedInstall ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>

        <Link
          href="/install"
          className="text-xs font-semibold text-cyan-600 dark:text-cyan-400 hover:underline whitespace-nowrap shrink-0"
        >
          All platforms &rarr;
        </Link>
      </div>
    </div>
  );
}
