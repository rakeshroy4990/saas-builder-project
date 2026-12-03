import { describe, expect, it } from 'vitest';
import {
  canSubmitEducationQuestion,
  resolveIncludeConversationHistory
} from './educationConversationTurn';

describe('canSubmitEducationQuestion', () => {
  it('allows a follow-up chip when the composer draft is empty', () => {
    expect(
      canSubmitEducationQuestion({
        explicitQuestion: 'Which investigations confirm this?',
        draft: '',
        loading: false
      })
    ).toBe(true);
  });

  it('blocks a follow-up while an answer is still streaming', () => {
    expect(
      canSubmitEducationQuestion({
        explicitQuestion: 'Which investigations confirm this?',
        draft: '',
        loading: true
      })
    ).toBe(false);
  });

  it('still requires composer text when no explicit question is provided', () => {
    expect(canSubmitEducationQuestion({ draft: '   ' })).toBe(false);
    expect(canSubmitEducationQuestion({ draft: 'croup management' })).toBe(true);
  });
});

describe('resolveIncludeConversationHistory', () => {
  const prior = [{ content: 'A 2-year-old with barking cough' }];

  it('links the next turn when the flag is omitted and the thread already has messages', () => {
    expect(resolveIncludeConversationHistory(undefined, prior)).toBe(true);
  });

  it('does not invent history for the first turn', () => {
    expect(resolveIncludeConversationHistory(undefined, [])).toBe(false);
  });

  it('honors an explicit opt-out', () => {
    expect(resolveIncludeConversationHistory(false, prior)).toBe(false);
  });
});
