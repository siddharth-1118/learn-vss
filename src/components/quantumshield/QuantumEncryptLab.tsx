"use client";

import React, { useState } from 'react';
import { Lock, ShieldAlert, ShieldCheck, Zap } from 'lucide-react';
import {
  bytesToHex,
  hexToBytes,
  pqaeadDecrypt,
  pqaeadEncrypt,
  sha3_256,
} from '@/lib/vss-pqc';

const utf8Enc = new TextEncoder();
const utf8Dec = new TextDecoder();

export function QuantumEncryptLab() {
  const [keyHex, setKeyHex] = useState(
    () => bytesToHex(new Uint8Array(32).map((_, i) => (i * 7 + 0x42) & 0xff))
  );
  const [plaintext, setPlaintext] = useState('Hello Quantum World from learn-vss.vercel.app!');
  const [aad, setAad] = useState('learn-vss-pqaead-v1');
  const [nonceHex, setNonceHex] = useState('');
  const [ctHex, setCtHex] = useState('');
  const [tagHex, setTagHex] = useState('');
  const [sha3Hex, setSha3Hex] = useState('');
  const [decrypted, setDecrypted] = useState('');
  const [error, setError] = useState('');

  const handleGenerateKey = () => {
    const k = new Uint8Array(32);
    crypto.getRandomValues(k);
    setKeyHex(bytesToHex(k));
    setError('');
  };

  const handleEncrypt = () => {
    try {
      setError('');
      setDecrypted('');
      const key = hexToBytes(keyHex);
      const nonce = new Uint8Array(24);
      crypto.getRandomValues(nonce);
      const pt = utf8Enc.encode(plaintext);
      const aadBytes = utf8Enc.encode(aad);
      const { ct, tag } = pqaeadEncrypt(key, nonce, pt, aadBytes);
      setNonceHex(bytesToHex(nonce));
      setCtHex(bytesToHex(ct));
      setTagHex(bytesToHex(tag));
      setSha3Hex(bytesToHex(sha3_256(pt)));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Encryption failed');
    }
  };

  const handleDecrypt = () => {
    try {
      setError('');
      const pt = pqaeadDecrypt(
        hexToBytes(keyHex),
        hexToBytes(nonceHex),
        hexToBytes(ctHex),
        utf8Enc.encode(aad),
        hexToBytes(tagHex)
      );
      setDecrypted(utf8Dec.decode(pt));
    } catch (e) {
      setDecrypted('');
      setError(e instanceof Error ? e.message : 'Decryption failed');
    }
  };

  const handleTamper = () => {
    if (!ctHex || ctHex.length < 2) return;
    const bytes = hexToBytes(ctHex);
    bytes[0] ^= 0x01;
    setCtHex(bytesToHex(bytes));
    setDecrypted('');
    setError('');
  };

  return (
    <section className="rounded-xl bg-card border border-border overflow-hidden">
      <div className="px-6 py-4 border-b border-border flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
          <Lock className="w-4 h-4 stroke-[1.5] text-[var(--accent)]" />
          <span>Live VSS PQ-AEAD Encryption Lab</span>
        </div>
        <span className="text-[11px] font-mono text-muted-foreground">
          SHAKE256-CTR + HMAC-SHA3-256 · Runs 100% locally in your browser
        </span>
      </div>

      <div className="p-6 space-y-5">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-mono text-muted-foreground">
              256-bit Symmetric Key (64 hex chars)
            </label>
            <button
              type="button"
              onClick={handleGenerateKey}
              className="text-xs font-mono text-[var(--accent)] hover:underline inline-flex items-center gap-1"
            >
              <Zap className="w-3 h-3 stroke-[1.5]" />
              <span>Generate CSPRNG Key</span>
            </button>
          </div>
          <input
            type="text"
            value={keyHex}
            onChange={(e) => setKeyHex(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-background border border-border font-mono text-xs text-foreground"
            spellCheck={false}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 space-y-1.5">
            <label className="text-xs font-mono text-muted-foreground">Plaintext</label>
            <input
              type="text"
              value={plaintext}
              onChange={(e) => setPlaintext(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-background border border-border text-sm text-foreground"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-muted-foreground">Associated Data (AAD)</label>
            <input
              type="text"
              value={aad}
              onChange={(e) => setAad(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-background border border-border font-mono text-xs text-foreground"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleEncrypt}
            className="h-9 px-4 rounded-lg bg-foreground text-background hover:opacity-90 text-xs font-medium transition-opacity"
          >
            Encrypt (PQ-AEAD)
          </button>
          <button
            type="button"
            onClick={handleDecrypt}
            disabled={!ctHex || !tagHex || !nonceHex}
            className="h-9 px-4 rounded-lg bg-muted border border-border text-foreground hover:opacity-90 disabled:opacity-40 text-xs font-medium transition-opacity"
          >
            Decrypt &amp; Verify Tag
          </button>
          <button
            type="button"
            onClick={handleTamper}
            disabled={!ctHex}
            className="h-9 px-4 rounded-lg bg-background border border-border text-[var(--accent)] hover:bg-muted disabled:opacity-40 text-xs font-medium transition-colors"
          >
            Flip 1 Bit (Tamper Test)
          </button>
        </div>

        {(nonceHex || ctHex || tagHex) && (
          <div className="grid grid-cols-1 gap-3 pt-2 font-mono text-[11px]">
            <div className="p-3 rounded-lg bg-background border border-border break-all">
              <div className="text-muted-foreground mb-1">Nonce (24 bytes):</div>
              <div className="text-foreground">{nonceHex}</div>
            </div>
            <div className="p-3 rounded-lg bg-background border border-border break-all">
              <div className="text-muted-foreground mb-1">Ciphertext:</div>
              <div className="text-[var(--accent)]">{ctHex || '(empty)'}</div>
            </div>
            <div className="p-3 rounded-lg bg-background border border-border break-all">
              <div className="text-muted-foreground mb-1">HMAC-SHA3-256 Tag (32 bytes):</div>
              <div className="text-foreground">{tagHex}</div>
            </div>
            {sha3Hex && (
              <div className="p-3 rounded-lg bg-background border border-border break-all">
                <div className="text-muted-foreground mb-1">Plaintext SHA3-256 Digest:</div>
                <div className="text-muted-foreground">{sha3Hex}</div>
              </div>
            )}
          </div>
        )}

        {decrypted && (
          <div className="p-3.5 rounded-lg bg-background border border-emerald-500/40 flex items-start gap-2.5 text-xs">
            <ShieldCheck className="w-4 h-4 stroke-[1.5] text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <div className="font-medium text-emerald-500">Tag verified (constant-time) — Decrypted plaintext:</div>
              <div className="font-mono text-foreground mt-0.5">{decrypted}</div>
            </div>
          </div>
        )}

        {error && (
          <div className="p-3.5 rounded-lg bg-background border border-red-500/40 flex items-start gap-2.5 text-xs">
            <ShieldAlert className="w-4 h-4 stroke-[1.5] text-red-500 shrink-0 mt-0.5" />
            <div className="text-red-400 font-mono">{error}</div>
          </div>
        )}

        <p className="text-[11px] text-muted-foreground leading-relaxed pt-1 border-t border-border">
          <strong>Honest scope note:</strong> This live browser demo runs the exact same <code className="font-mono text-foreground">SHAKE256-CTR + HMAC-SHA3-256</code> PQ-AEAD algorithm as <code className="font-mono text-foreground">QuantumShield-Core</code>. HTTPS transport security for <code className="font-mono text-foreground">learn-vss.vercel.app</code> is terminated by Vercel&apos;s edge TLS (with HSTS headers enabled in <code className="font-mono text-foreground">next.config.ts</code>). Full <code className="font-mono text-foreground">ML-KEM-768</code>, <code className="font-mono text-foreground">ML-DSA-65</code>, and <code className="font-mono text-foreground">SLH-DSA</code> run in the native C99 library or VSS runtime.
        </p>
      </div>
    </section>
  );
}
