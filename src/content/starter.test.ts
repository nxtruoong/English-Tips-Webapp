import { describe, expect, it } from 'vitest';
import { ipaItems, sentenceFrames, warmupQuestions } from './starter';

describe('starter kit content for beginners', () => {
  it('provides IPA items across all three sound groups with examples', () => {
    const groups = new Set(ipaItems.map(i => i.group));
    expect(groups).toEqual(new Set(['vowels', 'diphthongs', 'consonants']));
    for (const item of ipaItems) {
      expect(item.examples.length).toBeGreaterThanOrEqual(2);
      expect(item.tip.length).toBeGreaterThan(10);
    }
  });

  it('provides survival sentence frames with unique ids and bilingual examples', () => {
    expect(sentenceFrames.length).toBeGreaterThanOrEqual(8);
    expect(new Set(sentenceFrames.map(f => f.id)).size).toBe(sentenceFrames.length);
    for (const frame of sentenceFrames) {
      expect(frame.examples.length).toBeGreaterThanOrEqual(2);
      expect(frame.formula.length).toBeGreaterThan(5);
    }
  });

  it('provides valid warm-up quiz questions with in-range answer indexes', () => {
    expect(warmupQuestions.length).toBeGreaterThanOrEqual(5);
    for (const q of warmupQuestions) {
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(q.options.length);
      expect(q.explanation.length).toBeGreaterThan(10);
    }
  });
});
