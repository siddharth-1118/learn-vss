// Pure TypeScript FIPS 202 (Keccak-f[1600], SHA3-256, SHAKE256, HMAC-SHA3-256)
// and VSS PQ-AEAD (SHAKE256-CTR + HMAC-SHA3-256), byte-for-byte compatible with
// QuantumShield-Core c_core/src/pqc.c.

const MASK64 = BigInt("0xffffffffffffffff");

const KECCAK_RC: bigint[] = [
  "0x0000000000000001", "0x0000000000008082", "0x800000000000808a",
  "0x8000000080008000", "0x000000000000808b", "0x0000000080000001",
  "0x8000000080008081", "0x8000000000008009", "0x000000000000008a",
  "0x0000000000000088", "0x0000000080008009", "0x000000008000000a",
  "0x000000008000808b", "0x800000000000008b", "0x8000000000008089",
  "0x8000000000008003", "0x8000000000008002", "0x8000000000000080",
  "0x000000000000800a", "0x800000008000000a", "0x8000000080008081",
  "0x8000000000008080", "0x0000000080000001", "0x8000000080008008",
].map((h) => BigInt(h));

const KECCAK_ROT = [
  1, 3, 6, 10, 15, 21, 28, 36, 45, 55, 2, 14,
  27, 41, 56, 8, 25, 43, 62, 18, 39, 61, 20, 44,
];

const KECCAK_PILN = [
  10, 7, 11, 17, 18, 3, 5, 16, 8, 21, 24, 4,
  15, 23, 19, 13, 12, 2, 20, 14, 22, 9, 6, 1,
];

const ZERO64 = BigInt(0);
const BITS64 = BigInt(64);
const BYTE_MASK = BigInt(0xff);

function rol64(x: bigint, n: number): bigint {
  const bn = BigInt(n);
  return ((x << bn) | (x >> (BITS64 - bn))) & MASK64;
}

function keccakF1600(st: bigint[]): void {
  const bc = new Array<bigint>(5);
  for (let r = 0; r < 24; r++) {
    for (let i = 0; i < 5; i++) {
      bc[i] = st[i] ^ st[i + 5] ^ st[i + 10] ^ st[i + 15] ^ st[i + 20];
    }
    for (let i = 0; i < 5; i++) {
      const t = bc[(i + 4) % 5] ^ rol64(bc[(i + 1) % 5], 1);
      for (let j = 0; j < 25; j += 5) st[j + i] ^= t;
    }
    let t = st[1];
    for (let i = 0; i < 24; i++) {
      const j = KECCAK_PILN[i];
      bc[0] = st[j];
      st[j] = rol64(t, KECCAK_ROT[i]);
      t = bc[0];
    }
    for (let j = 0; j < 25; j += 5) {
      for (let i = 0; i < 5; i++) bc[i] = st[j + i];
      for (let i = 0; i < 5; i++) {
        st[j + i] ^= (~bc[(i + 1) % 5] & MASK64) & bc[(i + 2) % 5];
      }
    }
    st[0] ^= KECCAK_RC[r];
  }
}

function load64LE(buf: Uint8Array, off: number): bigint {
  let v = ZERO64;
  for (let i = 0; i < 8; i++) {
    v |= BigInt(buf[off + i]) << BigInt(8 * i);
  }
  return v;
}

function store64LE(buf: Uint8Array, off: number, v: bigint): void {
  for (let i = 0; i < 8; i++) {
    buf[off + i] = Number((v >> BigInt(8 * i)) & BYTE_MASK);
  }
}

function keccakAbsorbSqueeze(
  input: Uint8Array,
  outLen: number,
  rate: number,
  domain: number
): Uint8Array {
  const st = new Array<bigint>(25).fill(ZERO64);
  const block = new Uint8Array(200);
  let offset = 0;
  let remaining = input.length;

  while (remaining >= rate) {
    for (let i = 0; i < rate / 8; i++) {
      st[i] ^= load64LE(input, offset + i * 8);
    }
    keccakF1600(st);
    offset += rate;
    remaining -= rate;
  }

  block.fill(0, 0, rate);
  if (remaining > 0) block.set(input.subarray(offset, offset + remaining), 0);
  block[remaining] ^= domain;
  block[rate - 1] ^= 0x80;
  for (let i = 0; i < rate / 8; i++) {
    st[i] ^= load64LE(block, i * 8);
  }
  keccakF1600(st);

  const out = new Uint8Array(outLen);
  let outOff = 0;
  let outRem = outLen;
  while (outRem > 0) {
    const take = Math.min(outRem, rate);
    for (let i = 0; i < rate / 8; i++) {
      store64LE(block, i * 8, st[i]);
    }
    out.set(block.subarray(0, take), outOff);
    outOff += take;
    outRem -= take;
    if (outRem > 0) keccakF1600(st);
  }
  return out;
}

export function sha3_256(input: Uint8Array): Uint8Array {
  return keccakAbsorbSqueeze(input, 32, 136, 0x06);
}

export function shake256(input: Uint8Array, outLen: number): Uint8Array {
  return keccakAbsorbSqueeze(input, outLen, 136, 0x1f);
}

export function hmacSha3_256(key: Uint8Array, msg: Uint8Array): Uint8Array {
  const kPad = new Uint8Array(136);
  if (key.length > 136) {
    kPad.set(sha3_256(key), 0);
  } else {
    kPad.set(key, 0);
  }

  const inner = new Uint8Array(136 + msg.length);
  for (let i = 0; i < 136; i++) inner[i] = kPad[i] ^ 0x36;
  inner.set(msg, 136);
  const innerHash = sha3_256(inner);

  const outer = new Uint8Array(136 + 32);
  for (let i = 0; i < 136; i++) outer[i] = kPad[i] ^ 0x5c;
  outer.set(innerHash, 136);
  return sha3_256(outer);
}

export function ctEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

export function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export function hexToBytes(hex: string): Uint8Array {
  const clean = hex.trim();
  if (clean.length % 2 !== 0 || !/^[0-9a-fA-F]*$/.test(clean)) {
    throw new Error('Invalid hex string');
  }
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

const enc = new TextEncoder();

function deriveMacKey(key: Uint8Array): Uint8Array {
  const buf = new Uint8Array(14 + 32);
  buf.set(enc.encode('VSS-PQAEAD-MAC'), 0);
  buf.set(key, 14);
  return sha3_256(buf);
}

function keystream(key: Uint8Array, nonce: Uint8Array, len: number): Uint8Array {
  const buf = new Uint8Array(14 + 32 + 24);
  buf.set(enc.encode('VSS-PQAEAD-ENC'), 0);
  buf.set(key, 14);
  buf.set(nonce, 46);
  return shake256(buf, len);
}

function computeTag(
  macKey: Uint8Array,
  nonce: Uint8Array,
  aad: Uint8Array,
  ct: Uint8Array
): Uint8Array {
  const buf = new Uint8Array(24 + 8 + aad.length + 8 + ct.length);
  let off = 0;
  buf.set(nonce, off);
  off += 24;
  store64LE(buf, off, BigInt(aad.length));
  off += 8;
  if (aad.length > 0) {
    buf.set(aad, off);
    off += aad.length;
  }
  store64LE(buf, off, BigInt(ct.length));
  off += 8;
  if (ct.length > 0) {
    buf.set(ct, off);
  }
  return hmacSha3_256(macKey, buf);
}

export function pqaeadEncrypt(
  key: Uint8Array,
  nonce: Uint8Array,
  pt: Uint8Array,
  aad: Uint8Array
): { ct: Uint8Array; tag: Uint8Array } {
  if (key.length !== 32) throw new Error('Key must be 32 bytes (64 hex chars)');
  if (nonce.length !== 24) throw new Error('Nonce must be 24 bytes (48 hex chars)');
  const ct = new Uint8Array(pt.length);
  if (pt.length > 0) {
    const ks = keystream(key, nonce, pt.length);
    for (let i = 0; i < pt.length; i++) ct[i] = pt[i] ^ ks[i];
  }
  const macKey = deriveMacKey(key);
  const tag = computeTag(macKey, nonce, aad, ct);
  return { ct, tag };
}

export function pqaeadDecrypt(
  key: Uint8Array,
  nonce: Uint8Array,
  ct: Uint8Array,
  aad: Uint8Array,
  tag: Uint8Array
): Uint8Array {
  if (key.length !== 32) throw new Error('Key must be 32 bytes (64 hex chars)');
  if (nonce.length !== 24) throw new Error('Nonce must be 24 bytes (48 hex chars)');
  if (tag.length !== 32) throw new Error('Tag must be 32 bytes (64 hex chars)');
  const macKey = deriveMacKey(key);
  const expected = computeTag(macKey, nonce, aad, ct);
  if (!ctEqual(expected, tag)) {
    throw new Error('Authentication failed: invalid tag, ciphertext, nonce, or AAD');
  }
  const pt = new Uint8Array(ct.length);
  if (ct.length > 0) {
    const ks = keystream(key, nonce, ct.length);
    for (let i = 0; i < ct.length; i++) pt[i] = ct[i] ^ ks[i];
  }
  return pt;
}
