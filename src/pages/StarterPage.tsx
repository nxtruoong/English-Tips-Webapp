import { useState } from 'react';
import {
  ArrowRight,
  BookmarkPlus,
  Check,
  HeartHandshake,
  MessageSquare,
  Sparkles,
  Volume2,
  WalletCards,
} from 'lucide-react';
import { ipaGroupLabels, ipaItems, sentenceFrames, warmupQuestions, type IpaItem } from '../content/starter';
import { sampleDecks } from '../content/sampleDecks';
import { findWord, type CardInput, type Flashcard } from '../flashcards';
import { PageTitle } from '../ui';

const DRAFT_KEY = 'engstudymate.starter.drafts';

function readDrafts(): Record<string, string> {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(DRAFT_KEY) || '{}');
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return Object.fromEntries(Object.entries(parsed).filter(([, v]) => typeof v === 'string')) as Record<
        string,
        string
      >;
    }
  } catch {
    // Ignore storage errors.
  }
  return {};
}

export function StarterPage({
  cards,
  onAddCard,
  onAddDeck,
  go,
}: {
  cards: Flashcard[];
  onAddCard: (input: CardInput) => void;
  onAddDeck: (inputs: CardInput[]) => number;
  go: (destination: string) => void;
}) {
  const [tab, setTab] = useState<'ipa' | 'frames' | 'quiz'>('ipa');
  const [slow, setSlow] = useState(true);
  const [ipaGroup, setIpaGroup] = useState<IpaItem['group'] | 'all'>('all');
  const [speechError, setSpeechError] = useState('');
  const [drafts, setDrafts] = useState<Record<string, string>>(readDrafts);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [deckNotice, setDeckNotice] = useState('');
  const [addedWords, setAddedWords] = useState<string[]>([]);

  const starterDeck = sampleDecks.find(d => d.id === 'foundation-survival');

  function speak(text: string, forceRate?: number) {
    setSpeechError('');
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSpeechError(
        'Trình duyệt này chưa hỗ trợ đọc phát âm tự động. Bạn vẫn có thể xem phiên âm IPA bên dưới.',
      );
      return;
    }
    try {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = forceRate ?? (slow ? 0.72 : 1);
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    } catch {
      setSpeechError('Không phát được âm thanh lúc này. Thử lại sau nhé.');
    }
  }

  function updateDraft(id: string, value: string) {
    const next = { ...drafts, [id]: value };
    setDrafts(next);
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(next));
    } catch {
      // Non-fatal.
    }
  }

  function saveStarterDeck() {
    if (!starterDeck) return;
    const count = onAddDeck(starterDeck.cards);
    setDeckNotice(
      count > 0
        ? `Đã thêm ${count} từ vào bộ thẻ Từ vựng của bạn. Mỗi ngày ôn nhẹ 5 từ nhé.`
        : 'Tất cả 15 từ trong bộ Khởi động đã có sẵn trong bộ thẻ của bạn.',
    );
  }

  function saveVocab(vocab: CardInput) {
    if (findWord(cards, vocab.word)) return;
    onAddCard(vocab);
    setAddedWords(prev => [...prev, vocab.word]);
  }

  const visibleIpa = ipaItems.filter(item => ipaGroup === 'all' || item.group === ipaGroup);
  const answeredCount = Object.keys(answers).length;
  const correctCount = warmupQuestions.filter(q => answers[q.id] === q.answer).length;

  return (
    <section className="starter-page">
      <PageTitle
        title="Góc khởi động cho người mất gốc"
        description="Bắt đầu từ những điều nhỏ nhất: nghe phát âm chậm, ghép câu cơ bản và làm quiz 5 phút không chấm điểm áp lực."
      />

      <div className="starter-banner panel">
        <div className="starter-banner-copy">
          <HeartHandshake size={20} aria-hidden="true" />
          <div>
            <strong>Học chậm mà chắc — không chấm điểm đánh rớt</strong>
            <p>
              Mỗi ngày chỉ cần 10 phút: nghe 2–3 âm IPA, tập viết 1 câu mẫu hoặc ôn 5 thẻ từ vựng cốt lõi.
            </p>
          </div>
        </div>
        {starterDeck && (
          <div className="starter-banner-actions">
            <button type="button" className="primary" onClick={saveStarterDeck}>
              <WalletCards size={16} /> Nạp bộ 15 từ mất gốc
            </button>
            <button type="button" className="text-button" onClick={() => go('cards')}>
              Mở Từ vựng <ArrowRight size={15} />
            </button>
          </div>
        )}
      </div>

      {deckNotice && (
        <p className="notice" role="status">
          {deckNotice}
        </p>
      )}
      {speechError && (
        <p className="error" role="alert">
          {speechError}
        </p>
      )}

      <div className="starter-bar">
        <div className="cards-tabs" role="tablist" aria-label="Các phần khởi động">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'ipa'}
            className={tab === 'ipa' ? 'selected' : ''}
            onClick={() => setTab('ipa')}
          >
            <Volume2 size={16} aria-hidden="true" />
            Phát âm IPA ({ipaItems.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'frames'}
            className={tab === 'frames' ? 'selected' : ''}
            onClick={() => setTab('frames')}
          >
            <MessageSquare size={16} aria-hidden="true" />
            Mẫu câu sống còn ({sentenceFrames.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'quiz'}
            className={tab === 'quiz' ? 'selected' : ''}
            onClick={() => setTab('quiz')}
          >
            <Sparkles size={16} aria-hidden="true" />
            Quiz khởi động 5 phút
          </button>
        </div>

        <div className="speed-bar" role="group" aria-label="Tốc độ đọc mẫu">
          <span className="speed-label">Giọng đọc mẫu:</span>
          <button
            type="button"
            className={slow ? 'selected' : ''}
            aria-pressed={slow}
            onClick={() => setSlow(true)}
          >
            Chậm 0.7x
          </button>
          <button
            type="button"
            className={!slow ? 'selected' : ''}
            aria-pressed={!slow}
            onClick={() => setSlow(false)}
          >
            Thường 1x
          </button>
        </div>
      </div>

      {tab === 'ipa' && (
        <div className="starter-section">
          <div className="skill-tabs" role="group" aria-label="Lọc nhóm âm IPA">
            <button
              type="button"
              className={ipaGroup === 'all' ? 'selected' : ''}
              aria-pressed={ipaGroup === 'all'}
              onClick={() => setIpaGroup('all')}
            >
              Tất cả <span className="library-count">{ipaItems.length}</span>
            </button>
            {(Object.keys(ipaGroupLabels) as IpaItem['group'][]).map(group => (
              <button
                key={group}
                type="button"
                className={ipaGroup === group ? 'selected' : ''}
                aria-pressed={ipaGroup === group}
                onClick={() => setIpaGroup(group)}
              >
                {ipaGroupLabels[group]}{' '}
                <span className="library-count">{ipaItems.filter(i => i.group === group).length}</span>
              </button>
            ))}
          </div>

          <div className="ipa-grid">
            {visibleIpa.map(item => (
              <article key={item.symbol} className="panel ipa-card">
                <div className="ipa-head">
                  <strong className="ipa-symbol" lang="en">
                    {item.symbol}
                  </strong>
                  <span className="ipa-group">{ipaGroupLabels[item.group]}</span>
                </div>
                <p className="ipa-tip">{item.tip}</p>
                <div className="ipa-examples">
                  {item.examples.map(ex => (
                    <button
                      key={ex.word}
                      type="button"
                      className="ipa-word-btn"
                      onClick={() => speak(ex.word)}
                      aria-label={`Nghe phát âm từ ${ex.word}`}
                    >
                      <Volume2 size={15} aria-hidden="true" />
                      <span className="ipa-word-text">
                        <strong lang="en">{ex.word}</strong>{' '}
                        <span className="ipa-phonetic" lang="en">
                          {ex.ipa}
                        </span>
                        <small>{ex.meaning}</small>
                      </span>
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {tab === 'frames' && (
        <div className="frames-grid">
          {sentenceFrames.map(frame => (
            <article key={frame.id} className="panel frame-card">
              <h2>{frame.title}</h2>
              <p className="frame-use">{frame.use}</p>
              <p className="frame-formula" lang="en">
                {frame.formula}
              </p>
              <ul className="frame-examples">
                {frame.examples.map(ex => (
                  <li key={ex.en}>
                    <button
                      type="button"
                      className="frame-speak"
                      onClick={() => speak(ex.en)}
                      aria-label={`Nghe câu mẫu: ${ex.en}`}
                      title="Nghe câu mẫu"
                    >
                      <Volume2 size={15} />
                    </button>
                    <div>
                      <strong lang="en">{ex.en}</strong>
                      <small>{ex.vi}</small>
                    </div>
                  </li>
                ))}
              </ul>
              <label className="frame-practice">
                <span>{frame.prompt}</span>
                <input
                  type="text"
                  lang="en"
                  value={drafts[frame.id] || ''}
                  placeholder={frame.placeholder}
                  onChange={e => updateDraft(frame.id, e.target.value)}
                />
              </label>
            </article>
          ))}
        </div>
      )}

      {tab === 'quiz' && (
        <div className="warmup-wrap">
          <div className="panel warmup-summary">
            <div>
              <h2>Quiz khởi động nhẹ (6 câu · không tính giờ)</h2>
              <p>
                Trả lời sai hoàn toàn bình thường — mỗi câu đều giải thích ngắn bằng tiếng Việt và cho phép
                lưu ngay từ vựng vào Flashcard.
              </p>
            </div>
            <div className="warmup-score">
              <strong>
                {correctCount}/{warmupQuestions.length}
              </strong>
              <small>
                Đã chọn {answeredCount}/{warmupQuestions.length} câu
              </small>
            </div>
          </div>

          <ol className="warmup-list">
            {warmupQuestions.map((q, index) => {
              const picked = answers[q.id];
              const isAnswered = picked !== undefined;
              const isRight = picked === q.answer;
              const alreadySaved =
                q.vocab && (Boolean(findWord(cards, q.vocab.word)) || addedWords.includes(q.vocab.word));

              return (
                <li key={q.id} className="panel warmup-card">
                  <div className="warmup-meta">
                    <span>
                      Câu {index + 1} · {q.skill}
                    </span>
                    {isAnswered && (
                      <span className={isRight ? 'warmup-tag right' : 'warmup-tag review'}>
                        {isRight ? 'Chính xác' : 'Xem giải thích'}
                      </span>
                    )}
                  </div>
                  <h3>{q.prompt}</h3>
                  {q.speakText && (
                    <div className="actions">
                      <button type="button" onClick={() => speak(q.speakText!, 0.72)}>
                        <Volume2 size={16} /> Nghe chậm (0.7x)
                      </button>
                      <button type="button" onClick={() => speak(q.speakText!, 1)}>
                        <Volume2 size={16} /> Nghe thường (1x)
                      </button>
                    </div>
                  )}
                  <div className="warmup-options" role="group" aria-label={`Lựa chọn cho câu ${index + 1}`}>
                    {q.options.map((opt, optIndex) => {
                      const selected = picked === optIndex;
                      const stateClass = !isAnswered
                        ? ''
                        : optIndex === q.answer
                          ? 'correct'
                          : selected
                            ? 'incorrect'
                            : '';
                      return (
                        <button
                          key={opt}
                          type="button"
                          className={`warmup-option ${selected ? 'selected' : ''} ${stateClass}`.trim()}
                          aria-pressed={selected}
                          onClick={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {isAnswered && (
                    <div className="warmup-explain" aria-live="polite">
                      <p>{q.explanation}</p>
                      {q.vocab && (
                        <button
                          type="button"
                          className="text-button"
                          disabled={Boolean(alreadySaved)}
                          onClick={() => saveVocab(q.vocab!)}
                        >
                          {alreadySaved ? <Check size={15} /> : <BookmarkPlus size={15} />}
                          {alreadySaved
                            ? `Đã có “${q.vocab.word}” trong Flashcard`
                            : `Lưu “${q.vocab.word}” vào Flashcard`}
                        </button>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>

          {answeredCount === warmupQuestions.length && (
            <div className="panel warmup-done">
              <p>
                Bạn đã hoàn thành 6 câu khởi động ({correctCount}/6 câu đúng). Khi sẵn sàng, hãy thử bài đầu
                tiên ở mục Bài học hoặc ôn bộ thẻ Khởi động nhé!
              </p>
              <div className="actions">
                <button type="button" className="primary" onClick={() => go('courses')}>
                  Xem bài học 4 kỹ năng <ArrowRight size={16} />
                </button>
                <button type="button" onClick={() => setAnswers({})}>
                  Làm lại quiz
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
