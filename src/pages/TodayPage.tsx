import {
  ArrowRight,
  BookOpenText,
  Flame,
  HeartHandshake,
  LogIn,
  Sprout,
  Timer,
  UserCheck,
  WalletCards,
} from 'lucide-react';
import { skills } from '../content/activities';
import {
  lessonIndex as lessons,
  stages,
  stageLabels,
  type LessonMeta,
  type LessonStage,
} from '../curriculum';
import type { Activity, Attempt, Skill, StudyData } from '../domain';
import { roleLabel, type SessionUser } from '../auth';
import { dayKey } from '../streak';
import { StudyStrip } from './StudyStrip';
import { dueCards } from '../flashcards';
import { LevelPanel } from './LevelPanel';
import { UitNote } from './UitNote';
import type { Level } from '../content/levels';

/** Attempts touched on each of the last seven days, oldest first. */
function lastWeek(attempts: Attempt[], today: Date) {
  const counts = new Map<string, number>();
  for (const a of attempts) {
    const key = dayKey(new Date(a.updatedAt));
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date(today.getTime() - (6 - i) * 86_400_000);
    return {
      key: dayKey(date),
      label: new Intl.DateTimeFormat('vi-VN', { weekday: 'narrow', timeZone: 'Asia/Bangkok' }).format(date),
      count: counts.get(dayKey(date)) || 0,
    };
  });
}

export function TodayPage({
  data,
  user,
  today,
  pending,
  next,
  nextLesson,
  start,
  openLesson,
  setReviewTab,
  go,
  setLevel,
}: {
  data: StudyData;
  user?: SessionUser | null;
  today: Date;
  pending?: Attempt;
  next: Activity;
  nextLesson: LessonMeta;
  start: (activity: Activity) => void;
  openLesson: (unit: LessonMeta, stage?: LessonStage) => void;
  setFilter: (skill: Skill | 'all') => void;
  setPart: (part: string) => void;
  setReviewTab: (tab: 'saved' | 'history') => void;
  go: (destination: string) => void;
  setLevel: (level: Level) => void;
}) {
  const progress = data.lessons[nextLesson.id];
  const doneHere = progress?.completed.length || 0;
  const currentIndex = stages.indexOf(progress?.stage || 'theory');
  const doneStages = lessons.reduce((n, l) => n + (data.lessons[l.id]?.completed.length || 0), 0);
  const completed = data.attempts.filter(a => a.status === 'completed').length;
  const drafts = data.attempts.filter(a => a.status === 'draft').length;
  const week = lastWeek(data.attempts, today);
  const weekMax = Math.max(1, ...week.map(d => d.count));
  const weekTotal = week.reduce((n, d) => n + d.count, 0);
  const dueCount = dueCards(data.cards, dayKey(today)).length;
  const isBeginner = data.level === 'beginner';
  const isIntensive = data.level === 'intermediate' || data.level === 'advanced';

  const links = [
    {
      value: completed,
      label: 'lượt luyện đã xong',
      onClick: () => {
        setReviewTab('history');
        go('review');
      },
    },
    { value: drafts, label: 'bài đang làm dở', onClick: () => go('practice') },
    {
      value: data.saved.length,
      label: 'câu đã lưu để ôn',
      onClick: () => {
        setReviewTab('saved');
        go('review');
      },
    },
  ];

  return (
    <>
      <header className="daily-heading">
        <div>
          <h1>Tổng quan học tập</h1>
          <p className="daily-sub">
            {user ? (
              <>
                <UserCheck size={15} aria-hidden="true" />
                <span>
                  Xin chào <strong>{user.displayName}</strong> · Vai trò: {roleLabel(user.role)}
                </span>
                <button type="button" className="text-button" onClick={() => go('account')}>
                  Hồ sơ
                </button>
              </>
            ) : (
              <>
                <span>Học tự do ở chế độ Khách · không bắt buộc đăng nhập</span>
                <button type="button" className="text-button" onClick={() => go('account')}>
                  <LogIn size={14} aria-hidden="true" /> Đăng nhập (Người học)
                </button>
              </>
            )}
          </p>
        </div>
        <span className="date">
          {new Intl.DateTimeFormat('vi-VN', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            timeZone: 'Asia/Bangkok',
          }).format(today)}
        </span>
      </header>

      <p className="calm-banner" role="note">
        <HeartHandshake size={18} aria-hidden="true" />
        <span>
          <strong>Học không áp lực:</strong> chuỗi ngày học, mục tiêu ngày và thanh tiến độ chỉ để ghi nhận nỗ
          lực và tạo động lực — nghỉ một hôm không bị phạt và không khóa bài học.
        </span>
      </p>

      {!data.level && <LevelPanel data={data} setLevel={setLevel} openLesson={openLesson} />}

      <div className="today-top">
        <section
          className="hero"
          data-skill={(pending ? next.skill : nextLesson.skill).toLowerCase()}
          aria-labelledby="hero-title"
        >
          <div className="hero-main">
            <div className="hero-copy">
              <span className="eyebrow">
                {pending ? 'Bài luyện đang làm dở' : doneHere ? 'Học tiếp' : 'Gợi ý bắt đầu'}
              </span>
              <h2 id="hero-title">{pending ? next.title : `${nextLesson.skill} · ${nextLesson.part}`}</h2>
              <p>{pending ? next.description : nextLesson.title}</p>
              <span className="hero-meta">
                <Timer size={15} aria-hidden="true" />
                {pending ? `${next.minutes} phút` : `${doneHere}/5 bước đã xong`}
              </span>
            </div>
            <button
              className="primary hero-cta"
              onClick={() => (pending ? start(next) : openLesson(nextLesson))}
            >
              {pending || doneHere ? 'Học tiếp' : 'Bắt đầu học'}
              <ArrowRight size={18} />
            </button>
          </div>
          {!pending && (
            <ol className="hero-steps" aria-label="5 bước của bài học">
              {stages.map((step, i) => {
                const done = progress?.completed.includes(step);
                const state = done ? 'done' : i === currentIndex ? 'current' : '';
                return (
                  <li key={step} className={state}>
                    <button onClick={() => openLesson(nextLesson, step)}>
                      <span className="step-dot">{done ? '✓' : i + 1}</span>
                      {stageLabels[step]}
                    </button>
                  </li>
                );
              })}
            </ol>
          )}
        </section>
        <StudyStrip data={data} todayKey={dayKey(today)}>
          <div className="strip-cell">
            <WalletCards size={22} strokeWidth={1.6} aria-hidden="true" />
            <div>
              <span className="strip-label">Thẻ từ vựng cần ôn</span>
              <strong className="strip-value">
                {dueCount} thẻ
                <button className="text-button" onClick={() => go('cards')}>
                  {dueCount ? 'Ôn ngay' : data.cards.length ? 'Xem bộ thẻ' : 'Thêm thẻ'}{' '}
                  <ArrowRight size={16} />
                </button>
              </strong>
            </div>
          </div>
        </StudyStrip>
      </div>

      <section className="tracks-section" aria-labelledby="tracks-title">
        <div className="tracks-head">
          <div>
            <h2 id="tracks-title">Tài nguyên web theo nhu cầu học</h2>
            <p>
              4 kỹ năng Nghe – Nói – Đọc – Viết trên EngStudyMate dùng được cho cả học giao tiếp lẫn ôn thi
              chứng chỉ. Chọn lối vào phù hợp với thời gian và nền tảng của bạn.
            </p>
          </div>
        </div>
        <div className="tracks-grid">
          <article className={isBeginner ? 'panel track-card highlighted' : 'panel track-card'}>
            <div className="track-head">
              <span className="track-icon beginner" aria-hidden="true">
                <Sprout size={20} strokeWidth={1.7} />
              </span>
              <div>
                <h3>Người mới học hoặc mất gốc</h3>
                <p>Nhịp nhẹ 10–15 phút/ngày, gỡ gốc phát âm và mẫu câu trước.</p>
              </div>
              {isBeginner && <span className="track-badge">Phù hợp bạn</span>}
            </div>
            <ul className="track-list">
              <li>
                <button type="button" className="track-link" onClick={() => go('starter')}>
                  <span>
                    <strong>Góc khởi động mất gốc</strong>
                    <small>Bảng phiên âm IPA có phát âm chậm, 8 mẫu câu sống còn & quiz 5 phút</small>
                  </span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </li>
              <li>
                <button type="button" className="track-link" onClick={() => go('cards')}>
                  <span>
                    <strong>Bộ thẻ khởi động (15 từ cốt lõi)</strong>
                    <small>Kèm phiên âm IPA và nút đọc chậm 0.7x, ôn 5 từ/ngày</small>
                  </span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </li>
              <li>
                <button type="button" className="track-link" onClick={() => openLesson(lessons[0])}>
                  <span>
                    <strong>Dạng bài dễ nhập môn</strong>
                    <small>Nghe hội thoại đời sống (có chỉnh 0.75x) và Nói hỏi đáp ngắn</small>
                  </span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </li>
              <li>
                <button type="button" className="track-link" onClick={() => go('methods')}>
                  <span>
                    <strong>Cẩm nang ít thời gian & ngại nói</strong>
                    <small>Lộ trình 20 phút và câu lệnh luyện nói chậm với AI</small>
                  </span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </li>
            </ul>
            <div className="track-actions">
              <button className="primary" onClick={() => go('starter')}>
                Mở Góc khởi động <ArrowRight size={16} />
              </button>
              {!isBeginner && (
                <button className="text-button" onClick={() => setLevel('beginner')}>
                  Đặt gợi ý mức Mới bắt đầu
                </button>
              )}
            </div>
          </article>

          <article className={isIntensive ? 'panel track-card highlighted' : 'panel track-card'}>
            <div className="track-head">
              <span className="track-icon intensive" aria-hidden="true">
                <Flame size={20} strokeWidth={1.7} />
              </span>
              <div>
                <h3>Người muốn học nhiều & luyện sâu</h3>
                <p>Đi trọn 17 dạng bài 4 kỹ năng, thực hành và sửa lỗi có hệ thống.</p>
              </div>
              {isIntensive && <span className="track-badge">Phù hợp bạn</span>}
            </div>
            <ul className="track-list">
              <li>
                <button type="button" className="track-link" onClick={() => go('courses')}>
                  <span>
                    <strong>17 dạng bài 4 kỹ năng (đủ 5 bước)</strong>
                    <small>Lý thuyết → Hướng dẫn → Bài nhỏ → Bài đầy đủ → Đáp án</small>
                  </span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </li>
              <li>
                <button type="button" className="track-link" onClick={() => go('practice')}>
                  <span>
                    <strong>6 không gian luyện tập chuyên sâu</strong>
                    <small>Chấm đáp án khách quan, ghi âm Nói, lưu nhiều bản nháp Viết</small>
                  </span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </li>
              <li>
                <button type="button" className="track-link" onClick={() => go('review')}>
                  <span>
                    <strong>Ôn câu sai & kho từ học thuật / CNTT</strong>
                    <small>Lặp lại ngắt quãng 1–3–7–14–30 ngày và lịch sử luyện tập</small>
                  </span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </li>
              <li>
                <button type="button" className="track-link" onClick={() => go('community')}>
                  <span>
                    <strong>Cộng đồng, công cụ miễn phí & chuẩn đầu ra</strong>
                    <small>Tìm bạn luyện nói, đề TOEIC/chứng chỉ miễn phí và bảng quy đổi</small>
                  </span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </li>
            </ul>
            <div className="track-actions">
              <button className="primary" onClick={() => go('courses')}>
                <BookOpenText size={16} /> Vào 17 dạng bài
              </button>
              <button className="text-button" onClick={() => go('practice')}>
                Mở Luyện tập <ArrowRight size={15} />
              </button>
            </div>
          </article>
        </div>
      </section>

      <section className="roadmap" aria-labelledby="roadmap-title">
        <div className="roadmap-head">
          <div>
            <h2 id="roadmap-title">Lộ trình 4 kỹ năng</h2>
            <p className="roadmap-sub">
              Mốc tiến độ để bạn nhìn lại chặng đường đã đi và thêm động lực — chọn bất kỳ ô nào để mở bài.
            </p>
          </div>
          <span>
            <strong>{doneStages}</strong> / {lessons.length * 5} bước đã xong
          </span>
        </div>
        <div className="roadmap-map">
          {skills.map(skill => (
            <div className="roadmap-group" key={skill} data-skill={skill.toLowerCase()}>
              <div className="roadmap-cols">
                {lessons
                  .filter(l => l.skill === skill)
                  .map(l => {
                    const done = data.lessons[l.id]?.completed || [];
                    return (
                      <button
                        key={l.id}
                        className={l.id === nextLesson.id ? 'col here' : 'col'}
                        title={`${l.skill} · ${l.part}: ${l.title} — ${done.length}/5 bước`}
                        aria-label={`${l.skill} ${l.part}, ${done.length}/5 bước`}
                        onClick={() => openLesson(l)}
                      >
                        {stages.map(s => (
                          <span key={s} className={done.includes(s) ? 'on' : ''} />
                        ))}
                      </button>
                    );
                  })}
              </div>
              <small>{skill}</small>
            </div>
          ))}
        </div>
        <ul className="roadmap-links">
          {links.map(link => (
            <li key={link.label}>
              <button onClick={link.onClick}>
                <strong>{link.value}</strong> {link.label}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <div className="today-grid">
        <div className="today-main">
          {data.level && <LevelPanel data={data} setLevel={setLevel} openLesson={openLesson} />}
        </div>

        <aside className="today-side">
          {weekTotal > 0 && (
            <section className="panel">
              <div className="panel-head">
                <h2>7 ngày qua</h2>
                <span>{weekTotal} lượt luyện</span>
              </div>
              <div className="week-chart" role="img" aria-label={`${weekTotal} lượt luyện trong 7 ngày qua`}>
                {week.map((d, i) => (
                  <div key={d.key} className={i === 6 ? 'today' : ''}>
                    <span
                      className="bar"
                      style={{ height: `${(d.count / weekMax) * 100}%` }}
                      title={`${d.count}`}
                    />
                    <small>{d.label}</small>
                  </div>
                ))}
              </div>
              <button
                className="text-button"
                onClick={() => {
                  setReviewTab('history');
                  go('review');
                }}
              >
                Xem lịch sử học <ArrowRight size={17} />
              </button>
            </section>
          )}
          <UitNote />
        </aside>
      </div>
    </>
  );
}
