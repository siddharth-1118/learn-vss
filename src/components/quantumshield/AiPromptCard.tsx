"use client";

import React, { useState } from 'react';
import { Check, Copy, Sparkles } from 'lucide-react';

const PROMPTS = [
  {
    id: 'full',
    label: 'Full Integration',
    title: 'Implement QuantumShield-Core PQC in any project',
    prompt: `You are a Post-Quantum Cryptography Engineer. Implement quantum-resistant encryption in my project using QuantumShield-Core (Apache-2.0, zero RSA/ECC core, repo: https://github.com/siddharth-1118/QuantumShield-Core, docs: https://learn-vss.vercel.app/quantumshield).

Requirements:
1. Key Exchange (FIPS 203): Use ML-KEM-768 (vss_mlkem768_keygen / encaps / decaps). Keep pure ML-KEM-768 as default; optionally offer X25519 + ML-KEM-768 hybrid (vss_hybrid_kem64_*) for transition defense-in-depth.
2. Key Derivation (RFC 5869): Derive separate session keys with vss_hkdf_sha3_256() using distinct domain info strings ("enc", "mac", "handshake").
3. Encryption (QSHD v1 AEAD): Encrypt data with vss_pqaead_encrypt() or chunked vss_pqaead_stream_encrypt() (SHAKE256-CTR + HMAC-SHA3-256). Track nonces to prevent nonce reuse.
4. Signatures (FIPS 204): Use ML-DSA-65 (vss_mldsa65_keygen / sign / verify) for authentication and integrity. Use SLH-DSA (FIPS 205) if stateless hash-based signatures are required.
5. Passwords (RFC 9106): Hash user passwords with vss_argon2id_hash_password() and verify in constant time with vss_argon2id_verify_password().
6. Security hygiene:
   - Always call vss_secure_wipe() on secret keys, shared secrets, and temporary buffers after use.
   - Validate all hex input length/characters with vss_hex_decode().
   - Never hardcode or log private keys, API keys, or nonces.
   - Never claim FIPS certification — note clearly that the library is ACVP KAT tested (300/300) and not third-party audited.
7. Verification: Write and run unit tests (roundtrip + tampered ciphertext + tampered signature + wrong AAD + malformed hex) and show the pass/fail output.`,
  },
  {
    id: 'vss',
    label: 'VSS Code',
    title: 'Add QuantumShield PQC to a VSS program',
    prompt: `Write a VSS (Very Simple Syntax) program using QuantumShield-Core's built-in post-quantum cryptography module (\`pqc\` and \`crypto\`).

Include:
1. \`grab pqc\` and \`grab crypto\`
2. ML-KEM-768 keygen (\`pqc.kem_keygen()\`), encapsulation (\`pqc.kem_encaps(pk)\`), and decapsulation (\`pqc.kem_decaps(ct, sk)\`).
3. Verify both shared secrets match.
4. Encrypt a message with \`pqc.encrypt(ss, plaintext, aad)\` and decrypt it with \`pqc.decrypt(ss, nonce, ciphertext, tag, aad)\`.
5. Sign and verify the message using \`pqc.sign_keygen()\`, \`pqc.sign()\`, and \`pqc.verify()\`.
6. Add a negative test proving wrong AAD or tampered message is rejected inside \`attempt ... rescue ... finish\`.

Reference: https://learn-vss.vercel.app/docs/quantumshield`,
  },
  {
    id: 'bridge',
    label: 'CLI / HTTP Bridge',
    title: 'Connect Python, Node.js, Go, or Rust via HTTP/CLI',
    prompt: `Integrate QuantumShield-Core post-quantum cryptography into my backend using either:
- Option A (CLI): \`tools/qshield.py\` (\`keygen\`, \`encrypt\`, \`decrypt\`, \`sign\`, \`verify\`, \`fingerprint\`) with QSHD v1 file envelopes.
- Option B (Localhost HTTP/JSON Sidecar): \`vss run bridge/pqc_service.vss 100 <API_KEY>\` on http://127.0.0.1:18443.
  Endpoints: GET /health, POST /kem/keygen, /kem/encaps, /kem/decaps, /sign/keygen, /sign, /verify, /encrypt, /decrypt.

Security requirements:
- Keep the bridge bound to 127.0.0.1 behind a TLS reverse proxy (never expose plain HTTP + X-API-Key to the internet).
- Validate all hex fields and handle 400/401/404/413 JSON errors cleanly.
- Store key files with 0600 permissions outside Git.

Repo: https://github.com/siddharth-1118/QuantumShield-Core`,
  },
] as const;

export function AiPromptCard() {
  const [selectedId, setSelectedId] = useState<'full' | 'vss' | 'bridge'>('full');
  const [copied, setCopied] = useState(false);

  const active = PROMPTS.find((p) => p.id === selectedId) ?? PROMPTS[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(active.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  return (
    <section id="ai-prompt" className="rounded-xl bg-card border border-border overflow-hidden">
      <div className="px-6 py-4 border-b border-border flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
          <Sparkles className="w-4 h-4 stroke-[1.5] text-[var(--accent)]" />
          <span>Use With AI — Copy-Ready Prompt</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md bg-foreground text-background hover:opacity-90 text-xs font-medium transition-opacity"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Prompt copied!' : 'Copy prompt'}</span>
        </button>
      </div>

      <div className="p-6 space-y-4">
        <p className="text-xs text-muted-foreground leading-relaxed">
          Paste this prompt into ChatGPT, Claude, Gemini, Cursor, or any AI coding agent to implement QuantumShield-Core post-quantum cryptography in your project with the right standards and security checks.
        </p>

        <div className="flex flex-wrap gap-2">
          {PROMPTS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setSelectedId(p.id);
                setCopied(false);
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors ${
                selectedId === p.id
                  ? 'bg-muted text-[var(--accent)] border border-border'
                  : 'bg-background text-muted-foreground border border-border hover:text-foreground'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="rounded-lg bg-background border border-border p-4 overflow-x-auto">
          <div className="text-[11px] font-mono text-muted-foreground mb-2">{active.title}</div>
          <pre className="text-xs font-mono text-foreground whitespace-pre-wrap leading-relaxed select-all">
            {active.prompt}
          </pre>
        </div>
      </div>
    </section>
  );
}
