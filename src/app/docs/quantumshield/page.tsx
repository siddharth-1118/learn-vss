import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, ShieldAlert } from 'lucide-react';
import { CodeBlock } from '@/components/ui/CodeBlock';

export const metadata: Metadata = {
  title: 'QuantumShield Docs — Beginner Guide',
  description: 'Step-by-step guide to building and running post-quantum encryption in VSS with QuantumShield-Core.',
};

export default function QuantumShieldDocsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 space-y-10">
      <div className="space-y-4">
        <Link href="/quantumshield" className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--accent)] hover:underline">
          <ArrowLeft className="w-3.5 h-3.5 stroke-[1.5]" />
          <span>Back to QuantumShield</span>
        </Link>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
          QuantumShield-Core Quick Start
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Run post-quantum encryption (ML-KEM-768 + HKDF-SHA3-256 + QSHD v1 AEAD) in under 30 seconds.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-lg font-medium text-foreground">Step 1 — Clone &amp; Build</h2>
        <CodeBlock
          code={`git clone https://github.com/siddharth-1118/QuantumShield-Core.git
cd QuantumShield-Core/c_core
# Linux / macOS:
bash build.sh
# Windows:
call build.bat`}
          filename="build"
          language="bash"
          output="ALL C PQC TESTS PASSED!"
          showOutput
        />
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-medium text-foreground">Step 2 — Encrypt &amp; Decrypt a File</h2>
        <CodeBlock
          code={`cd ..
python3 tools/qshield.py keygen --out my.key
echo "hello quantum world" > hello.txt
python3 tools/qshield.py encrypt --key my.key --in hello.txt --out hello.qshd
python3 tools/qshield.py decrypt --key my.key --in hello.qshd --out hello_out.txt
diff hello.txt hello_out.txt && echo OK`}
          filename="cli"
          language="bash"
          output="OK"
          showOutput
        />
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-medium text-foreground">Step 3 — Sign &amp; Verify (FIPS 204 ML-DSA-65)</h2>
        <CodeBlock
          code={`python3 tools/qshield.py sign --key my.key --in hello.txt --out hello.sig
python3 tools/qshield.py verify --key my.key --in hello.txt --sig hello.sig`}
          filename="sign"
          language="bash"
          output="VERIFY PASS"
          showOutput
        />
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-medium text-foreground">Step 4 — Localhost HTTP/JSON Bridge</h2>
        <CodeBlock
          code={`vss run bridge/pqc_service.vss 100 optional-api-key
curl http://127.0.0.1:18443/health`}
          filename="bridge"
          language="bash"
          output='{"status":"ok","kem":"ML-KEM-768 (FIPS 203)"}'
          showOutput
        />
        <div className="p-4 rounded-lg bg-card border border-[var(--accent)]/30 flex items-start gap-3 text-xs text-muted-foreground">
          <ShieldAlert className="w-4 h-4 stroke-[1.5] text-[var(--accent)] shrink-0 mt-0.5" />
          <span>Never expose plain HTTP + <code className="font-mono text-foreground">X-API-Key</code> to the internet. Terminate TLS with nginx (<code className="font-mono text-foreground">examples/tls/</code>).</span>
        </div>
      </section>

      <div className="pt-4 border-t border-border flex flex-wrap items-center gap-4 text-xs">
        <a
          href="https://github.com/siddharth-1118/QuantumShield-Core/releases/tag/v1.0.2"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[var(--accent)] hover:underline"
        >
          <span>Download v1.0.2 binaries (Windows + Linux)</span>
          <ExternalLink className="w-3.5 h-3.5 stroke-[1.5]" />
        </a>
        <a
          href="https://github.com/siddharth-1118/QuantumShield-Core/blob/main/API.md"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
        >
          <span>Full C99 API Reference</span>
          <ExternalLink className="w-3.5 h-3.5 stroke-[1.5]" />
        </a>
      </div>
    </div>
  );
}
