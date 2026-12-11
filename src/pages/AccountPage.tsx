import { useState, type FormEvent } from 'react';
import { ArrowRight, LogIn, LogOut, ShieldCheck, UserCheck, UserPlus, Users } from 'lucide-react';
import {
  listAccounts,
  loginUser,
  logoutUser,
  registerUser,
  roleLabel,
  studyStorageKey,
  updateDisplayName,
  USER_ROLE,
  type SessionUser,
} from '../auth';
import type { StudyData } from '../domain';
import { readData, writeData } from '../storage';
import { currentStreak, dayKey } from '../streak';
import { formatDate, PageTitle } from '../ui';

export function AccountPage({
  user,
  data,
  today,
  onAuthChange,
  go,
}: {
  user: SessionUser | null;
  data: StudyData;
  today: Date;
  onAuthChange: (next: SessionUser | null) => void;
  go: (destination: string) => void;
}) {
  const existingAccounts = listAccounts();
  const [mode, setMode] = useState<'login' | 'register'>(existingAccounts.length ? 'login' : 'register');
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [password, setPassword] = useState('');
  const [carryGuest, setCarryGuest] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [editingName, setEditingName] = useState(user?.displayName || '');

  const guestHasData =
    !user &&
    (data.attempts.length > 0 ||
      Object.keys(data.lessons).length > 0 ||
      data.cards.length > 0 ||
      Boolean(data.level));

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError('');
    setNotice('');
    try {
      if (mode === 'register') {
        const created = await registerUser({ username, displayName, password });
        if (carryGuest && guestHasData) {
          try {
            const guestSnapshot = await readData('data');
            await writeData(guestSnapshot, studyStorageKey(created));
          } catch {
            // Even if IndexedDB copy fails, account creation still succeeds.
          }
        }
        try {
          localStorage.setItem('hien.community.nickname', created.displayName);
        } catch {
          // Ignore storage errors.
        }
        onAuthChange(created);
        setEditingName(created.displayName);
        setPassword('');
        setNotice(`Đã tạo tài khoản ${created.displayName} (vai trò ${roleLabel(created.role)}).`);
      } else {
        const logged = await loginUser({ username, password });
        try {
          localStorage.setItem('hien.community.nickname', logged.displayName);
        } catch {
          // Ignore storage errors.
        }
        onAuthChange(logged);
        setEditingName(logged.displayName);
        setPassword('');
        setNotice(`Đã đăng nhập tài khoản ${logged.displayName}.`);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Chưa thực hiện được. Thử lại nhé.');
    } finally {
      setBusy(false);
    }
  }

  function handleLogout() {
    logoutUser();
    onAuthChange(null);
    setError('');
    setNotice('Đã đăng xuất. Bạn đang học ở chế độ Khách; tiến độ tài khoản vẫn được giữ trên máy.');
  }

  function handleSaveName(event: FormEvent) {
    event.preventDefault();
    if (!user) return;
    setError('');
    setNotice('');
    try {
      const updated = updateDisplayName(user.id, editingName);
      try {
        localStorage.setItem('hien.community.nickname', updated.displayName);
      } catch {
        // Ignore storage errors.
      }
      onAuthChange(updated);
      setNotice('Đã cập nhật tên hiển thị.');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Không cập nhật được tên.');
    }
  }

  if (user) {
    const doneSteps = Object.values(data.lessons).reduce((sum, l) => sum + l.completed.length, 0);
    const streak = currentStreak(data.studyDays, dayKey(today));
    return (
      <section className="account-page">
        <PageTitle
          title="Tài khoản người học"
          description="Quản lý hồ sơ học tập lưu riêng trên trình duyệt của thiết bị này."
        />
        {notice && (
          <p className="notice" role="status">
            {notice}
          </p>
        )}
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}

        <div className="account-grid">
          <section className="panel account-card" aria-labelledby="profile-heading">
            <div className="account-head">
              <div className="account-avatar" aria-hidden="true">
                <UserCheck size={24} strokeWidth={1.6} />
              </div>
              <div>
                <h2 id="profile-heading">{user.displayName}</h2>
                <p className="account-handle">@{user.username}</p>
              </div>
              <span className="role-badge">
                <ShieldCheck size={14} aria-hidden="true" />
                Vai trò: {roleLabel(user.role)}
              </span>
            </div>

            <dl className="account-stats">
              <div>
                <dt>Bước bài học</dt>
                <dd>{doneSteps}</dd>
              </div>
              <div>
                <dt>Lượt luyện</dt>
                <dd>{data.attempts.length}</dd>
              </div>
              <div>
                <dt>Thẻ từ vựng</dt>
                <dd>{data.cards.length}</dd>
              </div>
              <div>
                <dt>Chuỗi ngày</dt>
                <dd>{streak} ngày</dd>
              </div>
            </dl>

            <p className="small">
              Tạo ngày {formatDate(user.createdAt)}. Tiến độ của tài khoản này được lưu tách biệt trên trình
              duyệt, không trộn với chế độ Khách hoặc tài khoản khác.
            </p>

            <form className="account-rename" onSubmit={handleSaveName}>
              <label htmlFor="account-display-edit">Tên hiển thị (dùng chung trong Cộng đồng)</label>
              <div className="account-rename-row">
                <input
                  id="account-display-edit"
                  value={editingName}
                  onChange={e => setEditingName(e.target.value)}
                  minLength={2}
                  maxLength={32}
                  required
                />
                <button type="submit">Lưu tên</button>
              </div>
            </form>

            <div className="actions">
              <button className="primary" onClick={() => go('today')}>
                Về Tổng quan <ArrowRight size={17} />
              </button>
              <button onClick={() => go('data')}>Sao lưu dữ liệu</button>
              <button onClick={handleLogout}>
                <LogOut size={17} /> Đăng xuất
              </button>
            </div>
          </section>

          <aside className="panel account-info" aria-labelledby="role-info-heading">
            <h2 id="role-info-heading">Quyền của vai trò {roleLabel(USER_ROLE)}</h2>
            <ul>
              <li>Truy cập tự do toàn bộ 17 dạng bài 4 kỹ năng và Góc khởi động cho người mất gốc.</li>
              <li>Lưu tiến độ học, bài làm, bản ghi âm Nói, bản nháp Viết và bộ thẻ từ vựng riêng.</li>
              <li>Tự động điền tên hiển thị khi đặt câu hỏi hoặc tìm bạn học tại Cộng đồng.</li>
              <li>Xuất và nhập tệp sao lưu cá nhân bất kỳ lúc nào mà không tạo áp lực hay khóa nội dung.</li>
            </ul>
            <p className="small">
              EngStudyMate dùng 1 vai trò duy nhất là <strong>{roleLabel(USER_ROLE)}</strong> để tập trung vào
              trải nghiệm tự học nhẹ nhàng.
            </p>
          </aside>
        </div>
      </section>
    );
  }

  return (
    <section className="account-page">
      <PageTitle
        title="Đăng nhập tài khoản"
        description="Không bắt buộc đăng nhập để học. Tạo tài khoản Người học giúp tách tiến độ riêng trên thiết bị và tự điền tên trong Cộng đồng."
      />
      {notice && (
        <p className="notice" role="status">
          {notice}
        </p>
      )}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <div className="account-grid">
        <section className="panel account-form-panel" aria-labelledby="auth-form-heading">
          <div className="segmented account-tabs" role="tablist" aria-label="Chọn thao tác tài khoản">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              className={mode === 'login' ? 'selected' : ''}
              onClick={() => {
                setMode('login');
                setError('');
              }}
            >
              <LogIn size={16} aria-hidden="true" />
              Đăng nhập
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'register'}
              className={mode === 'register' ? 'selected' : ''}
              onClick={() => {
                setMode('register');
                setError('');
              }}
            >
              <UserPlus size={16} aria-hidden="true" />
              Tạo tài khoản
            </button>
          </div>

          <h2 id="auth-form-heading" className="visually-hidden">
            {mode === 'login' ? 'Đăng nhập' : 'Tạo tài khoản Người học'}
          </h2>

          <form className="account-form" onSubmit={handleSubmit}>
            <label htmlFor="auth-username">Tên đăng nhập hoặc email</label>
            <input
              id="auth-username"
              type="text"
              autoComplete="username"
              placeholder="Ví dụ: minhanh hoặc 2452xxxx@gm.uit.edu.vn"
              value={username}
              onChange={e => setUsername(e.target.value)}
              required
            />

            {mode === 'register' && (
              <>
                <label htmlFor="auth-display">Tên hiển thị</label>
                <input
                  id="auth-display"
                  type="text"
                  autoComplete="name"
                  placeholder="Ví dụ: Minh Anh"
                  value={displayName}
                  onChange={e => setDisplayName(e.target.value)}
                  minLength={2}
                  maxLength={32}
                  required
                />
              </>
            )}

            <label htmlFor="auth-password">Mật khẩu</label>
            <input
              id="auth-password"
              type="password"
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              placeholder="Ít nhất 6 ký tự"
              value={password}
              onChange={e => setPassword(e.target.value)}
              minLength={6}
              required
            />

            <div className="account-role-row">
              <span>Vai trò tài khoản</span>
              <span className="role-badge">
                <ShieldCheck size={14} aria-hidden="true" />
                {roleLabel(USER_ROLE)}
              </span>
            </div>

            {mode === 'register' && guestHasData && (
              <label className="account-check">
                <input type="checkbox" checked={carryGuest} onChange={e => setCarryGuest(e.target.checked)} />
                <span>Chuyển tiến độ đang học ở chế độ Khách sang tài khoản mới này</span>
              </label>
            )}

            <div className="actions">
              <button className="primary" type="submit" disabled={busy}>
                {mode === 'login' ? <LogIn size={17} /> : <UserPlus size={17} />}
                {busy ? 'Đang xử lý…' : mode === 'login' ? 'Đăng nhập' : 'Tạo tài khoản Người học'}
              </button>
              <button type="button" onClick={() => go('today')}>
                Học tiếp không cần đăng nhập
              </button>
            </div>
          </form>
        </section>

        <aside className="panel account-info" aria-labelledby="account-note-heading">
          <h2 id="account-note-heading">Lưu ý về tài khoản</h2>
          <ul>
            <li>
              Hệ thống chỉ có 1 vai trò là <strong>{roleLabel(USER_ROLE)}</strong> — mọi bài học và công cụ
              đều mở sẵn.
            </li>
            <li>
              Tài khoản và mật khẩu mã hóa (SHA-256) lưu cục bộ trên trình duyệt hiện tại để bạn dùng miễn phí
              và riêng tư.
            </li>
            <li>
              Muốn mang tiến độ sang máy khác, dùng chức năng <strong>Xuất toàn bộ dữ liệu</strong> trong Cài
              đặt.
            </li>
          </ul>

          {existingAccounts.length > 0 && (
            <div className="account-existing">
              <h3>
                <Users size={16} aria-hidden="true" /> Tài khoản đã tạo trên máy này
              </h3>
              <ul>
                {existingAccounts.map(acc => (
                  <li key={acc.id}>
                    <button
                      type="button"
                      className="text-button"
                      onClick={() => {
                        setMode('login');
                        setUsername(acc.username);
                        setError('');
                      }}
                    >
                      {acc.displayName} (@{acc.username}) · {roleLabel(acc.role)}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
