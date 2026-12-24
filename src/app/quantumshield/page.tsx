import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ExternalLink, Lock, ShieldAlert, ShieldCheck, Terminal } from 'lucide-react';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { QuantumEncryptLab } from '@/components/quantumshield/QuantumEncryptLab';
import { AiPromptCard } from '@/components/quantumshield/AiPromptCard';

export const metadata: Metadata = {
  title: 'QuantumShield-Core — Post-Quantum Cryptography in VSS',
  description: 'Zero RSA/ECC post-quantum cryptography in ISO C99 and VSS: ML-KEM-768 (FIPS 203), ML-DSA-65 (FIPS 204), SLH-DSA (FIPS 205), Argon2id, HKDF-SHA3-256, and QSHD v1 AEAD.',
};

const FEATURES = [
  { std: 'FIPS 203', name: 'ML-KEM-512 / 768 / 1024', desc: 'Lattice-based key encapsulation with branchless implicit rejection & constant-time Barrett compression.' },
  { std: 'FIPS 204', name: 'ML-DSA-44 / 65 / 87', desc: 'Module-lattice digital signatures with convenience wrappers (vss_mldsa65_*).' },
  { std: 'FIPS 205', name: 'SLH-DSA (SHAKE / SHA2)', desc: 'Stateless hash-based signatures relying solely on symmetric hash security.' },
  { std: 'RFC 9106', name: 'Argon2id', desc: 'OWASP-aligned password hashing with PHC formatting and constant-time verification.' },
  { std: 'RFC 5869', name: 'HKDF-SHA3-256', desc: 'Domain-separated session key derivation ("enc", "mac", "handshake").' },
  { std: 'CNSA 2.0', name: 'Opt-in Hybrid KEM', desc: 'X25519 + ML-KEM-768 combiners outputting 32-byte or 64-byte shared secrets.' },
];

const BENCHMARKS = [
  { op: 'ML-KEM-768 keygen', lat: '0.124 ms/op', tput: '8,086.8 ops/s' },
  { op: 'ML-KEM-768 encaps', lat: '0.134 ms/op', tput: '7,459.8 ops/s' },
  { op: 'ML-KEM-768 decaps', lat: '0.156 ms/op', tput: '6,410.7 ops/s' },
  { op: 'ML-DSA-65 keygen', lat: '0.402 ms/op', tput: '2,486.5 ops/s' },
  { op: 'ML-DSA-65 sign', lat: '0.875 ms/op', tput: '1,143.0 ops/s' },
  { op: 'ML-DSA-65 verify', lat: '0.350 ms/op', tput: '2,854.2 ops/s' },
  { op: 'PQ-AEAD encrypt (1 KB)', lat: '0.035 ms/op', tput: '28,978.0 ops/s' },
  { op: 'PQ-AEAD encrypt (1 MB)', lat: '25.148 ms/op', tput: '39.8 ops/s' },
];

const FAQS = [
  { q: 'Is QuantumShield-Core FIPS certified?', a: 'No. It passes 300/300 official NIST ACVP known-answer tests for ML-KEM & ML-DSA, but it is NOT FIPS 203/204/205 certified and has NOT undergone a third-party audit.' },
  { q: 'Does it depend on OpenSSL or liboqs at runtime?', a: 'No. The C99 core compiles with zero runtime third-party crypto dependencies on Windows (.dll) and Linux/macOS (.so).' },
  { q: 'Why offer an opt-in X25519 + ML-KEM-768 hybrid KEM?', a: 'Pure ML-KEM-768 is the default. The hybrid combiner adds defense-in-depth during the PQC transition, matching NSA CNSA 2.0 guidance.' },
  { q: 'Is pure-VSS (pqc_pure.vss) constant-time?', a: 'No. It runs inside a bytecode VM and is KEM-only by design for reference and education. Use the C99 core for production secret operations.' },
];

const vssExample = `grab pqc
grab crypto

make kp becomes pqc.kem_keygen()
make enc becomes pqc.kem_encaps(kp.public_key)
make ss becomes pqc.kem_decaps(enc.ciphertext, kp.secret_key)

make box becomes pqc.encrypt(ss, "Hello Quantum World", "vss-aad")
say pqc.decrypt(enc.shared_secret, box.nonce, box.ciphertext, box.tag, "vss-aad")`;

const cliExample = `cd c_core && bash build.sh
python3 tools/qshield.py keygen --out my.key
python3 tools/qshield.py encrypt --key my.key --in hello.txt --out hello.qshd
python3 tools/qshield.py decrypt --key my.key --in hello.qshd --out hello_out.txt`;

const httpExample = `vss run bridge/pqc_service.vss 100
curl http://127.0.0.1:18443/health
curl -X POST http://127.0.0.1:18443/encrypt -H "Content-Type: application/json" -d '{"key":"<64-hex>","plaintext":"hello"}'`;

export default function QuantumShieldPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 space-y-20">
      <section className="space-y-6 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card border border-border text-xs font-mono text-[var(--accent)]">
          <ShieldCheck className="w-3.5 h-3.5 stroke-[1.5]" />
          <span>QuantumShield-Core v1.0.2 · Apache-2.0</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-foreground leading-[1.08]">
          Post-Quantum Cryptography, built into VSS
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          Zero RSA. Zero ECC in the core. Pure ISO C99 implementations of NIST FIPS 202, 203, 204, and 205 paired with beginner-friendly VSS syntax, a CLI tool, and a localhost HTTP/JSON bridge.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href="https://github.com/siddharth-1118/QuantumShield-Core"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-foreground text-background hover:opacity-90 font-medium text-sm transition-opacity"
          >
            <span>View on GitHub</span>
            <ExternalLink className="w-4 h-4 stroke-[1.5]" />
          </a>
          <Link
            href="/docs/quantumshield"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-card border border-border hover:bg-muted text-foreground font-medium text-sm transition-colors"
          >
            <span>30-Second Quick Start</span>
            <ArrowRight className="w-4 h-4 stroke-[1.5]" />
          </Link>
        </div>
      </section>

      <section className="p-8 rounded-xl bg-card border border-border space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono text-[var(--accent)]">
          <Lock className="w-3.5 h-3.5 stroke-[1.5]" />
          <span>Why Post-Quantum Now?</span>
        </div>
        <h2 className="text-xl font-medium text-foreground">Protect against &ldquo;Harvest Now, Decrypt Later&rdquo;</h2>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl">
          Encrypted traffic captured today using classical RSA or elliptic-curve key exchange can be stored and decrypted once cryptographically relevant quantum computers arrive. QuantumShield-Core replaces those primitives with NIST-standardized lattice and hash-based algorithms.
        </p>
      </section>

      {/* Live Interactive Browser PQ-AEAD Lab */}
      <QuantumEncryptLab />

      {/* Copy-Ready AI Implementation Prompt */}
      <AiPromptCard />

      <section className="space-y-6">
        <h2 className="text-2xl font-medium text-foreground tracking-tight">Cryptographic Primitives</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((f) => (
            <div key={f.name} className="p-5 rounded-xl bg-card border border-border space-y-2">
              <div className="text-xs font-mono text-[var(--accent)]">{f.std}</div>
              <h3 className="text-base font-medium text-foreground">{f.name}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <h2 className="text-2xl font-medium text-foreground tracking-tight">Three Ways to Run It</h2>
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-medium text-foreground mb-2">1. Native VSS Code</h3>
            <CodeBlock code={vssExample} filename="quantum_demo.vss" language="vss" output="Hello Quantum World" showOutput />
          </div>
          <div>
            <h3 className="text-sm font-medium text-foreground mb-2">2. File Encryption CLI (QSHD v1)</h3>
            <CodeBlock code={cliExample} filename="terminal" language="bash" output="Encrypted hello.txt -> hello.qshd (1219 bytes)" showOutput />
          </div>
          <div>
            <h3 className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
              <Terminal className="w-4 h-4 stroke-[1.5] text-[var(--accent)]" />
              <span>3. Localhost HTTP/JSON Bridge</span>
            </h3>
            <CodeBlock code={httpExample} filename="curl" language="bash" output='{"status":"ok","kem":"ML-KEM-768 (FIPS 203)"}' showOutput />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-medium text-foreground tracking-tight">Benchmarks (Windows x64, gcc -O2)</h2>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-card text-muted-foreground border-b border-border">
              <tr>
                <th className="px-4 py-3 font-medium">Operation</th>
                <th className="px-4 py-3 font-medium text-right">Latency</th>
                <th className="px-4 py-3 font-medium text-right">Throughput</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-background">
              {BENCHMARKS.map((b) => (
                <tr key={b.op}>
                  <td className="px-4 py-3 text-foreground">{b.op}</td>
                  <td className="px-4 py-3 text-right text-muted-foreground tabular-nums">{b.lat}</td>
                  <td className="px-4 py-3 text-right text-emerald-500 tabular-nums">{b.tput}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="p-6 rounded-xl bg-card border border-[var(--accent)]/30 flex items-start gap-4">
        <ShieldAlert className="w-5 h-5 stroke-[1.5] text-[var(--accent)] shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h3 className="text-sm font-medium text-foreground">Security &amp; Certification Disclaimer</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            QuantumShield-Core passes <strong>300/300 official NIST ACVP KAT vectors</strong> (FIPS 203 ML-KEM &amp; FIPS 204 ML-DSA) and includes Linux/Windows CI with ASan+UBSan, but it is <strong>NOT FIPS certified</strong> and has <strong>NOT undergone a third-party cryptographic audit</strong>. Use at your own risk. Never expose the plain HTTP bridge to the public internet without TLS termination.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-medium text-foreground tracking-tight">FAQ</h2>
        <div className="divide-y divide-border border-t border-b border-border">
          {FAQS.map((item) => (
            <div key={item.q} className="py-5 space-y-1.5">
              <h3 className="text-sm font-medium text-foreground">{item.q}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
