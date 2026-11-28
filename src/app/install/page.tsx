import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Code,
  Cpu,
  Download,
  ExternalLink,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { JsonLd } from '@/components/seo/JsonLd';
import { VSS_CREATOR } from '@/lib/vss-data';

export const metadata = {
  title: 'Install VSS Programming Language — Windows, Linux & macOS',
  description:
    'Official installation guide for VSS v3.4 created by Vooka Sai Siddharth. Install via Windows WinGet (VSS.VSS), GitHub Release binaries, VS Code Extension, or compile from C11 source.',
};

export default function InstallPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 font-sans">
      <JsonLd />

      {/* Header */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-600 dark:text-cyan-300 text-xs font-mono font-semibold">
          <Download className="w-3.5 h-3.5" />
          <span>OFFICIAL INSTALLATION GUIDE • VSS 3.4.0</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight">
          Install VSS Programming Language
        </h1>
        <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-3xl">
          Install prebuilt VSS v3.4 binaries on Windows via WinGet or GitHub Releases, or compile natively on Linux and macOS from pure C11 source.
        </p>
      </div>

      {/* Platform Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Windows WinGet */}
        <div className="p-6 sm:p-8 rounded-3xl bg-card border border-cyan-500/40 space-y-4 shadow-lg">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 uppercase tracking-wider">
                Recommended • Windows
              </span>
              <h2 className="text-2xl font-bold text-foreground">Microsoft WinGet</h2>
            </div>
            <ShieldCheck className="w-7 h-7 text-cyan-500 shrink-0" />
          </div>

          <p className="text-muted-foreground text-sm">
            Run PowerShell or Windows Terminal and install the official <code className="px-1.5 py-0.5 rounded bg-muted font-mono text-xs text-cyan-600 dark:text-cyan-300">{VSS_CREATOR.wingetPackage}</code> package:
          </p>

          <CodeBlock
            language="powershell"
            filename="powershell"
            code={`winget install VSS.VSS
vss version`}
            output={`VSS Programming Language
  Version:  3.4.0
  Build:    Release
  Platform: Windows x64`}
          />

          <p className="text-xs text-muted-foreground">
            Prefer a manual installer? Download the latest <code className="font-mono text-foreground">-Setup.exe</code> or <code className="font-mono text-foreground">.zip</code> archive from{' '}
            <a
              href={VSS_CREATOR.releasesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1"
            >
              GitHub Releases <ExternalLink className="w-3 h-3" />
            </a>.
          </p>
        </div>

        {/* Linux & macOS */}
        <div className="p-6 sm:p-8 rounded-3xl bg-card border border-border space-y-4 shadow-lg">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 uppercase tracking-wider">
                Linux &amp; macOS (Intel / Apple Silicon)
              </span>
              <h2 className="text-2xl font-bold text-foreground">Build from C11 Source</h2>
            </div>
            <Cpu className="w-7 h-7 text-emerald-500 shrink-0" />
          </div>

          <p className="text-muted-foreground text-sm">
            Compile the compiler and stack VM with GCC or Clang using the bundled <code className="px-1.5 py-0.5 rounded bg-muted font-mono text-xs text-cyan-600 dark:text-cyan-300">Makefile</code>:
          </p>

          <CodeBlock
            language="bash"
            filename="terminal"
            code={`git clone https://github.com/siddharth-1118/vss-language.git
cd vss-language/vss
make VERSION=3.4.0 BUILD_TYPE=Release CFLAGS="-std=c11 -O2 -Wall -Wextra -pedantic"
./vss version`}
            output={`VSS Programming Language
  Version:  3.4.0
  Build:    Release`}
          />

          <p className="text-xs text-muted-foreground">
            Optional system install: run <code className="font-mono text-foreground">sudo make install</code> to copy <code className="font-mono text-foreground">vss</code> into <code className="font-mono text-foreground">/usr/local/bin</code>.
          </p>
        </div>
      </div>

      {/* VS Code Extension & Verification */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 sm:p-8 rounded-3xl bg-card border border-border space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Code className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground">VS Code Language Extension</h3>
              <p className="text-xs text-muted-foreground font-mono">saisiddharth.vss-language</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Get syntax highlighting, code snippets, and file icons for <code className="font-mono text-foreground">.vss</code> files inside Visual Studio Code.
          </p>
          <a
            href={VSS_CREATOR.vscodeExtUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-foreground text-background hover:opacity-90 font-bold text-xs transition"
          >
            <span>Open in VS Code Marketplace</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-card border border-border space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground">Verify &amp; Run Your First File</h3>
              <p className="text-xs text-muted-foreground font-mono">vss test • vss run hello.vss</p>
            </div>
          </div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Run <code className="font-mono text-foreground">vss version</code> to confirm binary &amp; platform</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Run <code className="font-mono text-foreground">vss test</code> inside the repo to execute core diagnostics</span>
            </li>
          </ul>
          <Link
            href="/getting-started"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition"
          >
            <span>Continue to Quickstart Guide</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
