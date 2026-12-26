import { useCallback, useEffect, useState } from 'react';
import {
  LayoutDashboard,
  Moon,
  Lightbulb,
  Sun,
  History,
  Laptop,
  Layers,
  LibraryBig,
  PanelLeftClose,
  PanelLeftOpen,
  BookOpenText,
  Wrench,
  WalletCards,
  MessageSquareText,
  Users,
  Sprout,
  UserCheck,
  LogIn,
} from 'lucide-react';
import { activities } from './content/activities';
import { emptyData, newAttempt, type Activity, type Attempt, type Skill } from './domain';
import { useStudyData } from './useStudyData';
import { getCurrentUser, roleLabel, studyStorageKey, type SessionUser } from './auth';
import { adjustStudyDay, dayKey } from './streak';
import { CourseLoader } from './CourseReader';
import {
  lessonIndex as lessons,
  initialLessonProgress,
  isLessonStage,
  type LessonMeta,
  type LessonStage,
  type LessonProgress,
} from './curriculum';
import { Empty } from './ui';
import { TodayPage } from './pages/TodayPage';
import { CoursesPage } from './pages/CoursesPage';
import { PracticePage } from './pages/PracticePage';
import { ReviewPage } from './pages/ReviewPage';
import { Workspace } from './pages/Workspace';
import { DataSettings } from './pages/DataSettings';
import { OutcomesPage } from './pages/OutcomesPage';
import { MethodsPage } from './pages/MethodsPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ToolsPage } from './pages/ToolsPage';
import { StartPage, startSeen } from './pages/StartPage';
import { CardsPage } from './pages/CardsPage';
import { addCards, cleanInput, newCard, reviewCard, type CardInput } from './flashcards';
import { suggestedLessons, type Level } from './content/levels';
import { FEEDBACK_FORM_URL, feedbackReady } from './config';
import { GuidePage, guideRoutes } from './pages/GuideTabs';
import { CommunityPage } from './pages/CommunityPage';
import { AccountPage } from './pages/AccountPage';
import { StarterPage } from './pages/StarterPage';

const getRoute = () => location.hash.slice(1) || 'today';

export default function App() {
  const [user, setUser] = useState<SessionUser | null>(() => getCurrentUser());
  const { data, ready, saveState, storageError, conflict, mutate, reload, dismissConflict } = useStudyData(
    studyStorageKey(user),
  );
  const [route, setRoute] = useState(getRoute);
  // Opened without a destination: a first-time visitor is sent to the start guide once data loads.
  const [landing] = useState(() => !location.hash.slice(1));
  const [filter, setFilter] = useState<Skill | 'all'>('all');
  const [query, setQuery] = useState('');
  const [part, setPart] = useState('all');
  const [duration, setDuration] = useState('all');
  const [reviewTab, setReviewTab] = useState<'saved' | 'history'>('saved');
  const [today] = useState(() => new Date());
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem('hien.sidebar') === 'collapsed';
    } catch {
      return false;
    }
  });
  const [theme, setTheme] = useState(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  );
  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try {
      localStorage.setItem('hien.theme', next);
    } catch {
      // Not critical; the choice just won't be remembered.
    }
  }
  useEffect(() => {
    // Follow system changes until the viewer picks a theme explicitly.
    const media = matchMedia('(prefers-color-scheme: dark)');
    const follow = () => {
      try {
        if (localStorage.getItem('hien.theme')) return;
      } catch {
        // Fall through and follow the system.
      }
      const next = media.matches ? 'dark' : 'light';
      document.documentElement.dataset.theme = next;
      setTheme(next);
    };
    media.addEventListener('change', follow);
    return () => media.removeEventListener('change', follow);
  }, []);
  const toggleSidebar = useCallback(() => {
    setCollapsed(value => {
      try {
        localStorage.setItem('hien.sidebar', value ? 'open' : 'collapsed');
      } catch {
        // Not critical; the choice just won't be remembered.
      }
      return !value;
    });
  }, []);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'b') {
        event.preventDefault();
        toggleSidebar();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [toggleSidebar]);
  useEffect(() => {
    const change = () => {
      setRoute(getRoute());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);
  useEffect(() => {
    if (!ready || !landing || startSeen() || data.level) return;
    const used = data.attempts.length || Object.keys(data.lessons).length || data.cards.length;
    if (!used) location.replace('#start');
    // Only the first load decides; later data changes must not redirect.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);
  function updateAttempt(id: string, patch: Partial<Attempt>) {
    mutate(old => {
      const finished =
        patch.status === 'completed' && old.attempts.some(a => a.id === id && a.status !== 'completed');
      return {
        ...old,
        attempts: old.attempts.map(a =>
          a.id === id ? { ...a, ...patch, updatedAt: new Date().toISOString() } : a,
        ),
        studyDays: finished ? adjustStudyDay(old.studyDays, dayKey(new Date()), 1) : old.studyDays,
      };
    });
  }
  function go(destination: string) {
    location.hash = destination;
  }
  function openLesson(unit: LessonMeta, stage?: LessonStage) {
    const selected = stage || data.lessons[unit.id]?.stage || 'theory';
    mutate(old => ({
      ...old,
      lessons: {
        ...old.lessons,
        [unit.id]: { ...(old.lessons[unit.id] || initialLessonProgress()), stage: selected },
      },
    }));
    go(`lesson/${unit.id}/${selected}`);
  }
  function updateLesson(id: string, patch: Partial<LessonProgress>) {
    mutate(old => {
      const before = old.lessons[id] || initialLessonProgress();
      // Marking a step done counts toward today; unmarking takes one back (never below zero).
      const delta = patch.completed ? patch.completed.length - before.completed.length : 0;
      return {
        ...old,
        lessons: { ...old.lessons, [id]: { ...before, ...patch } },
        studyDays: delta ? adjustStudyDay(old.studyDays, dayKey(new Date()), delta) : old.studyDays,
      };
    });
  }
  function addCard(input: CardInput, lessonId?: string) {
    mutate(old => ({ ...old, cards: [...old.cards, newCard(input, dayKey(new Date()), lessonId)] }));
  }
  function addDeck(inputs: CardInput[]): number {
    const before = data.cards.length;
    const next = addCards(data.cards, inputs, dayKey(new Date()));
    mutate(old => ({ ...old, cards: addCards(old.cards, inputs, dayKey(new Date())) }), { immediate: true });
    return next.length - before;
  }
  function editCard(id: string, input: CardInput) {
    mutate(old => ({
      ...old,
      cards: old.cards.map(c => (c.id === id ? { ...c, ...cleanInput(input) } : c)),
    }));
  }
  function deleteCard(id: string) {
    mutate(old => ({ ...old, cards: old.cards.filter(c => c.id !== id) }), { immediate: true });
  }
  function answerCard(id: string, remembered: boolean) {
    mutate(old => ({
      ...old,
      cards: old.cards.map(c => (c.id === id ? reviewCard(c, remembered, dayKey(new Date())) : c)),
    }));
  }
  function start(activity: Activity, fresh = false) {
    const existing = [...data.attempts]
      .reverse()
      .find(a => a.activityId === activity.id && a.version === activity.version && a.status === 'draft');
    if (!fresh && existing) {
      go(`attempt/${existing.id}`);
      return;
    }
    const attempt = newAttempt(activity);
    mutate(old => ({ ...old, attempts: [...old.attempts, attempt] }));
    go(`attempt/${attempt.id}`);
  }
  function toggleSaved(activity: Activity, questionId: string) {
    const key = `${activity.id}@${activity.version}/${questionId}`;
    mutate(old => ({
      ...old,
      saved: old.saved.includes(key) ? old.saved.filter(s => s !== key) : [...old.saved, key],
    }));
  }
  const pending = [...data.attempts]
    .reverse()
    .find(
      a =>
        a.status === 'draft' &&
        activities.some(activity => activity.id === a.activityId && activity.version === a.version),
    );
  const next =
    activities.find(a => a.id === pending?.activityId) ||
    activities.find(a => data.saved.some(s => s.startsWith(`${a.id}@${a.version}/`))) ||
    activities.find(
      a => !data.attempts.some(attempt => attempt.activityId === a.id && attempt.status === 'completed'),
    ) ||
    activities[0];
  const attempt = data.attempts.find(a => route === `attempt/${a.id}`);
  const activity = activities.find(a => a.id === attempt?.activityId && a.version === attempt.version);
  // With a chosen level, the hero follows that level's suggested order.
  const levelNext = data.level && suggestedLessons(data.level, data.lessons)[0];
  const nextLesson =
    lessons.find(unit => unit.id === levelNext) ||
    lessons.find(unit => unit.linkedActivities.includes(next.id)) ||
    lessons[0];
  const setLevel = (level: Level) => mutate(old => ({ ...old, level }));
  const setGoal = (goal: number) => mutate(old => ({ ...old, dailyGoal: goal }));
  const unit = lessons.find(lesson => route.startsWith(`lesson/${lesson.id}/`));
  const requestedStage = route.split('/')[2] || '';
  const lessonStage = isLessonStage(requestedStage) ? requestedStage : 'theory';
  const section = route.startsWith('attempt')
    ? 'practice'
    : route.startsWith('lesson/')
      ? 'courses'
      : route.startsWith('community/')
        ? 'community'
        : guideRoutes.includes(route)
          ? 'guide'
          : route;
  useEffect(() => {
    // On phones the tab row scrolls; keep the current destination in view,
    // again once web fonts have loaded and widened the labels.
    const reveal = () =>
      document
        .querySelector(`.sidebar nav a[href="#${section}"]`)
        ?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    reveal();
    void document.fonts?.ready.then(reveal);
  }, [section]);
  const studyNav = [
    { id: 'today', label: 'Tổng quan', Icon: LayoutDashboard },
    { id: 'starter', label: 'Khởi động', Icon: Sprout },
    { id: 'courses', label: 'Bài học', Icon: BookOpenText },
    { id: 'practice', label: 'Luyện tập', Icon: LibraryBig },
    { id: 'cards', label: 'Từ vựng', Icon: WalletCards },
    { id: 'review', label: 'Ôn lại', Icon: History },
  ];
  const supportNav = [
    { id: 'guide', label: 'Cẩm nang', Icon: Lightbulb },
    { id: 'community', label: 'Cộng đồng', Icon: Users },
    { id: 'tools', label: 'Công cụ', Icon: Wrench },
  ];
  const navLink = ({ id, label, Icon }: (typeof studyNav)[number]) => (
    <a
      key={id}
      href={`#${id}`}
      className={section === id ? 'active' : ''}
      aria-current={section === id ? 'page' : undefined}
      title={collapsed ? label : undefined}
    >
      <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
  const themeLabel = theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối';

  return (
    <div className={collapsed ? 'app-shell collapsed' : 'app-shell'}>
      <a
        className="skip"
        href="#main"
        onClick={event => {
          event.preventDefault();
          document.getElementById('main')?.focus();
          document.getElementById('main')?.scrollIntoView();
        }}
      >
        Đến nội dung chính
      </a>
      <aside className="sidebar">
        <a className="wordmark" href="#today" aria-label="EngStudyMate — về Hôm nay">
          <span className="brand-mark">
            <Layers size={19} strokeWidth={2} />
          </span>
          <span>
            EngStudyMate<small>Luyện tiếng Anh</small>
          </span>
        </a>
        <nav aria-label="Điều hướng chính">
          <div className="nav-group">{studyNav.map(navLink)}</div>
          <div className="nav-group" role="group" aria-labelledby="nav-support">
            <span className="nav-label" id="nav-support">
              Hỗ trợ
            </span>
            {supportNav.map(navLink)}
          </div>
        </nav>
        <div className="sidebar-foot">
          <button
            className={section === 'account' ? 'account-button active' : 'account-button'}
            onClick={() => go('account')}
            aria-current={section === 'account' ? 'page' : undefined}
            aria-label={
              user
                ? `Tài khoản ${user.displayName} (${roleLabel(user.role)})`
                : 'Đăng nhập tài khoản Người học'
            }
            title={
              collapsed
                ? user
                  ? `${user.displayName} (${roleLabel(user.role)})`
                  : 'Đăng nhập · Người học'
                : undefined
            }
          >
            {user ? <UserCheck size={20} strokeWidth={1.6} /> : <LogIn size={20} strokeWidth={1.6} />}
            <span className="account-button-text">
              <strong>{user ? user.displayName : 'Đăng nhập'}</strong>
              <small>{user ? roleLabel(user.role) : 'Vai trò: Người học'}</small>
            </span>
          </button>
          <div className="sidebar-tools">
            <button
              className="device-button"
              onClick={() => go('data')}
              title={collapsed ? `Dữ liệu trên thiết bị: ${saveState}` : 'Sao lưu và cài đặt dữ liệu'}
            >
              <Laptop size={20} strokeWidth={1.6} aria-hidden="true" />
              <span>{saveState}</span>
            </button>
            <button className="icon-button" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}>
              {theme === 'dark' ? <Sun size={18} strokeWidth={1.7} /> : <Moon size={18} strokeWidth={1.7} />}
            </button>
            <button
              className="icon-button rail-toggle"
              onClick={toggleSidebar}
              aria-expanded={!collapsed}
              aria-label={collapsed ? 'Mở rộng thanh bên' : 'Thu gọn thanh bên'}
              title={`${collapsed ? 'Mở rộng' : 'Thu gọn'} (Ctrl+B)`}
            >
              {collapsed ? (
                <PanelLeftOpen size={18} strokeWidth={1.7} />
              ) : (
                <PanelLeftClose size={18} strokeWidth={1.7} />
              )}
            </button>
          </div>
        </div>
      </aside>
      <main id="main" tabIndex={-1}>
        {conflict && (
          <div className="storage-error" role="alert">
            <p>
              Dữ liệu vừa được lưu từ một tab EngStudyMate khác. Chọn bản muốn giữ để tránh ghi đè bài làm.
            </p>
            <div className="actions">
              <button onClick={reload}>Dùng dữ liệu mới nhất</button>
              <button onClick={dismissConflict}>Giữ bản của tab này</button>
            </div>
          </div>
        )}
        {storageError && (
          <div className="storage-error" role="alert">
            <p>{storageError}</p>
            <div className="actions">
              <button onClick={() => mutate(old => ({ ...old }), { immediate: true })}>Thử lưu lại</button>
              <button onClick={() => go('data')}>Xuất dữ liệu</button>
            </div>
          </div>
        )}
        {!ready ? (
          <div className="empty" role="status">
            <Layers />
            <h1>Đang tải…</h1>
          </div>
        ) : (
          <>
            {route === 'today' && (
              <TodayPage
                data={data}
                user={user}
                today={today}
                pending={pending}
                next={next}
                nextLesson={nextLesson}
                start={start}
                openLesson={openLesson}
                setFilter={setFilter}
                setPart={setPart}
                setReviewTab={setReviewTab}
                go={go}
                setLevel={setLevel}
              />
            )}
            {route === 'starter' && (
              <StarterPage
                cards={data.cards}
                onAddCard={input => addCard(input)}
                onAddDeck={addDeck}
                go={go}
              />
            )}
            {route === 'courses' && (
              <CoursesPage data={data} filter={filter} setFilter={setFilter} openLesson={openLesson} />
            )}
            {route.startsWith('lesson/') && unit && (
              <CourseLoader
                key={`${unit.id}/${lessonStage}`}
                unit={unit}
                stage={lessonStage}
                progress={data.lessons[unit.id] || initialLessonProgress()}
                saveState={saveState}
                onChange={patch => updateLesson(unit.id, patch)}
                onNavigate={stage => openLesson(unit, stage)}
                onBack={() => go('courses')}
                cards={data.cards}
                onAddCard={input => addCard(input, unit.id)}
                onPractice={id => {
                  const selected = activities.find(a => a.id === id);
                  if (selected) start(selected);
                }}
              />
            )}
            {route.startsWith('lesson/') && !unit && (
              <Empty
                title="Không tìm thấy bài học."
                text="Chọn lại bài học từ danh sách."
                onClick={() => go('courses')}
              />
            )}
            {route === 'practice' && (
              <PracticePage
                data={data}
                filter={filter}
                setFilter={setFilter}
                part={part}
                setPart={setPart}
                query={query}
                setQuery={setQuery}
                duration={duration}
                setDuration={setDuration}
                start={start}
                go={go}
              />
            )}
            {route === 'review' && (
              <ReviewPage
                data={data}
                reviewTab={reviewTab}
                setReviewTab={setReviewTab}
                start={start}
                mutate={mutate}
                go={go}
              />
            )}
            {attempt && activity && (
              <Workspace
                key={attempt.id}
                activity={activity}
                attempt={attempt}
                saved={data.saved}
                saveState={saveState}
                onUpdate={patch => updateAttempt(attempt.id, patch)}
                onSave={id => toggleSaved(activity, id)}
                onRetry={() => start(activity, true)}
                onBack={() => go('practice')}
              />
            )}
            {route.startsWith('attempt/') && (!attempt || !activity) && (
              <Empty
                title="Không mở được lượt học này."
                text="Lượt học có thể đã bị xóa hoặc dùng phiên bản nội dung cũ. Bạn vẫn có thể xuất dữ liệu trong phần Thiết bị."
                onClick={() => go('review')}
              />
            )}
            {route === 'guide' && <GuidePage />}
            {route === 'outcomes' && <OutcomesPage />}
            {route === 'methods' && <MethodsPage />}
            {route === 'resources' && <ResourcesPage />}
            {route === 'tools' && <ToolsPage />}
            {(route === 'community' || route.startsWith('community/')) && (
              <CommunityPage key={route} threadId={route.split('/')[1] || undefined} user={user} />
            )}
            {route === 'account' && (
              <AccountPage user={user} data={data} today={today} onAuthChange={setUser} go={go} />
            )}
            {route === 'start' && (
              <StartPage data={data} setLevel={setLevel} setGoal={setGoal} openLesson={openLesson} go={go} />
            )}
            {route === 'cards' && (
              <CardsPage
                cards={data.cards}
                todayKey={dayKey(today)}
                onAdd={input => addCard(input)}
                onEdit={editCard}
                onDelete={deleteCard}
                onReview={answerCard}
                onAddDeck={addDeck}
                level={data.level}
              />
            )}
            {route === 'data' && (
              <DataSettings
                data={data}
                user={user}
                setGoal={setGoal}
                setLevel={setLevel}
                onImport={value => mutate(() => value, { immediate: true })}
                onClear={() => mutate(emptyData, { immediate: true })}
                go={go}
              />
            )}
            {![
              'today',
              'starter',
              'courses',
              'practice',
              'review',
              'tools',
              'cards',
              'start',
              'data',
              'community',
              'account',
              ...guideRoutes,
            ].includes(route) &&
              !route.startsWith('community/') &&
              !route.startsWith('attempt/') &&
              !route.startsWith('lesson/') && (
                <Empty
                  title="Trang này chưa có."
                  text="Mở lại trang tổng quan."
                  onClick={() => go('today')}
                />
              )}
          </>
        )}
        <footer className="site-footer">
          <span>
            EngStudyMate · Nền tảng tự học 4 kỹ năng tiếng Anh cho sinh viên — áp dụng cho cả học kỹ năng lẫn
            ôn thi chứng chỉ.
          </span>
          {feedbackReady() ? (
            <a className="feedback-button" href={FEEDBACK_FORM_URL} target="_blank" rel="noreferrer">
              <MessageSquareText size={16} aria-hidden="true" />
              Góp ý về cẩm nang
              <span className="visually-hidden">(mở tab mới)</span>
            </a>
          ) : (
            <span className="feedback-button pending" aria-disabled="true">
              <MessageSquareText size={16} aria-hidden="true" />
              Góp ý · form sắp mở
            </span>
          )}
        </footer>
      </main>
    </div>
  );
}
