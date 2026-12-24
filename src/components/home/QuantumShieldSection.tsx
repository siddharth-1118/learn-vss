"use client";

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Copy, ShieldCheck, Terminal } from 'lucide-react';

function useCountUp(target: number, active: boolean, durationMs = 900) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, active, durationMs]);
  return val;
}

const DEMOS = [
  {
    id: 'vss',
    label: 'VSS Code',
    filename: 'quantum_demo.vss',
    code: `include "pqc"
include "crypto"

make kp becomes pqc.kem_keygen()
make enc becomes pqc.kem_encaps(kp.public_key)
make ss becomes pqc.kem_decaps(enc.ciphertext, kp.secret_key)
make box becomes pqc.encrypt(ss, "Hello Quantum World", "vss")
say "Decrypted: " + pqc.decrypt(enc.shared_secret, box.nonce, box.ciphertext, box.tag, "vss")`,
    output: 'Decrypted: Hello Quantum World',
  },
  {
    id: 'cli',
    label: 'CLI Tool',
    filename: 'terminal',
    code: `python3 tools/qshield.py keygen --out my.key
python3 tools/qshield.py encrypt --key my.key --in hello.txt --out hello.qshd
python3 tools/qshield.py decrypt --key my.key --in hello.qshd --out hello_out.txt`,
    output: 'Encrypted hello.txt -> hello.qshd (1219 bytes)\nDecrypted hello.qshd -> hello_out.txt (31 bytes)',
  },
  {
    id: 'http',
    label: 'HTTP Bridge',
    filename: 'curl',
    code: `vss run bridge/pqc_service.vss 100
curl http://127.0.0.1:18443/health
curl -X POST http://127.0.0.1:18443/kem/keygen`,
    output: '{"status":"ok","kem":"ML-KEM-768 (FIPS 203)","aead":"SHAKE256-CTR + HMAC-SHA3-256"}',
  },
] as const;

export function QuantumShieldSection() {
  const [tab, setTab] = useState<'vss' | 'cli' | 'http'>('vss');
  const [copied, setCopied] = useState(false);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const acvpCount = useCountUp(300, visible, 850);
  const kemOps = useCountUp(8086, visible, 1000);
  const current = DEMOS.find((d) => d.id === tab) ?? DEMOS[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(current.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section
      ref={sectionRef}
      id="quantumshield"
      className="border-b border-border bg-card/30"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--accent)]">
              <ShieldCheck className="w-3.5 h-3.5 stroke-[1.5]" />
              <span>QuantumShield-Core v1.0.2</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-medium text-foreground tracking-tight leading-snug">
              Quantum Cryptography in VSS. One Command.
            </h2>

            <p className="text-sm text-muted-foreground leading-relaxed">
              Zero RSA. Zero ECC. NIST-standardized ML-KEM + ML-DSA, built into VSS. Pure ISO C99 core with zero external runtime dependencies.
            </p>

            <ol className="space-y-2.5 text-xs text-muted-foreground pt-1">
              <li className="flex items-start gap-3">
                <span className="font-mono text-[var(--accent)] shrink-0">01</span>
                <span>Generate quantum-resistant <code className="font-mono text-foreground">ML-KEM-768</code> keys with one call.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-mono text-[var(--accent)] shrink-0">02</span>
                <span>Derive domain-separated session keys via <code className="font-mono text-foreground">HKDF-SHA3-256</code>.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-mono text-[var(--accent)] shrink-0">03</span>
                <span>Encrypt files or messages with chunked <code className="font-mono text-foreground">QSHD v1</code> AEAD.</span>
              </li>
            </ol>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/quantumshield"
                className="h-10 px-4 rounded-lg bg-foreground text-background hover:opacity-90 font-medium text-xs transition-opacity inline-flex items-center gap-2"
              >
                <span>Explore QuantumShield</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" />
              </Link>
              <Link
                href="/docs/quantumshield"
                className="h-10 px-4 rounded-lg bg-card border border-border hover:bg-muted text-foreground font-medium text-xs transition-colors inline-flex items-center"
              >
                Beginner guide
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl overflow-hidden border border-border bg-background qs-fade-up">
              <div className="flex items-center justify-between px-4 py-2.5 bg-card border-b border-border">
                <div className="flex items-center gap-1.5">
                  {DEMOS.map((d) => (
                    <button
                      type="button"
                      key={d.id}
                      onClick={() => setTab(d.id)}
                      className={`px-2.5 py-1 rounded-md text-xs font-mono transition-colors ${
                        tab === d.id
                          ? 'bg-muted text-[var(--accent)] border border-border'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="p-5 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto">
                <div className="flex items-center gap-2 text-muted-foreground text-[11px] mb-3">
                  <Terminal className="w-3.5 h-3.5 stroke-[1.5]" />
                  <span>{current.filename}</span>
                </div>
                <pre className="text-foreground whitespace-pre">{current.code}</pre>
              </div>

              <div className="px-5 py-3 bg-card/70 border-t border-border font-mono text-xs text-emerald-500 whitespace-pre-wrap">
                <span className="text-muted-foreground mr-2">&gt;</span>
                {current.output}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          <div className="p-5 rounded-xl bg-card border border-border">
            <div className="text-2xl font-medium font-mono text-foreground tabular-nums">
              {acvpCount}/300
            </div>
            <div className="text-xs text-muted-foreground mt-1">NIST ACVP KAT PASS</div>
          </div>
          <div className="p-5 rounded-xl bg-card border border-border">
            <div className="text-2xl font-medium font-mono text-[var(--accent)] tabular-nums">
              {kemOps.toLocaleString()} <span className="text-sm text-muted-foreground">ops/s</span>
            </div>
            <div className="text-xs text-muted-foreground mt-1">ML-KEM-768 keygen</div>
          </div>
          <div className="p-5 rounded-xl bg-card border border-border">
            <div className="text-2xl font-medium font-mono text-foreground">FIPS 203 + 204</div>
            <div className="text-xs text-muted-foreground mt-1">+ SLH-DSA (FIPS 205)</div>
          </div>
          <div className="p-5 rounded-xl bg-card border border-border">
            <div className="text-2xl font-medium font-mono text-emerald-500">Apache-2.0</div>
            <div className="text-xs text-muted-foreground mt-1">Zero RSA / Zero ECC core</div>
          </div>
        </div>
      </div>
    </section>
  );
}
