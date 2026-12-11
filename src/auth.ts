// Local-first learner accounts stored in the browser.
// EngStudyMate currently supports a single role: learner ("Người học").

export type UserRole = 'learner';

export const USER_ROLE: UserRole = 'learner';
export const ROLE_LABELS: Record<UserRole, string> = {
  learner: 'Người học',
};

export interface AccountRecord {
  id: string;
  username: string;
  displayName: string;
  role: UserRole;
  salt: string;
  passwordHash: string;
  createdAt: string;
}

export interface SessionUser {
  id: string;
  username: string;
  displayName: string;
  role: UserRole;
  createdAt: string;
}

export const ACCOUNTS_KEY = 'engstudymate.accounts';
export const SESSION_KEY = 'engstudymate.session';

const USERNAME_RE = /^[a-z0-9._@-]{3,40}$/;

export function normalizeUsername(raw: string): string {
  return raw.trim().toLowerCase();
}

export function roleLabel(role: UserRole = USER_ROLE): string {
  return ROLE_LABELS[role];
}

export function studyStorageKey(user: SessionUser | null): string {
  return user ? `user:${user.id}` : 'data';
}

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
}

function randomSalt(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return toHex(bytes);
}

// Pure-JS SHA-256 fallback for environments where crypto.subtle is unavailable (e.g. non-HTTPS HTTP origins).
function sha256Fallback(message: string): string {
  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ];
  const bytes = new TextEncoder().encode(message);
  const bitLen = bytes.length * 8;
  const withOne = bytes.length + 1;
  const padLen = withOne % 64 <= 56 ? 56 - (withOne % 64) : 120 - (withOne % 64);
  const padded = new Uint8Array(withOne + padLen + 8);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(padded.length - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(padded.length - 4, bitLen >>> 0, false);

  let h0 = 0x6a09e667;
  let h1 = 0xbb67ae85;
  let h2 = 0x3c6ef372;
  let h3 = 0xa54ff53a;
  let h4 = 0x510e527f;
  let h5 = 0x9b05688c;
  let h6 = 0x1f83d9ab;
  let h7 = 0x5be0cd19;
  const w = new Uint32Array(64);
  const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n));

  for (let offset = 0; offset < padded.length; offset += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(offset + i * 4, false);
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let a = h0;
    let b = h1;
    let c = h2;
    let d = h3;
    let e = h4;
    let f = h5;
    let g = h6;
    let h = h7;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;
      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }
    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
    h5 = (h5 + f) >>> 0;
    h6 = (h6 + g) >>> 0;
    h7 = (h7 + h) >>> 0;
  }
  return [h0, h1, h2, h3, h4, h5, h6, h7].map(n => n.toString(16).padStart(8, '0')).join('');
}

export async function hashPassword(password: string, salt: string): Promise<string> {
  const input = `${salt}:${password}`;
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const encoded = new TextEncoder().encode(input);
    const digest = await crypto.subtle.digest('SHA-256', encoded);
    return toHex(new Uint8Array(digest));
  }
  return sha256Fallback(input);
}

function toSession(record: AccountRecord): SessionUser {
  return {
    id: record.id,
    username: record.username,
    displayName: record.displayName,
    role: USER_ROLE,
    createdAt: record.createdAt,
  };
}

function isAccountRecord(value: unknown): value is AccountRecord {
  if (!value || typeof value !== 'object') return false;
  const r = value as Record<string, unknown>;
  return (
    typeof r.id === 'string' &&
    Boolean(r.id) &&
    typeof r.username === 'string' &&
    Boolean(r.username) &&
    typeof r.displayName === 'string' &&
    Boolean(r.displayName) &&
    r.role === USER_ROLE &&
    typeof r.salt === 'string' &&
    typeof r.passwordHash === 'string' &&
    typeof r.createdAt === 'string'
  );
}

function readAccounts(storage: Storage = localStorage): AccountRecord[] {
  try {
    const parsed: unknown = JSON.parse(storage.getItem(ACCOUNTS_KEY) || '[]');
    return Array.isArray(parsed) ? parsed.filter(isAccountRecord) : [];
  } catch {
    return [];
  }
}

function writeAccounts(accounts: AccountRecord[], storage: Storage = localStorage): void {
  storage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

export function listAccounts(storage: Storage = localStorage): SessionUser[] {
  return readAccounts(storage).map(toSession);
}

export function getCurrentUser(storage: Storage = localStorage): SessionUser | null {
  try {
    const id = storage.getItem(SESSION_KEY);
    if (!id) return null;
    const found = readAccounts(storage).find(acc => acc.id === id);
    return found ? toSession(found) : null;
  } catch {
    return null;
  }
}

export function logoutUser(storage: Storage = localStorage): void {
  try {
    storage.removeItem(SESSION_KEY);
  } catch {
    // Ignore blocked storage.
  }
}

export async function registerUser(
  input: { username: string; displayName: string; password: string },
  storage: Storage = localStorage,
): Promise<SessionUser> {
  const username = normalizeUsername(input.username);
  const displayName = input.displayName.trim().replace(/\s+/g, ' ');
  const password = input.password;

  if (!USERNAME_RE.test(username)) {
    throw new Error('Tên đăng nhập gồm 3–40 ký tự (chữ không dấu, số, ., _, @ hoặc -).');
  }
  if (displayName.length < 2 || displayName.length > 32) {
    throw new Error('Tên hiển thị cần từ 2 đến 32 ký tự.');
  }
  if (password.length < 6) {
    throw new Error('Mật khẩu cần ít nhất 6 ký tự.');
  }

  const accounts = readAccounts(storage);
  if (accounts.some(acc => acc.username === username)) {
    throw new Error('Tên đăng nhập này đã tồn tại trên thiết bị.');
  }

  const salt = randomSalt();
  const passwordHash = await hashPassword(password, salt);
  const record: AccountRecord = {
    id: crypto.randomUUID(),
    username,
    displayName,
    role: USER_ROLE,
    salt,
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  writeAccounts([...accounts, record], storage);
  storage.setItem(SESSION_KEY, record.id);
  return toSession(record);
}

export async function loginUser(
  input: { username: string; password: string },
  storage: Storage = localStorage,
): Promise<SessionUser> {
  const username = normalizeUsername(input.username);
  if (!username || !input.password) {
    throw new Error('Nhập tên đăng nhập và mật khẩu.');
  }
  const accounts = readAccounts(storage);
  const found = accounts.find(acc => acc.username === username);
  if (!found) {
    throw new Error('Không tìm thấy tài khoản trên thiết bị này.');
  }
  const hash = await hashPassword(input.password, found.salt);
  if (hash !== found.passwordHash) {
    throw new Error('Mật khẩu chưa đúng.');
  }
  storage.setItem(SESSION_KEY, found.id);
  return toSession(found);
}

export function updateDisplayName(
  userId: string,
  rawName: string,
  storage: Storage = localStorage,
): SessionUser {
  const displayName = rawName.trim().replace(/\s+/g, ' ');
  if (displayName.length < 2 || displayName.length > 32) {
    throw new Error('Tên hiển thị cần từ 2 đến 32 ký tự.');
  }
  const accounts = readAccounts(storage);
  const target = accounts.find(acc => acc.id === userId);
  if (!target) throw new Error('Không tìm thấy tài khoản.');
  const updated = accounts.map(acc => (acc.id === userId ? { ...acc, displayName } : acc));
  writeAccounts(updated, storage);
  return toSession({ ...target, displayName });
}
