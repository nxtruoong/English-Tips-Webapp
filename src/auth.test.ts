import { describe, expect, it } from 'vitest';
import {
  getCurrentUser,
  listAccounts,
  loginUser,
  logoutUser,
  registerUser,
  roleLabel,
  studyStorageKey,
  updateDisplayName,
} from './auth';

function memoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear: () => store.clear(),
    getItem: key => store.get(key) ?? null,
    key: index => [...store.keys()][index] ?? null,
    removeItem: key => {
      store.delete(key);
    },
    setItem: (key, value) => {
      store.set(key, String(value));
    },
  };
}

describe('learner authentication', () => {
  it('registers a learner account, hashes the password, and sets session', async () => {
    const storage = memoryStorage();
    const user = await registerUser(
      { username: 'MinhAnh_UIT', displayName: 'Minh Anh', password: 'secret123' },
      storage,
    );
    expect(user.username).toBe('minhanh_uit');
    expect(user.displayName).toBe('Minh Anh');
    expect(user.role).toBe('learner');
    expect(roleLabel(user.role)).toBe('Người học');
    expect(getCurrentUser(storage)).toEqual(user);
    expect(studyStorageKey(user)).toBe(`user:${user.id}`);
    expect(studyStorageKey(null)).toBe('data');
    // Raw password must never be saved in plaintext.
    expect(storage.getItem('engstudymate.accounts')).not.toContain('secret123');
  });

  it('rejects duplicate usernames, short passwords, and invalid usernames', async () => {
    const storage = memoryStorage();
    await expect(
      registerUser({ username: 'a', displayName: 'An', password: 'secret123' }, storage),
    ).rejects.toThrow(/3–40/);
    await expect(
      registerUser({ username: 'valid_user', displayName: 'An', password: '123' }, storage),
    ).rejects.toThrow(/6 ký tự/);
    await registerUser({ username: 'valid_user', displayName: 'An', password: 'secret123' }, storage);
    await expect(
      registerUser({ username: 'VALID_USER', displayName: 'An 2', password: 'secret123' }, storage),
    ).rejects.toThrow(/tồn tại/);
  });

  it('logs out, logs back in with right password, and rejects wrong password', async () => {
    const storage = memoryStorage();
    const user = await registerUser(
      { username: 'sv@uit.edu.vn', displayName: 'Hoàng Nam', password: 'password1' },
      storage,
    );
    logoutUser(storage);
    expect(getCurrentUser(storage)).toBeNull();
    await expect(loginUser({ username: 'sv@uit.edu.vn', password: 'wrong' }, storage)).rejects.toThrow(
      /chưa đúng/,
    );
    const loggedIn = await loginUser({ username: 'SV@UIT.EDU.VN', password: 'password1' }, storage);
    expect(loggedIn).toEqual(user);
    expect(listAccounts(storage)).toHaveLength(1);
  });

  it('updates display name while preserving role and username', async () => {
    const storage = memoryStorage();
    const user = await registerUser(
      { username: 'nguoihoc1', displayName: 'Tài Khoản Cũ', password: 'password1' },
      storage,
    );
    const next = updateDisplayName(user.id, 'Tên Mới', storage);
    expect(next.displayName).toBe('Tên Mới');
    expect(next.role).toBe('learner');
    expect(getCurrentUser(storage)?.displayName).toBe('Tên Mới');
  });
});
